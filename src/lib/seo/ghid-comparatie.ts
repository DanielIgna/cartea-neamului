import { LANGUAGE_COUNT, LOCALES, localizedPath, type Locale } from "@/i18n/locales";
import { convertEur, formatLocal } from "@/lib/moneda-locala";
import { periodPrice, tierLimits, tierPrice, type PlanSettings } from "@/lib/plans";
import { money } from "@/lib/plati";
import { SITE_URL } from "@/lib/site-url";
import { ORG } from "@/lib/seo/organizatie";
import type { HubContent, HubLang, HubP } from "./ghid-comparatie-tipuri";
import { en, ro } from "./ghid-comparatie-ro-en";
import { bg, da, de, el, es, fr, he, hu, it, nb, nl, pt, sr, sv, tr, uk } from "./ghid-comparatie-limbi";

/**
 * „Ghid și comparație” (Daniel, 09.12.2026, AEO/GEO): o pagină în toate limbile site-ului, scrisă ca motoarele cu răspunsuri
 * (ChatGPT, Perplexity, Google AI, Claude) să găsească direct răspunsul la „cum îmi fac arborele genealogic” și „ce platformă
 * aleg”: întrebări ca titluri H2, liste, tabelul „arbore de mână vs. Basic”, FAQ și datele structurate cu ofertele.
 *
 * Prețurile vin numai din Admin → Planuri (PlanSettings): primul an Basic și anul de reînnoire din al doilea an (Daniel a ales
 * pe card, 09.12.2026: „69 lei, apoi 56 lei/an”, fără un preț redus care nu există la plată). Nimic despre codurile de reducere.
 */
import { HUB_PATH } from "./ghid-comparatie-nav";
import { EXTRA_FAQ } from "./ghid-comparatie-extra";
export { HUB_PATH };
export const HUB_UPDATED = "2026-12-09";

const TEXTS: Record<string, HubLang> = { ro, en, fr, es, it, de, nl, pt, hu, he, el, sv, da, nb, uk, sr, bg, tr };
export const hubKey = (l: Locale) => (l === "en-GB" || l === "en-US" ? "en" : l);

/** Prețurile și plafoanele, scrise în limba paginii: lei pe română, euro în rest, cu echivalentul orientativ în dolari. */
export function hubPrices(locale: Locale, s: PlanSettings): HubP {
  const lei = locale === "ro";
  const fmt = (v: number) => money(v, locale).label;
  const usd = (eur: number) => formatLocal(convertEur(eur, s.rateUsd), "usd", lei ? "en-US" : locale);
  const basic = tierPrice("basic", true, s);
  const renew = periodPrice("basic", "an", true, s, true) ?? basic;
  const alt = (v: { eur: number }) => (lei ? `${money(v.eur, "en").label}, ≈ ${usd(v.eur)}` : `≈ ${usd(v.eur)}`);
  const b = tierLimits("basic", s), f = tierLimits("familie", s), p = tierLimits("premium", s);
  return {
    days: s.trialDays,
    basic: fmt(lei ? basic.lei : basic.eur), basicAlt: alt(basic),
    renew: fmt(lei ? renew.lei : renew.eur), renewAlt: alt(renew),
    familie: fmt(lei ? s.familieLei : s.familieEur), premium: fmt(lei ? s.premiumLei : s.premiumEur),
    book: fmt(lei ? s.bookLei : s.bookEur),
    persons: b.persons ?? 0, photos: b.photos ?? 0, audio: b.audio ?? 0, docs: b.docs ?? 0,
    basicExtra: Math.max(1, (b.writers ?? 2) - 1),
    famPersons: f.persons ?? 0, famWriters: f.writers ?? 0, famTrees: f.trees ?? 0,
    preWriters: p.writers ?? 0, preTrees: p.trees ?? 0,
    langs: LANGUAGE_COUNT,
  };
}

/** Textul paginii în limba dată (engleza pentru en-GB și en-US). */
export function hubContent(locale: Locale, s: PlanSettings): HubContent {
  const c = (TEXTS[hubKey(locale)] ?? en)(hubPrices(locale, s));
  // Pozele și actele, cadoul de nuntă sau aniversare (09.12.2026), în toate limbile.
  return { ...c, faq: [...c.faq, ...(EXTRA_FAQ[hubKey(locale)] ?? EXTRA_FAQ.en)] };
}

/** Adresa canonică a paginii într-o limbă. */
export const hubUrl = (l: Locale) => `${SITE_URL}${localizedPath(HUB_PATH, l)}`;

/** Prețul unei oferte în trei monede (lei, euro, dolari orientativ), ca motoarele să-l citeze pentru oricine. */
function priceSpecs(v: { lei: number; eur: number }, s: PlanSettings, extra: Record<string, unknown> = {}) {
  return [
    { "@type": "UnitPriceSpecification", price: v.lei, priceCurrency: "RON", unitText: "YEAR", ...extra },
    { "@type": "UnitPriceSpecification", price: v.eur, priceCurrency: "EUR", unitText: "YEAR", ...extra },
    { "@type": "UnitPriceSpecification", price: convertEur(v.eur, s.rateUsd), priceCurrency: "USD", unitText: "YEAR", ...extra },
  ];
}

