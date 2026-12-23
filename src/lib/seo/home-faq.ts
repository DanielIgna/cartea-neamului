import { orgFull } from "@/lib/seo/organizatie";
import { digitalOfferExtras } from "@/lib/seo/oferta-digitala";
import type { Locale } from "@/i18n/locales";
import type { PlanSettings } from "@/lib/plans";
import { periodPrice, tierPrice } from "@/lib/plans";
import { money } from "@/lib/plati";
import { SITE_URL } from "@/lib/site-url";
import { LANGUAGE_COUNT, LOCALES, limbiRo, localizedPath } from "@/i18n/locales";
import { FACEBOOK_URL, INSTAGRAM_URL, TIKTOK_URL } from "@/lib/contact";
import { hubContent, hubPrices } from "@/lib/seo/ghid-comparatie";
import { EXTRA_FAQ } from "@/lib/seo/ghid-comparatie-extra";

/**
 * Întrebările frecvente de pe prima pagină (Daniel, 18.11.2026, SEO pentru SUA și Canada), în română și engleză: aceleași
 * întrebări se văd pe pagină și intră în datele pentru Google (FAQPage), cum cere Google. Prețurile vin din Admin → Planuri,
 * nu sunt scrise de mână; cât vânzarea e oprită, întrebarea despre preț nu apare. Celelalte limbi nu au încă textul și nu
 * arată secțiunea.
 */
export type Faq = { q: string; a: string };
export type FaqLang = "ro" | "en";
export const faqLang = (l: Locale): FaqLang | null => (l === "ro" ? "ro" : l === "en-GB" || l === "en-US" ? "en" : null);

export const FAQ_TITLE: Record<FaqLang, string> = { ro: "Întrebări frecvente", en: "Frequently asked questions" };

/** Titlul secțiunii de întrebări pe prima pagină, în limba paginii. */
export const faqTitle = (locale: Locale, s: PlanSettings) => { const l = faqLang(locale); return l ? FAQ_TITLE[l] : hubContent(locale, s).faqTitle; };

