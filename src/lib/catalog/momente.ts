/**
 * Catalogul unic al Cărții Neamului (Daniel, 02.12.2026, Etapa 1 din arhitectura de marketplace): tot ce se vinde pe site și ce
 * oferă partenerii stă într-un „moment de familie” (nunta, amintirile bunicilor, cartea neamului, cadouri, diaspora, locuri pentru
 * amintiri, școală), nu într-un raft de magazin. Aici sunt doar datele fixe, fără baza de date, ca să poată fi folosite oriunde
 * (pagini, căutare, sitemap, teste). Ofertele vin din src/lib/catalog/oferte.ts.
 *
 * Paginile de momente (/produse/<moment>) sunt deocamdată doar în română și intră în Google doar de la MIN_INDEX oferte.
 * Fără limbaj religios în titluri și texte (testul din tests/catalog.test.ts).
 */
import type { ShopCategory } from "@/lib/invitatii-nunta";

export const CATALOG_PATH = "/produse";
/** De la câte oferte o pagină de moment intră în Google și în sitemap (sub prag: noindex, follow). */
export const MIN_INDEX = 3;

/** Ofertele fixe, care nu stau în tabelul de produse: planurile și cartea din Admin → Manager control, studioul, designul tematic. */
export type BuiltinKey = "abonament" | "carte" | "cadou" | "pastrare" | "studio-sector-5" | "design-tematic" | "scoala" | "pachet-nunta";

export type Moment = {
  slug: string;
  /** Numele scurt (meniu, carduri, căutare). */
  name: string;
  h1: string;
  metaTitle: string;
  metaDescription: string;
  /** Primul paragraf, sub titlu. */
  lead: string;
  /** Categoriile magazinului ale căror produse intră aici când produsul nu are momente alese în Admin → Catalog. */
  categories: ShopCategory[];
  /** Ofertele fixe din acest moment. */
  builtins: BuiltinKey[];
  /** Ghidurile legate (adrese care există în content/ghid), arătate sub oferte. */
  guides: string[];
  /** Cuvinte pentru căutarea din site. */
  keys: string[];
};

