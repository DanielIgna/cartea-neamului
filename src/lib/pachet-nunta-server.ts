/**
 * Pachetul de nuntă pe server (Daniel, 02.12.2026); regulile sunt în src/lib/pachet-nunta.ts.
 * - /api/pachet-nunta/start deschide o plată Stripe Checkout (mode payment, fără cont) cu metadata kind=pachet-nunta; prețul vine
 *   din setări (app_setting „pachet_nunta”), nu din formular;
 * - webhook-ul (/api/plata/stripe) trimite aici evenimentele cu kind=pachet-nunta, înainte de magazin și de plățile contului;
 * - pachetul se scrie o singură dată pe sesiune, iar codurile se generează în aceeași tranzacție (activation_code, sursa „nunta”,
 *   bundle_id, expires_at = nunta + 90 de zile); mirii primesc pe email linkul privat de administrare;
 * - /pachet-nunta/gata?session_id=… trece pachetul dacă webhook-ul n-a ajuns încă, apoi duce la linkul privat.
 */
import { and, count, desc, eq, sql } from "drizzle-orm";
import type { Db } from "@/db";
import { activationCode, appSetting, partners, weddingBundle } from "@/db/schema";
import { isLocale, type Locale } from "@/i18n/locales";
import { activareUrl, generateLot } from "./coduri-activare";
import { sendEmail, siteInbox, type EmailResult } from "./email";
import { formatPaid, renderMail } from "./emailuri";
import { downloadToken, hashToken, isShopEmail, shopPaymentsReady, TOKEN_RE } from "./invitatii-nunta-server";
import { operator } from "./legal";
import {
  BUNDLE_DONE_PATH, BUNDLE_KIND, BUNDLE_MANAGE_PATH, BUNDLE_PATH, BUNDLE_SETTING_KEY, BUNDLE_SOURCE, COUPLE_MAX, MESSAGE_MAX,
  bundlePrice, cleanLine, codesExpireAt, isBundleSize, isCardChoice, isEventDate, parseSettings, type BundleSettings, type BundleSize, type CardChoice,
} from "./pachet-nunta";
import { bundleText } from "./pachet-nunta-texte";
import { recordPurchase } from "./catalog/evenimente";

/* ---------- Setările din Admin ---------- */

export async function bundleSettings(db: Pick<Db, "select">): Promise<BundleSettings> {
  try {
    const [r] = await db.select({ value: appSetting.value }).from(appSetting).where(eq(appSetting.key, BUNDLE_SETTING_KEY));
    return parseSettings(r?.value);
  } catch {
    return parseSettings(null);
  }
}

export async function saveBundleSettings(db: Db, s: BundleSettings, by: string | null, now = new Date()) {
  await db.insert(appSetting).values({ key: BUNDLE_SETTING_KEY, value: s, updatedBy: by, updatedAt: now })
    .onConflictDoUpdate({ target: appSetting.key, set: { value: s, updatedBy: by, updatedAt: now } });
}

/** Se poate cumpăra acum? Rubrica pornită din Admin și Stripe gata (în afara producției, doar cu cheie de test). */
export const bundleOpen = (s: BundleSettings) => s.on && shopPaymentsReady();

/* ---------- Formularul de cumpărare ---------- */

export type BundleOrder = { size: BundleSize; email: string; couple: string; eventDate: string; cardLang: CardChoice; message: string };

/** Formularul → comanda, sau ce lipsește. */
export function parseBundleForm(form: FormData, now = new Date()): { ok: BundleOrder } | { error: "marime" | "email" | "data" | "acord" } {
  const size = Number(form.get("marime"));
  if (!isBundleSize(size)) return { error: "marime" };
  const email = cleanLine(form.get("email"), 254).toLowerCase();
  if (!isShopEmail(email)) return { error: "email" };
  const eventDate = String(form.get("data") ?? "");
  if (!isEventDate(eventDate, now)) return { error: "data" };
  if (form.get("acord") !== "on") return { error: "acord" };
  const lang = form.get("limba");
  return { ok: { size, email, eventDate, couple: cleanLine(form.get("miri"), COUPLE_MAX), cardLang: isCardChoice(lang) ? lang : "ro", message: cleanLine(form.get("mesaj"), MESSAGE_MAX) } };
}