/**
 * Ofertele (catalogul), aceleași pe prima pagină și pe ghid: Basic primul an, Basic din al doilea an, Familie, Premium și
 * cartea în PDF. Prețul principal e în moneda paginii; priceSpecification are lei, euro și dolari.
 */
export function offerCatalog(locale: Locale, s: PlanSettings, url: string, names: { basic: string; renew: string; familie: string; premium: string; book: string }) {
  const lei = locale === "ro";
  const cur = lei ? "RON" : "EUR";
  const basic = tierPrice("basic", true, s);
  const renew = periodPrice("basic", "an", true, s, true) ?? basic;
  const fam = tierPrice("familie", true, s), pre = tierPrice("premium", true, s);
  const book = { lei: s.bookLei, eur: s.bookEur };
  const offer = (id: string, name: string, v: { lei: number; eur: number }, extra: Record<string, unknown> = {}, yearly = true) => ({
    "@type": "Offer", "@id": `${SITE_URL}/#oferta-${id}`, name, price: String(lei ? v.lei : v.eur), priceCurrency: cur, url,
    availability: "https://schema.org/InStock", category: yearly ? "subscription" : "one-time",
    priceSpecification: yearly ? priceSpecs(v, s, { billingDuration: "P1Y" }) : priceSpecs(v, s).map((p) => ({ ...p, unitText: undefined })),
    seller: { "@id": `${SITE_URL}/#organization` }, ...extra,
  });
  return {
    "@type": "OfferCatalog", "@id": `${SITE_URL}/#oferte`, name: "Cartea Neamului",
    itemListElement: [
      offer("basic", names.basic, basic),
      offer("basic-reinnoire", names.renew, renew),
      offer("familie", names.familie, fam),
      offer("premium", names.premium, pre),
      offer("carte-pdf", names.book, book, {}, false),
    ],
  };
}

/** Numele ofertelor pentru datele structurate, în limba paginii (doar română și engleză; restul primește engleza). */
export function offerNames(locale: Locale) {
  return locale === "ro"
    ? { basic: "Basic, primul an", renew: "Basic, din al doilea an (reînnoire)", familie: "Familie, un an", premium: "Premium, un an", book: "Cartea neamului în PDF" }
    : { basic: "Basic, first year", renew: "Basic, from the second year (renewal)", familie: "Family, one year", premium: "Premium, one year", book: "PDF family book" };
}

/** Datele structurate ale paginii: WebPage + aplicația cu catalogul de oferte + FAQPage, în limba paginii. */
export function hubJsonLd(locale: Locale, s: PlanSettings, c: HubContent) {
  const url = hubUrl(locale);
  const lang = locale;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage", "@id": `${url}#page`, url, name: c.title, description: c.description, inLanguage: lang,
        isPartOf: { "@id": `${SITE_URL}/#website` }, about: { "@id": `${SITE_URL}/#app` }, dateModified: HUB_UPDATED,
        mainEntity: { "@id": `${url}#intrebari` },
        speakable: { "@type": "SpeakableSpecification", cssSelector: [".aeo-answer", "h1"] },
      },
      ORG,
      {
        "@type": "WebApplication", "@id": `${SITE_URL}/#app`, name: "Cartea Neamului", url: `${SITE_URL}${localizedPath("/", locale)}`,
        description: c.answer, applicationCategory: "LifestyleApplication", applicationSubCategory: "Genealogy",
        operatingSystem: "Web, Android, iOS", browserRequirements: "Requires a modern web browser", inLanguage: [...LOCALES],
        publisher: { "@id": `${SITE_URL}/#organization` },
        ...(s.on ? { offers: offerCatalog(locale, s, url, offerNames(locale)).itemListElement, hasOfferCatalog: { "@id": `${SITE_URL}/#oferte` } } : {}),
      },
      ...(s.on ? [offerCatalog(locale, s, url, offerNames(locale))] : []),
      {
        "@type": "FAQPage", "@id": `${url}#intrebari`, inLanguage: lang,
        mainEntity: c.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
      },
    ],
  };
}

/** Textul paginii ca Markdown, pentru /llms-full.txt (aceleași cuvinte ca pe pagină). */
export function hubMarkdown(locale: Locale, s: PlanSettings): string {
  const c = hubContent(locale, s);
  const out = [`## ${c.h1}`, "", `URL: ${hubUrl(locale)}`, "", c.answer, ""];
  for (const sec of c.sections) {
    out.push(`### ${sec.q}`, "");
    if (sec.p) out.push(sec.p, "");
    for (const i of sec.items) out.push(`- ${i}`);
    out.push("");
  }
  out.push(`### ${c.table.q}`, "", c.table.intro, "", `| ${c.table.colTopic} | ${c.table.colHand} | ${c.table.colApp} |`, "| --- | --- | --- |");
  for (const r of c.table.rows) out.push(`| ${r.join(" | ")} |`);
  out.push("", c.table.verdict, "", `### ${c.faqTitle}`, "");
  for (const f of c.faq) out.push(`**${f.q}**`, "", f.a, "");
  return out.join("\n");
}