export function homeFaq(locale: Locale, s: PlanSettings): Faq[] {
  const lang = faqLang(locale);
  // Celelalte limbi (09.12.2026, „full închis”): întrebările ghidului, traduse, cu prețurile din Admin.
  if (!lang) return s.on ? hubContent(locale, s).faq : [];
  const lei = locale === "ro";
  const price = (t: "basic" | "familie" | "premium") => { const p = tierPrice(t, true, s); return money(lei ? p.lei : p.eur, locale).label; };
  const book = money(lei ? s.bookLei : s.bookEur, locale).label;
  const days = String(s.trialDays);
  // Bing / ChatGPT Search / Copilot (Daniel, 09.12.2026): 10 întrebări de citat, cu prețul real (primul an, apoi reînnoirea).
  const h = hubPrices(locale, s);
  const de = (n: number) => `${n}${n % 100 >= 20 || n % 100 === 0 ? " de" : ""}`;
  if (lang === "ro") {
    return [
      { q: "Ce este Cartea Neamului?", a: "Un loc privat în care îți faci online arborele genealogic împreună cu rudele: nume, date, locuri, poze vechi, povești și glasul bunicilor, înregistrat cu telefonul." },
      { q: "Pot lucra la arbore cu rudele din SUA, Canada sau din altă țară?", a: `Da. Le trimiți un link, de pildă pe WhatsApp, și fiecare folosește site-ul în limba lui: română, engleză și încă ${limbiRo(LANGUAGE_COUNT - 2)}. Toți văd același arbore, iar ce scrie fiecare rămâne în limba în care a scris.` },
      ...(s.on ? [{ q: "Cât costă?", a: `Primele ${days} zile sunt gratuite, fără card. Apoi un an costă ${price("basic")} (Basic), ${price("familie")} (Familie) sau ${price("premium")} (Premium).${s.subs ? ` Familie și Premium se pot plăti și lunar sau la 3 luni. Planul se reînnoiește singur și oprești reînnoirea dintr-un clic, din pagina Plată.` : " Plata nu se reînnoiește singură."}` }] : []),
      { q: "Ce este cartea neamului în PDF?", a: `Din arbore se face o carte în PDF, cu oamenii, pozele și poveștile familiei, pe care o trimiți tuturor rudelor. Lângă povești are coduri QR: scanezi pagina cu telefonul și auzi vocea celui care povestește.${s.on ? ` Se cumpără separat, ${book}.` : ""}` },
      { q: "Cine vede arborele meu?", a: "Doar rudele pe care le inviți. Arborele nu e public și nu apare în Google, iar tu hotărăști cine poate adăuga sau schimba oameni." },
      { q: "De ce e mai bun un arbore genealogic digital decât unul desenat de mână?", a: `Un arbore desenat de mână îl face un singur om, se îngălbenește și are loc puțin. Pe Cartea Neamului scrie toată familia, din țară și din diaspora, corectezi dintr-un clic, adaugi poze, acte și voci și nu se pierde nimic.${s.on ? ` Basic costă ${h.basic} pe an în primul an, apoi ${h.renew} pe an, mai puțin decât o ramă bună.` : ""}` },
      ...(s.on ? [{ q: "Ce primești în Basic și ce oferă Familie și Premium?", a: `Basic: un arbore cu până la ${de(h.persons)} persoane, ${de(h.photos)} poze, ${de(h.audio)} înregistrări, ${de(h.docs)} acte, harta familiei, export GEDCOM și rude care văd arborele fără limită. Familie (${h.familie} pe an): ${h.famTrees} arbori, până la ${h.famWriters} oameni care scriu. Premium (${h.premium} pe an): până la ${h.preWriters} care scriu și ${h.preTrees} arbori.` }] : []),
      ...EXTRA_FAQ.ro,
      { q: "Cum păstrez glasul bunicilor?", a: "În Lada cu amintiri înregistrezi cu telefonul povești scurte și le pui la profilul omului. În fiecare duminică apare o întrebare nouă de la care poți porni." },
    ];
  }
  return [
    { q: "What is The Family Book?", a: "A private place where you build your family tree online together with your relatives: names, dates, places, old photos, stories and your grandparents’ voices, recorded on your phone." },
    { q: "Can relatives in Romania and in the US or Canada work on the same tree?", a: `Yes. You send them a link, for example on WhatsApp, and each person uses the site in their own language: English, Romanian and ${LANGUAGE_COUNT - 2} more. Everyone sees the same tree, and what each person writes stays in the language they wrote it in.` },
    ...(s.on ? [{ q: "How much does it cost?", a: `The first ${days} days are free, no credit card required. After that, a year costs ${price("basic")} (Basic), ${price("familie")} (Family) or ${price("premium")} (Premium).${s.subs ? " Family and Premium can also be paid monthly or every 3 months. The plan renews automatically and you can stop the renewal with one click on the Payment page." : " It does not renew automatically."}` }] : []),
    { q: "What is the PDF family book?", a: `Your tree becomes a PDF book with the people, photos and stories of your family, ready to send to every relative. Next to the stories there are QR codes: scan the page with a phone and hear the voice of the person telling the story.${s.on ? ` It is sold separately, for ${book}.` : ""}` },
    { q: "Who can see my family tree?", a: "Only the relatives you invite. Your tree is not public and does not appear in Google, and you decide who can add or change people." },
    { q: "Why is a digital family tree better than a hand-drawn one?", a: `A hand-drawn tree is made by one person, fades and runs out of space. On Cartea Neamului the whole family writes, at home and abroad, you fix mistakes with one click, add photos, records and voices, and nothing gets lost.${s.on ? ` Basic costs ${h.basic} for the first year, then ${h.renew} a year, less than a good frame.` : ""}` },
    ...(s.on ? [{ q: "What does Basic include and what do Family and Premium add?", a: `Basic: one tree with up to ${h.persons} people, ${h.photos} photos, ${h.audio} voice recordings, ${h.docs} records, the family map, GEDCOM export and unlimited relatives who view. Family (${h.familie} a year): ${h.famTrees} trees and up to ${h.famWriters} people who write. Premium (${h.premium} a year): up to ${h.preWriters} writers and ${h.preTrees} trees.` }] : []),
    ...EXTRA_FAQ.en,
    { q: "How do I preserve my grandparents’ voices?", a: "In the Memory Chest you record short stories on your phone and keep them on the person’s profile. Every Sunday a new question gives you a place to start." },
  ];
}