const stripeLocale = (l: string) => (l.startsWith("en") ? "en" : l === "nb" ? "nb" : l);

export async function createBundleCheckout(o: {
  order: BundleOrder; locale: Locale; origin: string; settings: BundleSettings; partner: { id: string; ref: string } | null;
}, fetcher: typeof fetch = fetch): Promise<string> {
  const t = bundleText(o.locale);
  const price = bundlePrice(o.settings, o.order.size, o.locale);
  const name = fillN(t.stripeName, o.order.size);
  const op = operator();
  const body = new URLSearchParams({
    mode: "payment",
    "line_items[0][quantity]": "1",
    "line_items[0][price_data][currency]": price.currency,
    "line_items[0][price_data][unit_amount]": String(price.amount),
    "line_items[0][price_data][product_data][name]": name,
    "payment_intent_data[description]": name,
    customer_email: o.order.email,
    success_url: `${o.origin}${BUNDLE_DONE_PATH}?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${o.origin}${o.locale === "ro" ? "" : o.locale === "en-US" ? "/en-us" : o.locale.startsWith("en") ? "/en" : ""}${BUNDLE_PATH}#cumpara`,
    locale: stripeLocale(o.locale),
    "metadata[kind]": BUNDLE_KIND,
    "metadata[size]": String(o.order.size),
    "metadata[email]": o.order.email,
    "metadata[date]": o.order.eventDate,
    "metadata[couple]": o.order.couple,
    "metadata[card_lang]": o.order.cardLang,
    "metadata[message]": o.order.message,
    "metadata[locale]": o.locale,
    ...(o.partner ? { "metadata[partner]": o.partner.id, "metadata[ref]": o.partner.ref } : {}),
    "invoice_creation[enabled]": "true",
    // Acordul pentru livrarea imediată a conținutului digital (OUG 34/2014): sub butonul de plată și pe factură.
    "custom_text[submit][message]": `${t.consent} ${o.origin}/termeni`.slice(0, 1200),
    "invoice_creation[invoice_data][description]": `${t.consent}`.slice(0, 1500),
    "invoice_creation[invoice_data][footer]": `${op.name}, CUI ${op.cui}, ${op.regCom}, ${op.address}. ${op.email}`.slice(0, 5000),
  });
  const r = await fetcher("https://api.stripe.com/v1/checkout/sessions", {
    method: "POST",
    headers: { authorization: `Bearer ${process.env.STRIPE_SECRET_KEY}`, "content-type": "application/x-www-form-urlencoded" },
    body,
  });
  const j = (await r.json()) as { url?: string; error?: { message?: string } };
  if (!r.ok || !j.url) throw new Error(`Stripe: ${j.error?.message ?? r.status}`);
  return j.url;
}

const fillN = (s: string, n: number) => s.replace("{n}", String(n));

/* ---------- Plata încheiată ---------- */

export type BundlePaid = {
  id: string; email: string; size: BundleSize; eventDate: string; couple: string; cardLang: CardChoice; message: string;
  locale: Locale; amount: number; currency: string; partnerId: string | null;
};

/** O sesiune Checkout (din webhook sau citită din Stripe) → pachetul plătit, dacă e un pachet de nuntă și e plătit. */
export function bundlePaidFromSession(o: Record<string, unknown> | undefined | null): BundlePaid | null {
  if (!o || typeof o.id !== "string") return null;
  const md = (o.metadata ?? {}) as Record<string, string>;
  if (md.kind !== BUNDLE_KIND) return null;
  if (o.payment_status !== "paid" && o.payment_status !== "no_payment_required") return null;
  const size = Number(md.size);
  // Data se verifică doar ca formă: omul a plătit, chiar dacă între timp a trecut o zi.
  if (!isBundleSize(size) || !/^\d{4}-\d{2}-\d{2}$/.test(md.date ?? "")) return null;
  const details = (o.customer_details ?? {}) as { email?: unknown };
  const email = isShopEmail(md.email) ? md.email : typeof details.email === "string" ? details.email.trim().slice(0, 320) : "";
  if (!email) return null;
  return {
    id: o.id, email, size, eventDate: md.date, couple: cleanLine(md.couple, COUPLE_MAX), cardLang: isCardChoice(md.card_lang) ? md.card_lang : "ro",
    message: cleanLine(md.message, MESSAGE_MAX), locale: isLocale(md.locale) ? md.locale : "ro",
    amount: Number(o.amount_total ?? 0), currency: String(o.currency ?? ""), partnerId: /^[0-9a-f-]{36}$/i.test(md.partner ?? "") ? md.partner : null,
  };
}

