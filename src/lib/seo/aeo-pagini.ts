import { LOCALES, localizedPath, type Locale } from "@/i18n/locales";
import type { PlanSettings } from "@/lib/plans";
import { operator } from "@/lib/legal";
import { FACEBOOK_URL, INSTAGRAM_URL, TIKTOK_URL } from "@/lib/contact";
import { loadCollection } from "@/lib/continut/colectii";
import { loadNames } from "@/lib/continut/nume";
import { loadCounties } from "@/lib/continut/localitati";
import { SITE_URL } from "@/lib/site-url";
import { orgFull } from "@/lib/seo/organizatie";
import { hubPrices } from "./ghid-comparatie";
import { AEO_LANGS, ALEGERE, DESPRE, type AeoContent, type AeoLang, type Stats } from "./aeo-pagini-texte";

/**
 * Paginile-răspuns din etapa 3 AEO (Daniel, 09.12.2026: „fă tot ce poți”): „Cel mai bun site de arbore genealogic: cum alegi”
 * (comparație cinstită cu FamilySearch, MyHeritage, Ancestry, Geni) și „Despre Cartea Neamului” (date verificabile, Organization
 * completă cu sameAs). Text în src/lib/seo/aeo-pagini-texte.ts, în ro, en, it, es, de, fr; prețurile din Admin.
 */
export const ALEGERE_PATH = "/cel-mai-bun-site-arbore-genealogic";
export const DESPRE_PATH = "/despre";
export const AEO3_UPDATED = "2026-12-09";
export const AEO_PAGE_LOCALES: readonly Locale[] = LOCALES.filter((l) => ["ro", "en-GB", "en-US", "it", "es", "de", "fr"].includes(l));

export type AeoKind = "alegere" | "despre";
export const aeoPath = (k: AeoKind) => (k === "alegere" ? ALEGERE_PATH : DESPRE_PATH);
const langOf = (l: Locale): AeoLang => {
  const k = l === "en-GB" || l === "en-US" ? "en" : l;
  return (AEO_LANGS as readonly string[]).includes(k) ? (k as AeoLang) : "en";
};

const FOUNDED = "2026";
const CITY = "Cluj-Napoca";
const PRESS_EMAIL = "contact@carteaneamului.ro";
export const SOCIALS = [FACEBOOK_URL, TIKTOK_URL, INSTAGRAM_URL];

/** Cifrele și datele de identificare, citite din conținut și din datele operatorului (nimic scris de mână). */
export function aeoStats(): Stats {
  const o = operator();
  return {
    guides: loadCollection("ghid").length, names: loadNames().length, counties: loadCounties().length,
    founded: FOUNDED, city: CITY, operator: o.name, cui: o.cui, regCom: o.regCom, email: o.email, press: PRESS_EMAIL,
  };
}

export function aeoContent(kind: AeoKind, locale: Locale, s: PlanSettings): AeoContent {
  const p = hubPrices(locale, s);
  const l = langOf(locale);
  return kind === "alegere" ? ALEGERE[l](p) : DESPRE[l](p, aeoStats());
}

export const aeoUrl = (k: AeoKind, l: Locale) => `${SITE_URL}${localizedPath(aeoPath(k), l)}`;

/** Organizația completă, cu datele verificabile: fondare, localitate (fără adresa de acasă), email, limbi, rețele sociale. */
export function orgVerified() {
  const o = operator();
  return {
    ...orgFull(SOCIALS),
    description: "Romanian online family tree platform for families in Romania and the diaspora.",
    foundingDate: FOUNDED,
    foundingLocation: { "@type": "Place", name: `${CITY}, Romania` },
    address: { "@type": "PostalAddress", addressLocality: CITY, addressCountry: "RO" },
    email: PRESS_EMAIL,
    taxID: o.cui,
    legalName: o.name,
    areaServed: "Worldwide",
    knowsLanguage: [...new Set(LOCALES.map((x) => (x.startsWith("en") ? "en" : x)))],
    contactPoint: [{ "@type": "ContactPoint", contactType: "customer support", email: o.email, availableLanguage: ["ro", "en"], url: `${SITE_URL}/contact` }],
    knowsAbout: ["Genealogy", "Family tree", "Romanian parish registers", "Romanian civil registration", "GEDCOM"],
  };
}

/** Datele structurate: WebPage (AboutPage pentru „Despre”) + Organization + FAQPage. */
export function aeoJsonLd(kind: AeoKind, locale: Locale, c: AeoContent) {
  const url = aeoUrl(kind, locale);
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": kind === "despre" ? "AboutPage" : "WebPage", "@id": `${url}#page`, url, name: c.title, description: c.description,
        inLanguage: locale, isPartOf: { "@id": `${SITE_URL}/#website` }, dateModified: AEO3_UPDATED,
        ...(kind === "despre" ? { about: { "@id": `${SITE_URL}/#organization` }, mainEntity: { "@id": `${SITE_URL}/#organization` } } : { mainEntity: { "@id": `${url}#intrebari` } }),
        author: { "@id": `${SITE_URL}/#organization` }, publisher: { "@id": `${SITE_URL}/#organization` },
        speakable: { "@type": "SpeakableSpecification", cssSelector: [".aeo-answer", "h1"] },
      },
      orgVerified(),
      {
        "@type": "FAQPage", "@id": `${url}#intrebari`, inLanguage: locale,
        mainEntity: c.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
      },
    ],
  };
}

/** Textul paginii ca Markdown, pentru /llms-full.txt. */
export function aeoMarkdown(kind: AeoKind, locale: Locale, s: PlanSettings): string {
  const c = aeoContent(kind, locale, s);
  const out = [`## ${c.h1}`, "", `URL: ${aeoUrl(kind, locale)}`, "", c.answer, ""];
  for (const sec of c.sections) {
    out.push(`### ${sec.q}`, "");
    if (sec.p) out.push(sec.p, "");
    for (const i of sec.items) out.push(`- ${i}`);
    out.push("");
  }
  if (c.table) {
    out.push(`### ${c.table.q}`, "", c.table.intro, "", `| ${c.table.head.join(" | ")} |`, `|${c.table.head.map(() => " --- |").join("")}`);
    for (const r of c.table.rows) out.push(`| ${r.join(" | ")} |`);
    out.push("", c.table.verdict, "");
  }
  out.push(`### ${c.faqTitle}`, "");
  for (const f of c.faq) out.push(`**${f.q}**`, "", f.a, "");
  return out.join("\n");
}
