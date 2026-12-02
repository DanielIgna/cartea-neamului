import { NextResponse } from "next/server";
import { and, eq } from "drizzle-orm";
import { db } from "@/db";
import { crmOrganizations, partners } from "@/db/schema";
import { setOrgStatus, upsertOrg } from "@/lib/crm";
import { savePartner } from "@/lib/carduri-cadou";
import { REF_COOKIE, ensureRefCode } from "@/lib/parteneri-crm";
import { STUDIO_QR } from "@/lib/studiouri";

export const dynamic = "force-dynamic";

type Studio = (typeof STUDIO_QR)[string];

/** Codul NEAM-XXXX al studioului (organizația din Admin → CRM, făcută la prima scanare). */
async function studioCode(studio: Studio) {
  const [found] = await db.select({ id: crmOrganizations.id, cod: crmOrganizations.cod }).from(crmOrganizations)
    .where(and(eq(crmOrganizations.tip, "studio_tematic"), eq(crmOrganizations.nume, studio.nume))).limit(1);
  let id = found?.id;
  if (found?.cod) return found.cod;
  if (!id) {
    const org = await upsertOrg(db, { tip: "studio_tematic", nume: studio.nume, localitate: studio.localitate, judet: studio.judet, site: studio.site, telefon: studio.telefon, sursaDatelor: "studio partener (QR)" });
    id = org.id;
    await setOrgStatus(db, id, "partener");
  }
  const { createOrgCode } = await import("@/lib/crm-bani");
  return createOrgCode(db, id);
}

/** Studioul în City Partners (Admin → Parteneri), cu legătura lui de recomandare. */
async function studioPartnerRef(studio: Studio, cod: string) {
  const [found] = await db.select({ id: partners.id }).from(partners)
    .where(and(eq(partners.numeMagazin, studio.nume), eq(partners.oras, studio.localitate))).limit(1);
  const id = found?.id ?? await savePartner(db, null, {
    numeMagazin: studio.nume, oras: studio.localitate, adresa: studio.adresa, persoanaContact: null, telefon: studio.telefon, email: null,
    comisionProcent: 25, activ: true, etapa: "agreat", categorie: "foto", judet: studio.judetCod, website: studio.site, sursa: "studio partener Cartea Neamului (QR)",
    note: `Studio partener (pagina ${studio.page}). Familiile primesc codul ${cod} (90% la Basic, primul an) prin QR-ul /studio din studio.`, tip: "magazin",
  }, null);
  return ensureRefCode(db, id);
}

/**
 * QR-ul din studioul partener (carteaneamului.ro/studio/sector-5). Prima scanare face organizația în Admin → CRM și codul ei
 * NEAM-XXXX în Stripe (90% la Basic, primul an, ca NEAM90) și trece studioul în City Partners. Fiecare scanare ține minte de la
 * ce partener a venit omul (ca /r/<cod>) și trimite la /cod/<COD>, care pune reducerea și duce la cont nou sau la plată.
 * Dacă ceva nu merge, omul ajunge pe pagina studioului, nu pe o eroare.
 */
export async function GET(req: Request, { params }: { params: Promise<{ slug: string }> }) {
  const studio = STUDIO_QR[(await params).slug];
  if (!studio) return NextResponse.redirect(new URL("/studiouri-partenere", req.url), 303);
  try {
    const cod = await studioCode(studio);
    const res = NextResponse.redirect(new URL(`/cod/${encodeURIComponent(cod)}`, req.url), 303);
    const ref = await studioPartnerRef(studio, cod).catch((e) => { console.error("studio QR, City Partners:", e); return null; });
    if (ref) res.cookies.set(REF_COOKIE, ref, { httpOnly: true, sameSite: "lax", secure: process.env.NODE_ENV === "production", path: "/", maxAge: 60 * 86_400 });
    return res;
  } catch (e) {
    console.error("studio QR:", e);
    return NextResponse.redirect(new URL(studio.page, req.url), 303);
  }
}
