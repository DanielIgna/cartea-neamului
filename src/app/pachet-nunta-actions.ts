"use server";
import { revalidatePath } from "next/cache";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { db } from "@/db";
import { currentUser } from "@/lib/access";
import { adminReady } from "@/lib/admin-access";
import { BUNDLE_MANAGE_PATH, BUNDLE_SIZES, OFFER_ORG_TYPE, checkOfferForm, parseSettings } from "@/lib/pachet-nunta";
import { bundleText } from "@/lib/pachet-nunta-texte";
import { addActivity, setOrgStatus, upsertOrg } from "@/lib/crm";
import { addDeal } from "@/lib/crm-admin";
import { crmContacts } from "@/db/schema";
import { contactRateOk } from "@/lib/contact";
import { bundleByToken, resendBundleMail, saveBundleSettings, updateBundle } from "@/lib/pachet-nunta-server";
import { siteOrigin } from "@/lib/site";

/* ---------- Pagina mirilor (linkul privat) ---------- */

const back = (token: string, q: string) => redirect(`${BUNDLE_MANAGE_PATH}/${token}?${q}`);

export async function updateBundleAction(form: FormData) {
  const token = String(form.get("token") ?? "");
  const b = await bundleByToken(db, token);
  if (!b) redirect("/pachet-nunta");
  const r = await updateBundle(db, b!, form);
  back(token, r === "ok" ? "salvat=1" : "eroare=data");
}

export async function resendBundleAction(form: FormData) {
  const token = String(form.get("token") ?? "");
  const b = await bundleByToken(db, token);
  if (!b) redirect("/pachet-nunta");
  const r = await resendBundleMail(db, b!, await siteOrigin());
  back(token, `trimis=${r}`);
}

/* ---------- Admin → Pachet de nuntă ---------- */

export async function saveBundleSettingsAction(form: FormData) {
  const me = await currentUser();
  if (!me || !(await adminReady(me))) redirect("/");
  const num = (k: string) => Number(String(form.get(k) ?? "").replace(",", "."));
  const prices = Object.fromEntries(BUNDLE_SIZES.map((n) => [String(n), { lei: num(`lei_${n}`), eur: num(`eur_${n}`) }]));
  const s = parseSettings({ on: form.get("on") === "on", prices });
  await saveBundleSettings(db, s, me!.id);
  revalidatePath("/admin/pachet-nunta");
  revalidatePath("/pachet-nunta");
  revalidatePath("/pub/[v]/pachet-nunta", "page");
  redirect("/admin/pachet-nunta?ok=1");
}

/* ---------- Cererea de ofertă personalizată (pagina publică) ---------- */

export type OfferState = { ok?: boolean; error?: string } | null;

/**
 * „Cereți o ofertă personalizată” de pe /pachet-nunta: cererea intră în Admin → CRM (organizație, persoană de contact cu acordul
 * ei, deal „pachet_nunta”, sarcină în „Azi”) și Daniel primește notificarea obișnuită. Nimic nu pleacă automat spre client.
 */
export async function offerAction(_: OfferState, form: FormData): Promise<OfferState> {
  if (String(form.get("website") ?? "").trim()) return { ok: true }; // câmpul ascuns: doar roboții îl completează
  const r = checkOfferForm(Object.fromEntries(form.entries()));
  if ("error" in r) return { error: r.error };
  const p = r.ok;
  const h = await headers();
  const ip = (h.get("x-forwarded-for") ?? "").split(",")[0].trim() || h.get("x-real-ip") || "?";
  if (!contactRateOk(`pachet-nunta-oferta:${ip}`, Date.now(), 3)) return { error: "rate" };
  try {
    const now = new Date();
    const whoLabel = bundleText("ro").offer.whoOpts[p.cine];
    const org = await upsertOrg(db, { tip: OFFER_ORG_TYPE[p.cine], nume: p.cine === "miri" ? `Miri: ${p.nume}` : p.nume, localitate: p.localitate, sursaDatelor: "formular /pachet-nunta" }, now);
    const consent = bundleText("ro").offer.consent;
    const [c] = await db.insert(crmContacts).values({ organizationId: org.id, nume: p.cine === "miri" ? p.nume : null, rol: whoLabel, email: p.email, telefon: p.telefon, consimtamant: true,
      sursaConsimtamant: `formular /pachet-nunta: ${consent}`, consimtamantAt: now, createdAt: now }).returning({ id: crmContacts.id });
    await addDeal(db, { organizationId: org.id, produs: "pachet_nunta", conturiEstimate: p.familii, etapa: "interesat", urmatorulPas: "Trimite oferta personalizată pentru pachetul de nuntă", dataUrmatoruluiPas: now }, now);
    const ref = String(form.get("p") ?? "").replace(/[^A-Za-z0-9-]/g, "").slice(0, 40);
    const rezumat = [whoLabel, ref && `Partener: ${ref}`, p.familii && `${p.familii} familii`, p.data && `Nunta: ${p.data}`, p.mesaj].filter(Boolean).join(" · ");
    await addActivity(db, { tip: "formular", canal: "site", rezumat, at: now, organizationId: org.id, contactId: c.id });
    await setOrgStatus(db, org.id, "interesat", { now });
    const { notifyInbound } = await import("@/lib/emailuri");
    await notifyInbound({ kind: "contact", name: p.nume, email: p.email, phone: p.telefon, city: p.localitate, page: "/pachet-nunta",
      message: `Ofertă personalizată pachet de nuntă (${whoLabel})\n${rezumat}` }).catch(() => null);
    return { ok: true };
  } catch {
    return { error: "1" };
  }
}
