import { readFileSync, existsSync } from "node:fs";
import { SEO_FOCUS } from "./focus-seo";
import path from "node:path";
import { LOCALES, type Locale } from "@/i18n/locales";
import { LANG_OF } from "@/lib/diaspora/tipuri";
import { getName, loadNames, type NameKind, type Surname } from "./nume";
import type { RegionKey } from "./regiuni";
import { NAME_UI } from "./nume-limbi-ui";

/**
 * Paginile de nume în alte limbi (Daniel, 04.12.2026: tinerii din diaspora și părinții lor caută „Popescu meaning” sau
 * „cognome Popescu”): /en/nume/<slug>, /it/nume/<slug>… Textul propriu al fiecărui nume (sens, notă, poveste) e tradus din
 * content/nume/nume.json în content/nume/traduceri/<limba>.json, fără nimic adăugat; restul paginii (felul numelui, regiunile,
 * terminațiile, cum cauți din străinătate) vine din textele de mai jos, aceleași pentru toate numele unei limbi.
 * Un nume fără traducere într-o limbă rămâne doar în română (/en/nume/<slug> trimite cu 308 la /nume/<slug>).
 */
export const NAME_LANGS = ["en", "it", "es", "de", "fr", "nl", "da"] as const;
export type NameLang = (typeof NAME_LANGS)[number];
export const isNameLang = (l: unknown): l is NameLang => (NAME_LANGS as readonly string[]).includes(l as string);

export type NameTranslation = { meaning: string; note?: string; story?: string[] };

const cache = new Map<NameLang, Record<string, NameTranslation>>();
export function loadTranslations(lang: NameLang): Record<string, NameTranslation> {
  const hit = cache.get(lang);
  if (hit) return hit;
  // O limbă fără textele comune (NAME_UI) nu are încă pagini, chiar dacă fișierul de traduceri există.
  const file = path.join(process.cwd(), "content", "nume", "traduceri", `${lang}.json`);
  const all = NAME_UI[lang] && existsSync(file) ? (JSON.parse(readFileSync(file, "utf8")) as { nume: Record<string, NameTranslation> }).nume : {};
  // Doar numele care există în lista românească (o traducere rămasă fără pagină nu apare nicăieri).
  const own = Object.fromEntries(Object.entries(all).filter(([slug]) => !!getName(slug)));
  cache.set(lang, own);
  return own;
}

export const translationOf = (slug: string, lang: NameLang): NameTranslation | null => loadTranslations(lang)[slug] ?? null;

/** Numele traduse într-o limbă, în ordinea alfabetică a listei românești. */
export const namesIn = (lang: NameLang): Surname[] => loadNames().filter((n) => !!translationOf(n.slug, lang));

/** Limbile (în afară de română) în care e tradus un nume. */
export const langsOf = (slug: string): NameLang[] => NAME_LANGS.filter((l) => !!translationOf(slug, l));

/** Limba paginii pentru o limbă a site-ului (en-GB și en-US → en); null pentru română și limbile fără pagini de nume. */
export const nameLangOf = (locale: Locale): NameLang | null => {
  const l = LANG_OF[locale];
  return isNameLang(l) ? l : null;
};

/** Limbile site-ului în care are text o pagină de nume (pentru hreflang și canonica din page-metadata). */
export const nameLocales = (langs: readonly NameLang[]): Locale[] => LOCALES.filter((l) => l === "ro" || (nameLangOf(l) !== null && langs.includes(nameLangOf(l)!)));

/** Cuvintele textului propriu al unui nume tradus (sens, notă, poveste): sub prag, pagina rămâne deschisă, dar fără Google. */
export const INTL_MIN_WORDS = 60;
export const ownWords = (t: NameTranslation) => [t.meaning, t.note ?? "", ...(t.story ?? [])].join(" ").split(/\s+/).filter(Boolean).length;
// Concentrarea din 10.12.2026 (src/lib/continut/focus-seo.ts): numele traduse stau deocamdată în afara indexului.
export const intlIndexable = (t: NameTranslation, focus = SEO_FOCUS) => !focus && ownWords(t) >= INTL_MIN_WORDS;

/** Data ultimei schimbări a traducerilor (pentru sitemap, ca rezervă la src/data/seo-versiuni.json). */
export const NAME_TRANSLATIONS_UPDATED = new Date("2026-12-04T00:00:00Z");

/** Sursa fișierului src/lib/continut/nume-limbi-generat.ts (citit de middleware, care nu poate citi fișierele de traduceri). */
export function nameLangsSource(): string {
  const rows = loadNames().map((n) => [n.slug, langsOf(n.slug)] as const).filter(([, l]) => l.length);
  const hub = NAME_LANGS.filter((l) => namesIn(l).length);
  return [
    "// Fișier generat de scripts/nume-limbi.ts. Nu-l schimba de mână.",
    "/** Limbile (în afară de română) în care e tradusă fiecare pagină de nume: slug → limbile, despărțite prin spațiu. */",
    "export const NAME_PAGE_LANGS: Record<string, string> = {",
    ...rows.map(([slug, l]) => `  ${JSON.stringify(slug)}: ${JSON.stringify(l.join(" "))},`),
    "};",
    "/** Limbile în care există hubul /<limba>/nume (măcar un nume tradus). */",
    `export const NAME_HUB_LANGS = ${JSON.stringify(hub.join(" "))};`,
    "",
  ].join("\n");
}

/** Textele comune ale paginilor de nume într-o limbă. */
export type NameUi = {
  home: string; hubCrumb: string; hubTitle: string; hubDescription: string; hubH1: string; hubIntro: string[]; hubAll: string;
  title: (name: string) => string;
  descriptions: (name: string, region: string | null, variant: string | null) => string[];
  h1: (name: string) => string; cardAlt: (name: string) => string;
  kindLabel: Record<NameKind, string>; kindText: Record<NameKind, string>;
  regionName: Record<RegionKey, string>; list: (xs: string[]) => string;
  factRegions: string; factVariants: string; wholeCountry: string;
  readRo: string; readRoLink: (name: string) => string;
  ctaTop: string; ctaTopNote: string; ctaTitle: (name: string) => string; ctaText: string;
  origin: string; story: (name: string) => string; where: string;
  whereText: (name: string, regions: string[]) => string;
  variants: string; variantsText: (name: string, variants: string[]) => string; diacritics: string;
  endingsTitle: string; endingsIntro: string; endingThis: (name: string, ending: string) => string;
  endings: { ending: string; text: string; examples: string[] }[];
  abroadTitle: (name: string) => string; abroad: string[];
  related: string; allNames: string; crumbsLabel: string;
};

/** Descrierea paginii unui nume tradus, între 120 și 155 de caractere (prima formă care încape). */
export function intlNameDescription(n: Surname, lang: NameLang): string {
  const u = NAME_UI[lang]!;
  const region = n.regions.length ? u.list(n.regions.slice(0, 2).map((r) => u.regionName[r])) : null;
  const all = [...u.descriptions(n.name, region, n.variants[0] ?? null), ...u.descriptions(n.name, null, null)];
  return all.find((d) => d.length >= 120 && d.length <= 155) ?? all.find((d) => d.length <= 155) ?? all[all.length - 1];
}