/** Evenimentul Stripe e al pachetului de nuntă? `null` = nu e; altfel `{ paid }` (null cât plata încă așteaptă). */
export function bundleEvent(event: unknown): { paid: BundlePaid | null } | null {
  const e = event as { type?: string; data?: { object?: Record<string, unknown> } };
  if (typeof e?.type !== "string" || !e.type.startsWith("checkout.session.")) return null;
  const o = e.data?.object;
  if (((o?.metadata ?? {}) as Record<string, string>).kind !== BUNDLE_KIND) return null;
  const done = e.type === "checkout.session.completed" || e.type === "checkout.session.async_payment_succeeded";
  return { paid: done ? bundlePaidFromSession(o) : null };
}

export async function fetchBundleSession(id: string, fetcher: typeof fetch = fetch): Promise<BundlePaid | null> {
  if (!/^cs_[A-Za-z0-9_]{10,200}$/.test(id) || !process.env.STRIPE_SECRET_KEY?.trim()) return null;
  const r = await fetcher(`https://api.stripe.com/v1/checkout/sessions/${encodeURIComponent(id)}`, { headers: { authorization: `Bearer ${process.env.STRIPE_SECRET_KEY}` } });
  if (!r.ok) return null;
  return bundlePaidFromSession((await r.json()) as Record<string, unknown>);
}

/* ---------- Pachetul ---------- */

export type BundleRow = typeof weddingBundle.$inferSelect;
export const manageToken = (sessionId: string) => downloadToken(`pachet-nunta:${sessionId}`);
export const manageUrl = (origin: string, token: string) => `${origin.replace(/\/$/, "")}${BUNDLE_MANAGE_PATH}/${token}`;
type Mailer = (b: BundleRow, token: string, origin: string) => Promise<EmailResult>;

/**
 * Trece pachetul o singură dată pe sesiune Stripe și, în aceeași tranzacție, generează codurile. Apoi trimite emailul cu linkul
 * privat. O greșeală la email nu strică pachetul: pagina de după plată duce oricum la link și are retrimiterea.
 */
export async function fulfilBundle(db: Db, paid: BundlePaid, origin: string, now = new Date(), mailer: Mailer = sendBundleMail) {
  const token = manageToken(paid.id);
  const created = await db.transaction(async (tx) => {
    const t = tx as unknown as Db;
    let commission: number | null = null;
    if (paid.partnerId) {
      const [p] = await t.select({ pct: partners.comisionProcent }).from(partners).where(eq(partners.id, paid.partnerId));
      commission = p ? Number(p.pct) : null;
      if (!p) paid = { ...paid, partnerId: null };
    }
    const expires = codesExpireAt(paid.eventDate);
    const ins = await t.insert(weddingBundle).values({
      id: paid.id, tokenHash: hashToken(token), email: paid.email, locale: paid.locale, size: paid.size, amount: paid.amount, currency: paid.currency,
      couple: paid.couple, eventDate: paid.eventDate, message: paid.message, cardLang: paid.cardLang, codesExpireAt: expires,
      partnerId: paid.partnerId, commissionPct: commission, createdAt: now, updatedAt: now,
    }).onConflictDoNothing().returning();
    if (!ins[0]) return null;
    const lot = `nunta-${paid.eventDate.replace(/-/g, "")}-${paid.id.slice(-6).toUpperCase().replace(/[^A-Z0-9]/g, "X")}`;
    await generateLot(t, { plan: "basic", cantitate: paid.size, sursa: BUNDLE_SOURCE, durataLuni: 12, expiresAt: expires, bundleId: paid.id, lot }, null, now);
    const [b] = await t.update(weddingBundle).set({ lot }).where(eq(weddingBundle.id, paid.id)).returning();
    return b;
  });
  const bundle = created ?? (await bundleById(db, paid.id));
  if (created) {
    // Cumpărarea, pentru Admin → Analiză → Catalog: o singură dată pe pachet, fără date despre cumpărător.
    await recordPurchase(db, { ref: "serviciu:pachet-nunta", amount: paid.amount, currency: paid.currency, locale: paid.locale }).catch(() => {});
    const sent = await mailer(created, token, origin).catch((e) => { console.error("pachet-nunta email", e instanceof Error ? e.name : "Error"); return { ok: false } as const; });
    if ("ok" in sent && sent.ok) await db.update(weddingBundle).set({ emailsSent: 1, lastEmailAt: now }).where(eq(weddingBundle.id, paid.id));
  }
  return { created: !!created, bundle: bundle!, token };
}

