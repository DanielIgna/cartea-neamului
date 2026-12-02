import { NextResponse } from "next/server";
import { and, eq } from "drizzle-orm";
import { db } from "@/db";
import { crmOrganizations } from "@/db/schema";
import { setOrgStatus, upsertOrg } from "@/lib/crm";
import { STUDIO_QR } from "@/lib/studiouri";

export const dynamic = "force-dynamic";

/**
 * QR-ul din studioul partener (carteaneamului.ro/studio/sector-5). Prima scanare face organizația în Admin → CRM (dacă lipsește)
 * și codul ei NEAM-XXXX în Stripe (90% la Basic, primul an, ca NEAM90); fiecare scanare trimite la /cod/<COD>, care ține minte
 * codul și duce la cont nou sau la plată. Dacă Stripe nu răspunde, omul ajunge pe pagina studioului, nu pe o eroare.
 */
export async function GET(req: Request, { params }: { params: Promise<{ slug: string }> }) {
  const slug = (await params).slug;
  const studio = STUDIO_QR[slug];
  if (!studio) return NextResponse.redirect(new URL("/studiouri-partenere", req.url), 303);
  try {
    const [found] = await db.select({ id: crmOrganizations.id, cod: crmOrganizations.cod }).from(crmOrganizations)
      .where(and(eq(crmOrganizations.tip, "studio_tematic"), eq(crmOrganizations.nume, studio.nume))).limit(1);
    let id = found?.id;
    let cod = found?.cod ?? null;
    if (!id) {
      const org = await upsertOrg(db, { tip: "studio_tematic", nume: studio.nume, localitate: studio.localitate, judet: studio.judet, site: studio.site, telefon: studio.telefon, sursaDatelor: "studio partener (QR)" });
      id = org.id;
      await setOrgStatus(db, id, "partener");
    }
    if (!cod) {
      const { createOrgCode } = await import("@/lib/crm-bani");
      cod = await createOrgCode(db, id);
    }
    return NextResponse.redirect(new URL(`/cod/${encodeURIComponent(cod)}`, req.url), 303);
  } catch (e) {
    console.error("studio QR:", e);
    return NextResponse.redirect(new URL(studio.page, req.url), 303);
  }
}
