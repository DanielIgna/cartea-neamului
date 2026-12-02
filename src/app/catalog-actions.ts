"use server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { shopProduct } from "@/db/schema";
import { currentUser } from "@/lib/access";
import { adminReady } from "@/lib/admin-access";
import { MOMENTS, isMomentSlug, isOfferType, isPriceMode, parseBilingual, parseTags, plainText } from "@/lib/catalog/momente";

/**
 * Admin → Catalog (Daniel, 02.12.2026): câmpurile de catalog ale unui produs (momentele de familie, etichetele, tipul ofertei,
 * felul prețului, perechea de limbi, autorul, partenerul din CRM). Restul produsului (textele, prețul, fișierul) se schimbă tot
 * din pagina lui de categorie. Verifică pe server că omul e admin.
 */
export async function saveCatalogFieldsAction(form: FormData) {
  const me = await currentUser();
  if (!(await adminReady(me))) redirect("/admin");
  const id = String(form.get("rid") ?? "");
  if (!/^[\w-]{1,80}$/.test(id)) redirect("/admin/catalog?eroare=produs");
  const [row] = await db.select().from(shopProduct).where(eq(shopProduct.id, id));
  if (!row) redirect("/admin/catalog?eroare=produs");
  const moments = form.getAll("moments").filter(isMomentSlug);
  const tags = parseTags(form.get("tags"));
  const bilingualRaw = String(form.get("bilingual") ?? "").trim();
  const bilingual = bilingualRaw ? parseBilingual(bilingualRaw) : null;
  if (bilingualRaw && !bilingual) redirect(`/admin/catalog?eroare=limbi#p-${id}`);
  const offerType = form.get("offerType");
  const priceMode = form.get("priceMode");
  const author = String(form.get("author") ?? "").trim().slice(0, 80) || null;
  const partner = String(form.get("partnerOrgId") ?? "").trim();
  const texts = (row.texts ?? {}) as Record<string, { name?: string; title?: string; tagline?: string }>;
  const ro = texts.ro ?? {};
  const searchPlain = plainText([ro.name, ro.title, ro.tagline, row.region, ...tags, ...moments.map((m) => MOMENTS.find((x) => x.slug === m)?.name ?? "")].filter(Boolean).join(" ")).slice(0, 2000);
  await db.update(shopProduct).set({
    moments, tags, bilingual, author, searchPlain,
    offerType: isOfferType(offerType) ? offerType : "digital",
    priceMode: isPriceMode(priceMode) ? priceMode : "fix",
    partnerOrgId: /^[0-9a-f-]{36}$/i.test(partner) ? partner : null,
    updatedAt: new Date(),
  }).where(eq(shopProduct.id, id));
  revalidatePath("/admin/catalog");
  revalidatePath("/produse/[moment]", "page");
  revalidatePath("/produse");
  revalidatePath("/pub/[v]/produse", "page");
  revalidatePath("/sitemap.xml");
  revalidatePath("/sitemaps/pagini.xml");
  redirect(`/admin/catalog?ok=1#p-${id}`);
}