export async function bundleById(db: Pick<Db, "select">, id: string): Promise<BundleRow | null> {
  const [b] = await db.select().from(weddingBundle).where(eq(weddingBundle.id, id));
  return b ?? null;
}

export async function bundleByToken(db: Pick<Db, "select">, token: string): Promise<BundleRow | null> {
  if (!TOKEN_RE.test(token)) return null;
  const [b] = await db.select().from(weddingBundle).where(eq(weddingBundle.tokenHash, hashToken(token)));
  return b ?? null;
}

export async function bundleCodes(db: Pick<Db, "select">, id: string) {
  return db.select({ id: activationCode.id, cod: activationCode.cod, status: activationCode.status, usedAt: activationCode.usedAt, expiresAt: activationCode.expiresAt })
    .from(activationCode).where(eq(activationCode.bundleId, id)).orderBy(activationCode.createdAt, activationCode.cod);
}

export async function bundleUsage(db: Pick<Db, "select">, id: string) {
  const [r] = await db.select({ n: count() }).from(activationCode).where(and(eq(activationCode.bundleId, id), eq(activationCode.status, "folosit")));
  return Number(r?.n ?? 0);
}

/**
 * Mirii schimbă numele, mesajul, limba sau data nunții (de pildă după ce pachetul l-a cumpărat sala). Data nouă mută termenul
 * codurilor încă nefolosite, dar nu mai departe de 2 ani de la cumpărare.
 */
export async function updateBundle(db: Db, b: BundleRow, form: FormData, now = new Date()): Promise<"ok" | "data"> {
  const eventDate = String(form.get("data") ?? b.eventDate);
  const limit = new Date(b.createdAt.getTime() + 730 * 86_400_000);
  if (eventDate !== b.eventDate && (!isEventDate(eventDate, now) || new Date(`${eventDate}T00:00:00Z`) > limit)) return "data";
  const lang = form.get("limba");
  const expires = codesExpireAt(eventDate);
  await db.transaction(async (tx) => {
    await tx.update(weddingBundle).set({
      couple: cleanLine(form.get("miri"), COUPLE_MAX), message: cleanLine(form.get("mesaj"), MESSAGE_MAX),
      cardLang: isCardChoice(lang) ? lang : b.cardLang, eventDate, codesExpireAt: expires, updatedAt: now,
    }).where(eq(weddingBundle.id, b.id));
    if (eventDate !== b.eventDate) {
      await tx.update(activationCode).set({ expiresAt: expires }).where(and(eq(activationCode.bundleId, b.id), eq(activationCode.status, "nefolosit")));
    }
  });
  return "ok";
}

/* ---------- Emailul ---------- */

export async function sendBundleMail(b: BundleRow, token: string, origin: string): Promise<EmailResult> {
  const locale: Locale = isLocale(b.locale) ? b.locale : "ro";
  const t = bundleText(locale);
  const op = operator();
  const until = new Intl.DateTimeFormat(locale, { dateStyle: "long", timeZone: "Europe/Bucharest" }).format(b.codesExpireAt);
  const { html, text } = renderMail([
    { p: t.mailHello },
    { p: fillN(t.mailBody, b.size) },
    { rows: [[t.mailWhat, fillN(t.stripeName, b.size)], [t.mailAmount, formatPaid(b.amount, b.currency, locale)], [t.mailUntil, until]] },
    { button: t.mailButton, href: manageUrl(origin, token) },
    { p: t.mailKeep },
    { p: t.mailHelp },
  ], `${op.name}, CUI ${op.cui}`);
  return sendEmail({ to: b.email, subject: fillN(t.mailSubject, b.size), html, text, replyTo: siteInbox(), idempotencyKey: `${BUNDLE_KIND}/${b.id}/${b.emailsSent}`, tag: BUNDLE_KIND });
}

