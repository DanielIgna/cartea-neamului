"use server";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { count, eq, sql } from "drizzle-orm";
import { db } from "@/db";
import { automationMark, parere, user } from "@/db/schema";
import { currentUser } from "@/lib/access";
import { adminReady } from "@/lib/admin-access";
import { checkParere, isReason, parereLink } from "@/lib/parere";

async function admin() {
  const me = await currentUser();
  return (await adminReady(me)) ? me : null;
}

const back = (u: string, t: string, extra: string) => `/parere?u=${encodeURIComponent(u)}&t=${encodeURIComponent(t)}&${extra}`;

/** Răspunsul de pe /parere: motivul și, dacă vrea, câteva cuvinte. Cel mult 5 răspunsuri de la un om. */
export async function sendParere(form: FormData): Promise<void> {
  const u = String(form.get("u") ?? "");
  const t = String(form.get("t") ?? "");
  if (!u || !checkParere(u, t)) redirect("/parere");
  const reason = form.get("reason");
  if (!isReason(reason)) redirect(back(u, t, "eroare=motiv"));
  const message = String(form.get("message") ?? "").trim().slice(0, 2000) || null;
  const [who] = await db.select({ locale: user.locale }).from(user).where(eq(user.id, u));
  if (!who) redirect("/parere");
  const [{ n }] = await db.select({ n: count() }).from(parere).where(eq(parere.userId, u));
  if (n < 5) await db.insert(parere).values({ userId: u, reason, message, locale: who.locale });
  revalidatePath("/admin/parere");
  redirect(back(u, t, "gata=1"));
}

/**
 * Admin → Părerea neplătitorilor: „Trimite de pe site” (cu textul văzut și, dacă vrea, schimbat de Daniel). O singură cerere pe om;
 * răspunsul vine la adresa adminului care trimite. Fără prețuri și fără reduceri: e o întrebare personală, nu reclamă.
 */
export async function adminSendParere(form: FormData): Promise<void> {
  const me = await admin();
  if (!me) return;
  const userId = String(form.get("userId") ?? "");
  const subject = String(form.get("subject") ?? "").trim().slice(0, 140);
  const body = String(form.get("body") ?? "").trim().slice(0, 3000);
  if (!userId || !subject || !body) return;
  const [asked] = await db.select({ at: automationMark.at }).from(automationMark).where(sql`${automationMark.automation} = 'parere' and ${automationMark.ref} = ${userId}`);
  if (asked) return;
  const [u] = await db.select({ email: user.email, locale: user.locale }).from(user).where(eq(user.id, userId));
  if (!u) return;
  const [{ sendEmail, emailSent }, { renderMail, footerFor }, { SITE_URL }, { isLocale }, { PARERE_TEXT, parereLang }] = await Promise.all([
    import("@/lib/email"), import("@/lib/emailuri"), import("@/lib/site-url"), import("@/i18n/locales"), import("@/lib/parere")]);
  const link = parereLink(SITE_URL, userId);
  const { html, text } = renderMail([
    ...body.split(/\n\s*\n/).map((p) => ({ p })),
    { button: PARERE_TEXT[parereLang(u.locale)].title, href: link },
  ], await footerFor(isLocale(u.locale) ? u.locale : "ro"));
  const r = await sendEmail({ to: u.email, subject, html, text, tag: "parere", replyTo: me.email });
  if (emailSent(r)) await db.insert(automationMark).values({ automation: "parere", ref: userId }).onConflictDoNothing();
  revalidatePath("/admin/parere");
}

/** „Am trimis din emailul meu”: cererea plecată din Gmail (butonul „Deschide în email”) se notează, ca să nu se repete. */
export async function adminMarkParere(form: FormData): Promise<void> {
  const me = await admin();
  if (!me) return;
  const userId = String(form.get("userId") ?? "");
  if (!userId) return;
  await db.insert(automationMark).values({ automation: "parere", ref: userId }).onConflictDoNothing();
  revalidatePath("/admin/parere");
}
