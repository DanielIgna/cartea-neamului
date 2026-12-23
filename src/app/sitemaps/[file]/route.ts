import { sitemapGroups, urlsetXml, xmlResponse } from "@/lib/continut/sitemap";
import { publishedMap } from "@/lib/motor-seo/motor";
import { db } from "@/db";
import { hiddenShopHubs, isHiddenHub, shopSitemap } from "@/lib/invitatii-nunta-sitemap";

export const dynamic = "force-static";
export const revalidate = 86400;
export const dynamicParams = false;

export function generateStaticParams() {
  return sitemapGroups().map((g) => ({ file: `${g.name}.xml` }));
}

/** O parte din harta site-ului (o secțiune), trimisă din indexul de la /sitemap.xml. */
export async function GET(_req: Request, { params }: { params: Promise<{ file: string }> }) {
  const { file } = await params;
  const g = sitemapGroups(await publishedMap(db), await shopSitemap(db)).find((x) => `${x.name}.xml` === file);
  if (!g) return new Response("Nu există", { status: 404 });
  // Listele categoriilor de magazin încă goale sau oprite au „noindex”, deci nu intră în sitemap.
  const hidden = await hiddenShopHubs(db);
  return xmlResponse(urlsetXml(g.urls.filter((u) => !isHiddenHub(hidden, u.path))));
}