export const MAX_EMAILS = 5;

export async function resendBundleMail(db: Db, b: BundleRow, origin: string, now = new Date(), mailer: Mailer = sendBundleMail): Promise<"ok" | "limit" | "error"> {
  if (b.emailsSent >= MAX_EMAILS || (b.lastEmailAt && now.getTime() - b.lastEmailAt.getTime() < 60_000)) return "limit";
  const r = await mailer(b, manageToken(b.id), origin).catch(() => ({ ok: false }) as const);
  if (!("ok" in r) || !r.ok) return "error";
  await db.update(weddingBundle).set({ emailsSent: b.emailsSent + 1, lastEmailAt: now }).where(eq(weddingBundle.id, b.id));
  return "ok";
}

/* ---------- Admin ---------- */

/** Pachetele, cu câte coduri s-au activat și partenerul (sala / fotograful), plus comisionul socotit (doar pentru raport). */
export async function recentBundles(db: Pick<Db, "select">, limit = 200) {
  const used = sql<number>`(select count(*)::int from ${activationCode} where ${activationCode.bundleId} = ${weddingBundle.id} and ${activationCode.status} = 'folosit')`;
  const rows = await db.select({
    id: weddingBundle.id, email: weddingBundle.email, size: weddingBundle.size, amount: weddingBundle.amount, currency: weddingBundle.currency,
    couple: weddingBundle.couple, eventDate: weddingBundle.eventDate, codesExpireAt: weddingBundle.codesExpireAt, createdAt: weddingBundle.createdAt,
    partner: partners.numeMagazin, partnerId: weddingBundle.partnerId, commissionPct: weddingBundle.commissionPct, used,
  }).from(weddingBundle).leftJoin(partners, eq(partners.id, weddingBundle.partnerId)).orderBy(desc(weddingBundle.createdAt)).limit(limit);
  return rows.map((r) => ({ ...r, used: Number(r.used), commission: r.commissionPct ? Math.round((r.amount * Number(r.commissionPct)) / 100) / 100 : 0 }));
}

export { activareUrl };

/**
 * Pachetele de nuntă aduse de un partener (sală, fotograf), pentru portalul lui cu PIN (/magazin/<token>). Doar ce-i trebuie
 * pentru decont: data nunții, mărimea, câte coduri s-au activat, suma și comisionul. Fără emailul mirilor, fără numele lor și
 * fără coduri (pe acelea le au doar mirii, pe linkul lor privat).
 */
export async function partnerBundles(db: Pick<Db, "select">, partnerId: string, now = new Date()) {
  // Fără join, drizzle nu pune numele tabelului în fața coloanelor; „id” ar fi citit din activation_code, deci îl scriem întreg.
  const used = sql<number>`(select count(*)::int from ${activationCode} where ${activationCode.bundleId} = "wedding_bundle"."id" and ${activationCode.status} = 'folosit')`;
  const rows = await db.select({
    id: weddingBundle.id, size: weddingBundle.size, amount: weddingBundle.amount, currency: weddingBundle.currency, eventDate: weddingBundle.eventDate,
    codesExpireAt: weddingBundle.codesExpireAt, createdAt: weddingBundle.createdAt, commissionPct: weddingBundle.commissionPct, used,
  }).from(weddingBundle).where(eq(weddingBundle.partnerId, partnerId)).orderBy(desc(weddingBundle.createdAt)).limit(500);
  const list = rows.map((r) => ({
    ...r, used: Number(r.used), currency: r.currency.toLowerCase(),
    commission: r.commissionPct ? Math.round((r.amount * Number(r.commissionPct)) / 100) / 100 : 0,
  }));
  const monthStart = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), 1));
  const sum = (xs: typeof list) => {
    const by: Record<string, number> = {};
    for (const x of xs) by[x.currency] = Math.round(((by[x.currency] ?? 0) + x.commission) * 100) / 100;
    return by;
  };
  const month = list.filter((x) => x.createdAt >= monthStart);
  return {
    list,
    month: { count: month.length, commission: sum(month) },
    total: { count: list.length, families: list.reduce((n, x) => n + x.used, 0), commission: sum(list) },
  };
}