export const MOMENTS: Moment[] = [
  {
    slug: "nunta-in-familie", name: "Nunta în familie",
    h1: "Nunta în familie: invitații și accesorii cu motive din regiunea voastră",
    metaTitle: "Nunta în familie: invitații de nuntă și accesorii tradiționale",
    metaDescription: "Invitații de nuntă și accesorii cu motive populare pe regiuni (meniu, carduri de loc, mulțumire), PDF de printat. Mirii intră apoi în arborele familiei.",
    lead: "O nuntă e o ramură nouă în arbore. Aici găsești invitațiile și accesoriile cu motivele regiunii din care vine familia, de printat acasă sau la tipografie. După nuntă, mirii intră în Cartea Neamului, cu data și pozele zilei.",
    categories: ["invitatie", "accesorii"], builtins: ["pachet-nunta"],
    guides: ["/ghid/cum-scrii-povestea-familiei", "/ghid/cum-pastrezi-pozele-vechi"],
    keys: ["nunta", "invitatii nunta", "invitatie nunta", "accesorii nunta", "meniu nunta", "carduri de loc", "save the date", "miri", "marturii nunta", "pachet nunta", "cadou invitati", "cadouri nuntasi", "cadou nuntasi"],
  },
  {
    slug: "amintirile-bunicilor", name: "Amintirile bunicilor",
    h1: "Amintirile bunicilor: jurnale, întrebări și vocea lor păstrată",
    metaTitle: "Amintirile bunicilor: jurnale de completat și Lada cu amintiri",
    metaDescription: "Jurnale de familie de completat cu bunicii, întrebări pentru o seară împreună și Lada cu amintiri, unde vocea și poveștile lor rămân pentru nepoți.",
    lead: "Bunicii știu povești pe care nu le scrie nicăieri altcineva. Jurnalele de aici sunt făcute ca să fie completate împreună, la o cafea sau de sărbători, iar în Cartea Neamului vocea și poveștile lor rămân lângă numele lor, în arbore.",
    categories: ["jurnal"], builtins: ["abonament"],
    guides: ["/ghid/intrebari-pentru-bunici", "/ghid/cum-intervievezi-bunicii", "/ghid/cum-inregistrezi-glasul-bunicilor", "/ghid/caietul-cu-retetele-bunicii"],
    keys: ["bunici", "bunica", "bunic", "jurnal", "jurnale", "amintiri", "povesti bunici", "intrebari pentru bunici", "lada cu amintiri"],
  },
  {
    slug: "cartea-neamului", name: "Cartea neamului",
    h1: "Cartea neamului: arborele familiei, cartea PDF și păstrarea arhivei",
    metaTitle: "Cartea neamului: arbore genealogic, carte PDF și păstrare",
    metaDescription: "Arborele familiei cu poze, documente și povești, cartea familiei în PDF de tipărit și păstrarea arhivei de la an la an.",
    lead: "Inima platformei: arborele în care adaugi rudele, pozele, actele și poveștile, cartea familiei care se face singură din ele și păstrarea arhivei, ca nimic să nu se piardă.",
    categories: ["arbori"], builtins: ["abonament", "carte", "pastrare"],
    guides: ["/ghid/arbore-genealogic-gratuit-online-pas-cu-pas", "/ghid/carte-cu-arborele-genealogic", "/ghid/cum-scanezi-poze-si-documente"],
    keys: ["arbore genealogic", "cartea familiei", "carte pdf", "pastrare", "abonament", "planuri", "basic", "familie", "premium", "arbore printabil", "arbore de completat", "sablon arbore", "fisa familiei", "evantai"],
  },
  {
    slug: "cadouri-de-familie", name: "Cadouri de familie",
    h1: "Cadouri de familie: un an dăruit, jurnale și cartea neamului",
    metaTitle: "Cadouri de familie cu sens: arbore genealogic dăruit și jurnale",
    metaDescription: "Cadouri pentru părinți și bunici care au de toate: un an de Cartea Neamului dăruit, jurnale de completat împreună și cartea familiei.",
    lead: "Pentru cei care au de toate, un cadou care rămâne: un an în care familia își adună arborele, pozele și poveștile, sau un jurnal completat împreună cu bunicii.",
    categories: ["jurnal", "arbori"], builtins: ["cadou", "carte"],
    guides: ["/ghid/cadou-pentru-bunicii-care-au-tot", "/ghid/intrebari-pentru-bunici-de-craciun"],
    keys: ["cadou", "cadouri", "cadou bunici", "cadou parinti", "cadou craciun", "an daruit", "card cadou"],
  },
  {
    slug: "familia-din-diaspora", name: "Familia din diaspora",
    h1: "Familia din diaspora: rădăcini păstrate departe de casă",
    metaTitle: "Familia din diaspora: produse bilingve și cadouri pentru acasă",
    metaDescription: "Pentru românii din străinătate: produse bilingve pentru copiii crescuți în altă limbă, cadouri pentru bunicii de acasă și arborele familiei, oriunde ați fi.",
    lead: "Copiii crescuți în altă țară au bunicii în România. Aici sunt produsele bilingve, pe care le pot citi și ei, și cadourile pe care le trimiți acasă de oriunde.",
    categories: ["copii"], builtins: ["cadou", "abonament"],
    guides: ["/ghid/copiii-din-diaspora-si-bunicii-din-romania", "/ghid/arbore-genealogic-familie-romania-sua-canada"],
    keys: ["diaspora", "bilingv", "bilingve", "strainatate", "romani din strainatate", "copii in strainatate"],
  },
  {
    slug: "locuri-pentru-amintiri", name: "Locuri pentru amintiri",
    h1: "Locuri pentru amintiri: studiouri partenere și design tematic",
    metaTitle: "Locuri pentru amintiri de familie: studiouri partenere",
    metaDescription: "Studiouri foto și spații tematice partenere unde familiile își fac poze împreună, păstrate apoi în arbore, plus design tematic pentru spațiile care vor să intre în rețea.",
    lead: "Amintirile noi se fac undeva: într-un studio, într-un spațiu tematic pentru copii, la o poză de grup cu bunicii. Partenerii de aici sunt locurile unde se fac, iar Cartea Neamului e locul unde rămân.",
    categories: [], builtins: ["studio-sector-5", "design-tematic"],
    guides: ["/ghid/cum-pastrezi-pozele-vechi"],
    keys: ["studio foto", "studiou", "studiouri partenere", "poze de familie", "sedinta foto", "design tematic", "spatiu copii", "sector 5"],
  },
  {
    slug: "copii-si-scoala", name: "Copii și școală",
    h1: "Copii și școală: arborele familiei la clasă și acasă",
    metaTitle: "Copii și școală: fișe de arbore genealogic și proiecte de familie",
    metaDescription: "Fișe gratuite de arbore genealogic pentru școală, întrebări pentru bunici și arborele familiei pe care copiii îl completează împreună cu părinții.",
    lead: "Proiectul „arborele familiei” de la școală e primul pas. Aici sunt fișele gratuite pentru clasă și arborele în care copilul continuă acasă, cu părinții și bunicii.",
    categories: ["jurnal", "copii"], builtins: ["scoala", "abonament"],
    guides: ["/ghid/intrebari-pentru-bunici", "/ghid/greseli-frecvente-arbore-genealogic"],
    keys: ["scoala", "copii", "elevi", "proiect arbore genealogic", "fisa arbore genealogic", "clasa", "abecedar", "alfabet", "fise familia mea"],
  },
];

