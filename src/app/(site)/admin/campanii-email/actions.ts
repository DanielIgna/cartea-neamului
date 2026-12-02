"use server";
import { randomUUID } from "node:crypto";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { db } from "@/db";
import { requireAdmin } from "@/lib/admin-access";
import {
  CampaignSettings, MEMENTO_DAYS, PartnerOfferSchema, SEASONS, buildMail, campaignSettings, isSeason, saveCampaignSettings, type Planned,
} from "@/lib/campanii-email";
import { emailSent, sendEmail } from "@/lib/email";
import { planSettings } from "@/lib/plans";
import { SITE_URL } from "@/lib/site-url";

const PATH = "/admin/campanii-email";
const back = (q: string) => redirect(`${PATH}?${q}`);
const num = (v: FormDataEntryValue | null, d: number) => (v == null || v === "" ? d : Number(v));

/** Calendarul de sezon, mementourile și regulile generale, salvate deodată. */
export async function saveSettings(form: FormData) {
  const me = await requireAdmin(PATH);
  const cur = await campaignSettings(db);
  const next = {
    ...cur,
    memento: {
      on: MEMENTO_DAYS.filter((d) => form.get(`m_on_${d}`)),
      code: MEMENTO_DAYS.filter((d) => form.get(`m_code_${d}`)),
      percent: num(form.get("m_percent"), cur.memento.percent),
      hours: num(form.get("m_hours"), cur.memento.hours),
    },
    sezon: Object.fromEntries(SEASONS.map((s) => [s, { on: !!form.get(`s_on_${s}`), percent: num(form.get(`s_pct_${s}`), 0) }])),
    afterTrialDays: num(form.get("afterTrialDays"), cur.afterTrialDays),
    gapDays: num(form.get("gapDays"), cur.gapDays),
    dailyLimit: num(form.get("dailyLimit"), cur.dailyLimit),
  };
  const p = CampaignSettings.safeParse(next);
  if (!p.success) back(`eroare=${encodeURIComponent(p.error.issues[0]?.message ?? "Valoare greșită")}`);
  await saveCampaignSettings(db, p.data!, me.id);
  revalidatePath(PATH);
  back("salvat=1");
}

/** O ofertă nouă de la un partener (trimisă de noi, doar celor cu acordul `oferte`). */
export async function addOffer(form: FormData) {
  const me = await requireAdmin(PATH);
  const cur = await campaignSettings(db);
  const p = PartnerOfferSchema.safeParse({
    id: randomUUID().slice(0, 8), partner: form.get("partner"), subject: form.get("subject"), body: form.get("body"), button: form.get("button"),
    url: form.get("url"), start: form.get("start"), end: form.get("end"), lang: form.get("lang") === "toate" ? "toate" : "ro", on: !!form.get("on"),
  });
  if (!p.success) back(`eroare=${encodeURIComponent(`${p.error.issues[0]?.path.join(".")}: ${p.error.issues[0]?.message}`)}#oferte`);
  if (p.data!.end < p.data!.start) back(`eroare=${encodeURIComponent("Data de sfârșit e înaintea celei de început.")}#oferte`);
  await saveCampaignSettings(db, { ...cur, offers: [...cur.offers, p.data!] }, me.id);
  revalidatePath(PATH);
  back("salvat=1#oferte");
}

/** Pornește / oprește sau șterge o ofertă. */
export async function changeOffer(form: FormData) {
  const me = await requireAdmin(PATH);
  const cur = await campaignSettings(db);
  const rid = String(form.get("rid") ?? ""), what = String(form.get("ce") ?? "");
  const offers = what === "sterge" ? cur.offers.filter((o) => o.id !== rid) : cur.offers.map((o) => (o.id === rid ? { ...o, on: !o.on } : o));
  await saveCampaignSettings(db, { ...cur, offers }, me.id);
  revalidatePath(PATH);
  back("salvat=1#oferte");
}

/** Un exemplu trimis doar adminului: mementoul, campania de sezon sau oferta aleasă, cu numele lui și un cod de probă. */
export async function sendSample(form: FormData) {
  const me = await requireAdmin(PATH);
  const [kind, key] = String(form.get("ce") ?? "").split(":");
  const locale = form.get("limba") === "en" ? "en-GB" : "ro";
  const s = await campaignSettings(db);
  const offer = kind === "partener" ? s.offers.find((o) => o.id === key) : undefined;
  const ok = kind === "memento" ? (MEMENTO_DAYS as readonly number[]).includes(Number(key)) : kind === "sezon" ? isSeason(key) : !!offer;
  if (!ok) back("trimis=0");
  const pct = kind === "memento" ? (s.memento.code.includes(Number(key)) ? s.memento.percent : 0) : kind === "sezon" ? s.sezon[key]?.percent ?? 0 : 0;
  const p: Planned = { userId: me.id, name: me.name ?? "", email: me.email, locale, kind: kind as Planned["kind"], key: kind === "sezon" ? `${key}-${new Date().getUTCFullYear()}` : key,
    ref: "exemplu", percent: pct, codeUntil: null, facts: { persons: 24, treeId: null, ions: 3 }, offer };
  const code = pct ? { code: "CNXXXXXXXX", percent: pct, expiresAt: new Date(Date.now() + 7 * 86_400_000) } : null;
  const m = await buildMail(p, await planSettings(db), code, SITE_URL);
  const r = await sendEmail({ to: me.email, subject: `[Exemplu] ${m.subject}`, html: m.html, text: m.text, tag: "campanie-exemplu" });
  back(`trimis=${emailSent(r) ? 1 : 0}&vezi=${encodeURIComponent(`${kind}:${key}`)}&limba=${locale === "ro" ? "ro" : "en"}`);
}
