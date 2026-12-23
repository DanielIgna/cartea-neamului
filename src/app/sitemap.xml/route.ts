import { mainSitemapXml, sitemapGroups, xmlResponse } from "@/lib/continut/sitemap";
import { publishedMap } from "@/lib/motor-seo/motor";
import { db } from "@/db";
import { shopSitemap } from "@/lib/invitatii-nunta-sitemap";

export const dynamic = "force-static";
export const revalidate = 86400;

/** Harta site-ului pentru Google (vezi src/lib/continut/sitemap.ts), cu comunele publicate de motorul SEO. */
export async function GET() {
  return xmlResponse(mainSitemapXml(sitemapGroups(await publishedMap(db), await shopSitemap(db))));
}