export const momentPath = (m: Pick<Moment, "slug">) => `${CATALOG_PATH}/${m.slug}`;
export const momentBySlug = (slug: unknown) => (typeof slug === "string" ? MOMENTS.find((m) => m.slug === slug) ?? null : null);
export const MOMENT_SLUGS = MOMENTS.map((m) => m.slug);
export const isMomentSlug = (v: unknown): v is string => typeof v === "string" && MOMENT_SLUGS.includes(v);

/** Tipurile de oferte (coloana offer_type). */
export const OFFER_TYPES = { digital: "Produs digital", serviciu: "Serviciu propriu", serviciu_partener: "Serviciu partener" } as const;
export type OfferType = keyof typeof OFFER_TYPES;
export const isOfferType = (v: unknown): v is OfferType => typeof v === "string" && v in OFFER_TYPES;

/** Felul prețului (coloana price_mode): fix, „de la”, la cerere (servicii). */
export const PRICE_MODES = { fix: "Preț fix", de_la: "De la…", la_cerere: "La cerere" } as const;
export type PriceMode = keyof typeof PRICE_MODES;
export const isPriceMode = (v: unknown): v is PriceMode => typeof v === "string" && v in PRICE_MODES;

/** Momentele unui produs: cele alese în Admin → Catalog sau, dacă nu e ales niciunul, cele implicite ale categoriei lui. */
export function momentsFor(p: { category: ShopCategory; moments: string[]; bilingual?: string | null }): string[] {
  const chosen = p.moments.filter(isMomentSlug);
  const base = chosen.length ? chosen : MOMENTS.filter((m) => m.categories.includes(p.category)).map((m) => m.slug);
  // Un produs bilingv ajunge singur și la familia din diaspora.
  return p.bilingual && !base.includes("familia-din-diaspora") ? [...base, "familia-din-diaspora"] : base;
}

/** „Sânmartin” → „sanmartin”: fără diacritice, litere mici, fără semne (aceeași regulă ca în căutarea din site). */
export const plainText = (s: string) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[-‐–—'’`".,:;()!?/]/g, " ").replace(/\s+/g, " ").trim();

/** Etichetele scrise în Admin („Bunici, Maramureș; școală”) → listă curată, fără dubluri, cel mult 20 a câte 40 de caractere. */
export function parseTags(v: unknown): string[] {
  if (typeof v !== "string") return [];
  const out: string[] = [];
  for (const raw of v.split(/[,;\n]/)) {
    const t = raw.trim().replace(/\s+/g, " ").slice(0, 40).toLowerCase();
    if (t && !out.includes(t)) out.push(t);
    if (out.length >= 20) break;
  }
  return out;
}

/** Perechea de limbi a unui produs bilingv („ro+en”, „RO + IT”) → „ro+en”; gol sau greșit → null. */
export function parseBilingual(v: unknown): string | null {
  if (typeof v !== "string") return null;
  const parts = v.toLowerCase().split(/[+/,\s]+/).filter(Boolean);
  if (parts.length < 2 || parts.length > 3 || !parts.every((p) => /^[a-z]{2}$/.test(p)) || new Set(parts).size !== parts.length) return null;
  return parts.join("+");
}

/** Cheia stabilă a unei oferte în tot catalogul (favorite, evenimente, campanii): „jurnal:bunica-povesteste”, „plan:carte”. */
export const itemRef = (kind: string, slug: string) => `${kind}:${slug}`;
