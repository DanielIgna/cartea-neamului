/**
 * Tipurile paginii „Ghid și comparație” (/arbore-genealogic-online), fără importuri de pe server, ca textele din fiecare limbă
 * să le poată folosi fără cicluri. Prețurile și plafoanele vin gata scrise (din Admin → Planuri), niciodată de mână în text.
 */
export type HubP = {
  /** Zilele gratuite. */
  days: number;
  /** Prețul primului an Basic, în moneda paginii („69 lei” / „14 €”). */
  basic: string;
  /** Echivalentul orientativ al primului an Basic pentru diaspora („14 €, aprox. 16 $” / „aprox. 16 $”). */
  basicAlt: string;
  /** Anul Basic din al doilea an (reînnoirea de fidelitate). */
  renew: string;
  renewAlt: string;
  familie: string;
  premium: string;
  /** Cartea neamului în PDF, plată separată. */
  book: string;
  persons: number; photos: number; audio: number; docs: number;
  /** Câte rude mai pot scrie la Basic, pe lângă titular. */
  basicExtra: number;
  famPersons: number; famWriters: number; famTrees: number;
  preWriters: number; preTrees: number;
  /** În câte limbi e site-ul. */
  langs: number;
};

export type HubSection = { q: string; p?: string; items: string[] };
export type HubContent = {
  /** Numele scurt, pentru firul de navigare și subsol. */
  nav: string;
  title: string;
  description: string;
  h1: string;
  lead: string;
  /** Rezumatul scurt de sus, de citat direct (2–3 fraze). */
  answer: string;
  sections: HubSection[];
  table: { q: string; intro: string; colTopic: string; colHand: string; colApp: string; rows: [string, string, string][]; verdict: string };
  faqTitle: string;
  faq: { q: string; a: string }[];
  cta: string;
  ctaNote: string;
  updatedLabel: string;
  tocLabel: string;
};
export type HubLang = (p: HubP) => HubContent;
