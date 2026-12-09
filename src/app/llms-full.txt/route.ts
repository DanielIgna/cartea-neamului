import { db } from "@/db";
import { LANGUAGE_NAMES, LOCALES, localizedPath } from "@/i18n/locales";
import { loadCollection } from "@/lib/continut/colectii";
import { DEFAULT_SETTINGS, planSettings } from "@/lib/plans";
import { pageLocales } from "@/lib/public-pages";
import { HUB_PATH, hubMarkdown } from "@/lib/seo/ghid-comparatie";
import { SITE_URL } from "@/lib/site-url";
import { sitemapGroups } from "@/lib/continut/sitemap";
import { publishedMap } from "@/lib/motor-seo/motor";
import { aeoBlock } from "@/lib/seo/llms";
import { ALEGERE_PATH, DESPRE_PATH, aeoMarkdown, type AeoKind } from "@/lib/seo/aeo-pagini";

export const revalidate = 600;

/**
 * /llms-full.txt (Daniel, 09.12.2026, AEO): varianta lungă a lui /llms.txt, de citit dintr-o bucată de motoarele cu răspunsuri:
 * rezumatul și prețurile (din Admin), ghidul „arbore online vs. desenat de mână” întreg în fiecare limbă (cu tabelul și
 * întrebările frecvente, aceleași cuvinte ca pe pagină) și lista tuturor ghidurilor, cu descrierea lor, în toate limbile.
 * Nimic din arbori sau din conturi.
 */
async function build(): Promise<string> {
  const s = await planSettings(db).catch(() => DEFAULT_SETTINGS);
  const out: string[] = [
    "# Cartea Neamului: textul complet pentru motoarele cu răspunsuri",
    "",
    `> Platformă românească pentru arborele genealogic al familiei, în ${LOCALES.length - 1} variante de limbă, pentru familiile din România și din diaspora. Site: ${SITE_URL}. Rezumatul scurt: ${SITE_URL}/llms.txt`,
    "",
    ...aeoBlock(s),
    "",
  ];
  const seen = new Set<string>();
  for (const l of LOCALES) {
    if (!pageLocales(HUB_PATH).includes(l)) continue;
    const path = localizedPath(HUB_PATH, l);
    if (seen.has(path)) continue;
    seen.add(path);
    out.push(`# ${LANGUAGE_NAMES[l]}`, "", hubMarkdown(l, s), "");
  }
  for (const [kind, path] of [["alegere", ALEGERE_PATH], ["despre", DESPRE_PATH]] as [AeoKind, string][]) {
    const done = new Set<string>();
    for (const l of LOCALES) {
      if (!pageLocales(path).includes(l)) continue;
      const lp = localizedPath(path, l);
      if (done.has(lp)) continue;
      done.add(lp);
      out.push(`# ${LANGUAGE_NAMES[l]}`, "", aeoMarkdown(kind, l, s), "");
    }
  }
  const guides = loadCollection("ghid");
  const langs = [...new Set(guides.map((g) => g.lang))].sort((a, b) => (a === "ro" ? -1 : b === "ro" ? 1 : a.localeCompare(b)));
  out.push("# Toate ghidurile gratuite (titlu, adresă, rezumat)", "");
  for (const lang of langs) {
    out.push(`## Ghiduri: ${lang}`, "");
    for (const g of guides.filter((x) => x.lang === lang)) out.push(`- [${g.title}](${SITE_URL}${g.path}): ${g.description}`);
    out.push("");
  }
  // Toate paginile din sitemap (cele bune de indexat), pe grupe: nume, localități, diaspora, unelte, cadouri, limbi… (Etapa 2 AEO).
  const published = await publishedMap(db).catch(() => new Map<string, Date>());
  out.push("# Toate paginile publice indexate, pe grupe", "");
  for (const g of sitemapGroups(published)) {
    if (!g.urls.length) continue;
    out.push(`## ${g.label} (${g.urls.length})`, "");
    for (const u of g.urls) out.push(`- ${SITE_URL}${u.path}`);
    out.push("");
  }
  return `${out.join("\n")}\n`;
}

export async function GET() {
  return new Response(await build(), { headers: { "content-type": "text/plain; charset=utf-8", "cache-control": "public, max-age=3600" } });
}