/** Codul monedei pentru Google (Offer.priceCurrency): lei pe română, euro în rest (ca pe pagină). */
const currencyOf = (locale: Locale) => (locale === "ro" ? "RON" : "EUR");

/**
 * Datele pentru Google ale primei pagini, în limba paginii (înainte erau doar în română, și pe /en-us): site-ul, organizația,
 * aplicația cu ofertele ei (planurile pe un an și cartea în PDF, din Admin, doar cât vânzarea e pornită) și întrebările
 * frecvente care se văd pe pagină.
 */
export function homeJsonLd(locale: Locale, s: PlanSettings, description: string, faq: Faq[], names: { app: string; tiers: Record<"basic" | "familie" | "premium", string>; book: string }) {
  const home = `${SITE_URL}${localizedPath("/", locale) === "/" ? "/" : localizedPath("/", locale)}`;
  const lei = locale === "ro";
  const cur = currencyOf(locale);
  const offers = s.on ? [
    ...(["basic", "familie", "premium"] as const).map((t) => {
      const p = tierPrice(t, true, s);
      return { "@type": "Offer", name: names.tiers[t], price: String(lei ? p.lei : p.eur), priceCurrency: cur, url: `${home}#preturi`, availability: "https://schema.org/InStock", ...digitalOfferExtras(cur) };
    }),
    // Basic din al doilea an (reînnoirea, AEO 09.12.2026): prețul real al anului următor, spus ce e.
    ...(() => { const r = periodPrice("basic", "an", true, s, true); const b = tierPrice("basic", true, s); return r && r.lei < b.lei ? [{ "@type": "Offer", name: `${names.tiers.basic} (${lei ? "din al doilea an" : "from the second year"})`, price: String(lei ? r.lei : r.eur), priceCurrency: cur, url: `${home}#preturi`, availability: "https://schema.org/InStock", ...digitalOfferExtras(cur) }] : []; })(),
    { "@type": "Offer", name: names.book, price: String(lei ? s.bookLei : s.bookEur), priceCurrency: cur, url: `${home}#preturi`, availability: "https://schema.org/InStock", ...digitalOfferExtras(cur) },
  ] : undefined;
  return {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "WebSite", "@id": `${SITE_URL}/#website`, name: "Cartea Neamului", alternateName: names.app === "Cartea Neamului" ? undefined : names.app, url: SITE_URL, inLanguage: locale, description, publisher: { "@id": `${SITE_URL}/#organization` },
        // Caseta de căutare din rezultatele Google trimite la /cauta (src/lib/continut/cautare.ts).
        potentialAction: { "@type": "SearchAction", target: { "@type": "EntryPoint", urlTemplate: `${SITE_URL}/cauta?q={search_term_string}` }, "query-input": "required name=search_term_string" } },
      orgFull([FACEBOOK_URL, TIKTOK_URL, INSTAGRAM_URL]),
      {
        "@type": "WebApplication", "@id": `${SITE_URL}/#app`, name: names.app, url: home, description,
        image: `${SITE_URL}/produse/arbore.webp`, applicationCategory: "LifestyleApplication", operatingSystem: "Web, Android, iOS", browserRequirements: "Requires a modern web browser",
        inLanguage: [...LOCALES], publisher: { "@id": `${SITE_URL}/#organization` },
        ...(offers ? { offers } : {}),
      },
      ...(faq.length ? [{
        "@type": "FAQPage", "@id": `${home}#intrebari`, inLanguage: locale,
        mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
      }] : []),
    ],
  };
}
