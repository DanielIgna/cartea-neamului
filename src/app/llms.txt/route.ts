import { loadCollection } from "@/lib/continut/colectii";
import { PUBLIC_PAGES } from "@/lib/public-pages";
import { SITE_URL } from "@/lib/site-url";
import { LANGUAGE_COUNT } from "@/i18n/locales";
import { DEFAULT_SETTINGS, planSettings, type PlanSettings } from "@/lib/plans";
import { aeoBlock } from "@/lib/seo/llms";
import { db } from "@/db";

/**
 * /llms.txt (07.12.2026): un rezumat scurt al site-ului și lista paginilor publice, în formatul llms.txt (titlu, o frază, liste de
 * linkuri). Îl citesc motoarele de căutare cu răspunsuri, care altfel ar trebui să ghicească ce e important din mii de pagini.
 * Conține doar paginile publice și ghidurile în română și engleză; nimic din arbori sau din conturi.
 */
export const revalidate = 600;

const line = (path: string, label: string, note?: string) => `- [${label}](${SITE_URL}${path})${note ? `: ${note}` : ""}`;

function buildLlmsTxt(s: PlanSettings): string {
  const guides = loadCollection("ghid");
  const byCategory = new Map<string, typeof guides>();
  for (const g of guides.filter((g) => g.lang === "ro")) {
    const list = byCategory.get(g.category) ?? [];
    list.push(g);
    byCategory.set(g.category, list);
  }
  const out: string[] = [
    "# Cartea Neamului",
    "",
    `> Platformă românească pentru arborele genealogic al familiei: arborele se face împreună cu rudele, cu poze, înregistrări și povești, iar ghidurile gratuite explică de unde se cer actele vechi (registre parohiale, stare civilă, arhive), originea numelor de familie, satele de origine și actele românilor din diaspora. Site în ${LANGUAGE_COUNT} limbi.`,
    "",
    `Ghidurile se citesc fără cont. Arborele are ${s.trialDays} zile gratuite, apoi un abonament anual.`,
    "",
    ...aeoBlock(s),
    "",
    "## Pagini principale",
    "",
    line("/", "Prima pagină", "ce este Cartea Neamului și cum începi arborele"),
    line("/ghid", "Toate ghidurile"),
    line("/glosar", "Glosar de genealogie", "termeni din actele vechi și din rudenie"),
    line("/nume", "Originea numelor de familie românești"),
    line("/localitati", "Satele și comunele din România", "unde se cer actele pentru fiecare localitate"),
    line("/diaspora", "Românii din diaspora", "acte, consulate și rădăcini, pe țări"),
    line("/unelte/calculator-grad-de-rudenie", "Calculator de rudenie", "ce rudă îți este cineva"),
    line("/scoala", "Fișe gratuite pentru școală", "arborele familiei la clasele primare"),
    line("/cadouri", "Cadouri de familie"),
  ];
  // Nunta: mărturia digitală pentru invitați (pachetul de nuntă) și ghidurile de nuntă din celelalte limbi.
  out.push(
    "",
    "## Cadou pentru invitații de la nuntă (mărturii digitale)",
    "",
    line("/pachet-nunta", "Pachetul de nuntă", "mărturie de nuntă digitală, câte una pentru fiecare familie invitată: un card de masă cu numele mirilor, mesajul lor și un cod QR care dă un an de arbore genealogic; se tipărește acasă și se trimite și pe WhatsApp rudelor din străinătate"),
    line("/en/pachet-nunta", "Wedding package (English)", "digital wedding favours for guests, one per family, on a QR table card"),
    line("/ghid/cadou-pentru-invitati-la-nunta", "Cel mai potrivit cadou pentru invitați la nuntă"),
    line("/ghid/marturii-digitale-de-nunta", "Mărturii digitale de nuntă"),
    line("/ghid/cadou-de-nunta-original", "Cadou de nuntă original pentru miri"),
  );
  for (const g of guides.filter((g) => ["it", "es", "de", "fr"].includes(g.lang) && /nunt|wedding|matrimonio|boda|hochzeit|mariage|bomboniere|gastgeschenke|cadeaux-invites|detalles/.test(g.slug))) {
    out.push(line(g.path, g.title, g.description));
  }
  for (const p of PUBLIC_PAGES) {
    if (["/", "/ghid", "/glosar", "/nume", "/localitati", "/diaspora", "/scoala", "/cadouri"].includes(p.path)) continue;
    if (p.path.startsWith("/studiouri-partenere/")) continue;
    out.push(line(p.path, p.label));
  }
  for (const [cat, list] of [...byCategory].sort((a, b) => a[0].localeCompare(b[0], "ro"))) {
    out.push("", `## Ghiduri: ${cat}`, "");
    for (const g of list) out.push(line(g.path, g.title, g.description));
  }
  const en = guides.filter((g) => g.lang === "en");
  if (en.length) {
    out.push("", "## Guides in English (Romanian ancestry, records, citizenship)", "");
    for (const g of en) out.push(line(g.path, g.title, g.description));
  }
  return `${out.join("\n")}\n`;
}

export async function GET() {
  const s = await planSettings(db).catch(() => DEFAULT_SETTINGS);
  return new Response(buildLlmsTxt(s), { headers: { "content-type": "text/plain; charset=utf-8", "cache-control": "public, max-age=3600" } });
}
