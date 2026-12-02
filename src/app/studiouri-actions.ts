"use server";
import { headers } from "next/headers";
import { db } from "@/db";
import { addActivity, setOrgStatus, upsertOrg } from "@/lib/crm";
import { addDeal } from "@/lib/crm-admin";
import { crmContacts } from "@/db/schema";
import { contactRateOk } from "@/lib/contact";
import { PARTNER_CATEGORIES, STUDIO_CONSENT, STUDIO_DESIGN_CONSENT, STUDIO_KINDS, checkStudioForm } from "@/lib/studiouri";

export type StudioState = { ok?: boolean; error?: string } | null;

/**
 * Formularul de pe /studiouri-partenere: studioul intră în Admin → CRM ca organizație „Studio / spațiu tematic”, cu persoana
 * de contact (cu acordul ei), un deal („studio_retea” sau „design_tematic”) și o sarcină în „Azi”. Nimic nu pleacă automat.
 */
export async function studioAction(_: StudioState, form: FormData): Promise<StudioState> {
  if (String(form.get("website") ?? "").trim()) return { ok: true }; // câmpul ascuns: doar roboții îl completează
  const r = checkStudioForm(Object.fromEntries(form.entries()));
  if ("error" in r) return { error: r.error };
  const p = r.ok;
  const h = await headers();
  const ip = (h.get("x-forwarded-for") ?? "").split(",")[0].trim() || h.get("x-real-ip") || "?";
  if (!contactRateOk(`studiouri:${ip}`, Date.now(), 3)) return { error: "Ai trimis deja câteva cereri. Încearcă din nou peste o oră." };
  const now = new Date();
  const org = await upsertOrg(db, { tip: PARTNER_CATEGORIES[p.categorie].crm, nume: p.nume, localitate: p.localitate, judet: p.judet, site: p.site, sursaDatelor: "formular /studiouri-partenere" }, now);
  const [c] = await db.insert(crmContacts).values({ organizationId: org.id, nume: null, rol: p.rol, email: p.email, telefon: p.telefon, consimtamant: true,
    sursaConsimtamant: `formular /studiouri-partenere: ${STUDIO_CONSENT}`, consimtamantAt: now, createdAt: now }).returning({ id: crmContacts.id });
  await addDeal(db, { organizationId: org.id, produs: p.tip === "design" ? "design_tematic" : "studio_retea", etapa: "interesat", urmatorulPas: "Răspunde la cererea studioului", dataUrmatoruluiPas: now }, now);
  await addActivity(db, { tip: "formular", canal: "site", rezumat: [PARTNER_CATEGORIES[p.categorie].label, STUDIO_KINDS[p.tip], p.acordDesign ? `Acord contact Irene's World: ${STUDIO_DESIGN_CONSENT}` : null, p.rol && `Rol: ${p.rol}`, p.site, p.mesaj].filter(Boolean).join(" · "), at: now, organizationId: org.id, contactId: c.id });
  await setOrgStatus(db, org.id, "interesat", { now });
  const { notifyInbound } = await import("@/lib/emailuri");
  await notifyInbound({ kind: "contact", name: p.nume, email: p.email, phone: p.telefon, city: p.localitate, page: "/studiouri-partenere",
    message: `Partener (${PARTNER_CATEGORIES[p.categorie].label}): ${STUDIO_KINDS[p.tip]}\n${p.rol ?? ""} ${p.site ?? ""}\n\n${p.mesaj ?? ""}` }).catch(() => null);
  return { ok: true };
}
