import type { Locale } from "@/i18n/locales";

/**
 * Pachetul de nuntă – „Darul mirilor pentru invitați” (Daniel, 02.12.2026).
 *
 * Mirii (sau sala, ori fotograful, pentru ei) cumpără fără cont un pachet de 25, 50 sau 100 de coduri. Fiecare cod dă unei familii
 * invitate planul Basic pe 1 an, fără plată și fără card: e un cod de activare obișnuit (activation_code, sursa „nunta”), folosit
 * pe /activare. Codurile se pot activa până la 90 de zile după nuntă; după activare, anul curge de la activare.
 *
 * Ce primesc mirii, pe linkul privat de administrare (/pachet-nunta/m/<token>, trimis și pe email):
 * - cartonașele de masă gata de tipărit (A4, câte 8 pe foaie, cu numele mirilor, mesajul lor, codul și QR-ul), salvabile ca PDF;
 * - butonul WhatsApp la fiecare cod, cu mesajul gata scris, și lista codurilor (CSV);
 * - câte coduri s-au activat.
 *
 * Prețurile (Daniel, 02.12.2026 seara, sume rotunde, fără zecimale): 449 / 749 / 1.089 lei și 90 / 150 / 220 € pentru 25 / 50 / 100
 * de coduri (cam 18 / 15 / 11 lei de familie). Se schimbă din Admin → Pachet de nuntă. PFA, fără TVA.
 *
 * Sălile de evenimente și fotografii: recomandă pachetul cu legătura lor de partener (/r/<cod> din City Partners sau
 * /pachet-nunta?p=<cod>); pachetul e trecut pe ei, cu procentul lor de comision, doar pentru raport. Comisionul se plătește în afara
 * site-ului până la Etapa 4 (nu există plăți către terți aici).
 *
 * (Fișier fără importuri de pe server: îl folosesc și paginile din browser.)
 */
export const BUNDLE_PATH = "/pachet-nunta";
export const BUNDLE_DONE_PATH = `${BUNDLE_PATH}/gata`;
export const BUNDLE_MANAGE_PATH = `${BUNDLE_PATH}/m`;
/** Felul plății în metadata Stripe: webhook-ul îl tratează separat. */
export const BUNDLE_KIND = "pachet-nunta";
/** Sursa codurilor în activation_code (Admin → Coduri de activare le arată și pe ele). */
export const BUNDLE_SOURCE = "nunta";
/** Codurile se pot activa până la atâtea zile după nuntă. */
export const ACTIVATE_DAYS_AFTER = 90;
/** Cheia setărilor (comutator și prețuri) în app_setting. */
export const BUNDLE_SETTING_KEY = "pachet_nunta";

export const BUNDLE_SIZES = [25, 50, 100] as const;
export type BundleSize = (typeof BUNDLE_SIZES)[number];
export const isBundleSize = (v: unknown): v is BundleSize => BUNDLE_SIZES.includes(Number(v) as BundleSize);

export type BundlePrices = Record<`${BundleSize}`, { lei: number; eur: number }>;
export const DEFAULT_PRICES: BundlePrices = { 25: { lei: 449, eur: 90 }, 50: { lei: 749, eur: 150 }, 100: { lei: 1089, eur: 220 } };
export type BundleSettings = { on: boolean; prices: BundlePrices };
export const DEFAULT_SETTINGS: BundleSettings = { on: true, prices: DEFAULT_PRICES };

/** Setările citite din app_setting, cu valorile implicite unde lipsesc sau sunt greșite. */
export function parseSettings(v: unknown): BundleSettings {
  const o = (v ?? {}) as { on?: unknown; prices?: Record<string, { lei?: unknown; eur?: unknown }> };
  const prices = { ...DEFAULT_PRICES };
  for (const s of BUNDLE_SIZES) {
    const p = o.prices?.[String(s)];
    const lei = Number(p?.lei), eur = Number(p?.eur);
    if (lei > 0 && eur > 0) prices[`${s}`] = { lei: Math.round(lei * 100) / 100, eur: Math.round(eur * 100) / 100 };
  }
  return { on: o.on !== false, prices };
}

/** Prețul unui pachet: lei pe română, euro în celelalte limbi; suma în bani/cenți, cum o cere Stripe. */
export function bundlePrice(s: BundleSettings, size: BundleSize, locale: Locale | string) {
  const lei = locale === "ro";
  const v = lei ? s.prices[`${size}`].lei : s.prices[`${size}`].eur;
  const d = Number.isInteger(v) ? 0 : 2;
  const n = new Intl.NumberFormat(lei ? "ro" : locale, { minimumFractionDigits: d, maximumFractionDigits: d }).format(v);
  const per = v / size;
  // Prețul pe familie, rotunjit (Daniel: fără zecimale la bani); pagina îl scrie cu „cam”.
  const perLabel = new Intl.NumberFormat(lei ? "ro" : locale, { maximumFractionDigits: 0 }).format(Math.round(per));
  return { value: v, amount: Math.round(v * 100), currency: lei ? ("ron" as const) : ("eur" as const), label: lei ? `${n} lei` : `${n} €`, perCode: lei ? `${perLabel} lei` : `${perLabel} €` };
}

/* ---------- Data nunții și termenul codurilor ---------- */

export const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
const DAY = 86_400_000;

/** Data nunții e bună: o zi reală, de la 60 de zile în urmă până la 2 ani înainte (de la `now`). */
export function isEventDate(v: unknown, now = new Date()): v is string {
  if (typeof v !== "string" || !DATE_RE.test(v)) return false;
  const [y, m, d] = v.split("-").map(Number);
  const t = Date.UTC(y, m - 1, d);
  const back = new Date(t);
  if (back.getUTCFullYear() !== y || back.getUTCMonth() !== m - 1 || back.getUTCDate() !== d) return false;
  return t >= now.getTime() - 60 * DAY && t <= now.getTime() + 730 * DAY;
}

/** Până când se pot activa codurile: sfârșitul zilei, ora României (23:59 vara, 22:59 iarna) la 90 de zile după nuntă. */
export function codesExpireAt(eventDate: string): Date {
  const [y, m, d] = eventDate.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d + ACTIVATE_DAYS_AFTER, 20, 59, 0));
}

/* ---------- Textul cartonașelor și al mesajului WhatsApp ---------- */

/** Limbile în care se pot scrie cartonașele (pentru rudele din diaspora, și două limbi pe același cartonaș). */
export const CARD_LANGS = ["ro", "en", "it", "es", "de", "fr"] as const;
export type CardLang = (typeof CARD_LANGS)[number];
/** Alegerile de pe formular: o limbă sau româna plus încă una. */
export const CARD_CHOICES = [...CARD_LANGS, "ro-en", "ro-it", "ro-es", "ro-de", "ro-fr"] as const;
export type CardChoice = (typeof CARD_CHOICES)[number];
export const isCardChoice = (v: unknown): v is CardChoice => typeof v === "string" && (CARD_CHOICES as readonly string[]).includes(v);
export const CARD_LANG_NAME: Record<CardLang, string> = { ro: "Română", en: "English", it: "Italiano", es: "Español", de: "Deutsch", fr: "Français" };
export const cardChoiceLabel = (c: CardChoice) => c.split("-").map((l) => CARD_LANG_NAME[l as CardLang]).join(" + ");
export const cardLangs = (c: string): CardLang[] => (isCardChoice(c) ? (c.split("-") as CardLang[]) : ["ro"]);

type CardText = {
  title: string; message: string; gift: string; scan: string; until: string; code: string;
  whatsapp: string; whatsappNoCouple: string;
};

export const CARD_TEXT: Record<CardLang, CardText> = {
  ro: {
    title: "Un dar de la miri",
    message: "Vă mulțumim că ați fost alături de noi!",
    gift: "Vă dăruim un an în Cartea Neamului: arborele familiei voastre, cu pozele și poveștile ei, păstrate pentru copii și nepoți.",
    scan: "Scanați codul QR sau intrați pe carteaneamului.ro/activare",
    until: "Activați până pe {date}. Gratuit 1 an, fără card.",
    code: "Codul",
    whatsapp: "{couple} vă mulțumesc că ați fost alături de ei și vă dăruiesc un an în Cartea Neamului, pentru arborele familiei voastre. Activați codul {cod} aici: {link} (până pe {date}, fără card).",
    whatsappNoCouple: "Mirii vă mulțumesc că ați fost alături de ei și vă dăruiesc un an în Cartea Neamului, pentru arborele familiei voastre. Activați codul {cod} aici: {link} (până pe {date}, fără card).",
  },
  en: {
    title: "A gift from the couple",
    message: "Thank you for being with us!",
    gift: "We are giving you one year of Cartea Neamului: your family tree, with its photos and stories, kept for your children and grandchildren.",
    scan: "Scan the QR code or go to carteaneamului.ro/activare",
    until: "Activate by {date}. Free for 1 year, no card needed.",
    code: "Code",
    whatsapp: "{couple} thank you for being with them and give you one year of Cartea Neamului (The Family Book) for your family tree. Activate code {cod} here: {link} (by {date}, no card needed).",
    whatsappNoCouple: "The couple thank you for being with them and give you one year of Cartea Neamului (The Family Book) for your family tree. Activate code {cod} here: {link} (by {date}, no card needed).",
  },
  it: {
    title: "Un dono degli sposi",
    message: "Grazie per essere stati con noi!",
    gift: "Vi regaliamo un anno di Cartea Neamului: l’albero della vostra famiglia, con foto e storie, custodito per figli e nipoti.",
    scan: "Scansionate il codice QR o andate su carteaneamului.ro/activare",
    until: "Attivate entro il {date}. Gratis per 1 anno, senza carta.",
    code: "Codice",
    whatsapp: "{couple} vi ringraziano per essere stati con loro e vi regalano un anno di Cartea Neamului (Il Libro della Famiglia) per il vostro albero genealogico. Attivate il codice {cod} qui: {link} (entro il {date}, senza carta).",
    whatsappNoCouple: "Gli sposi vi ringraziano per essere stati con loro e vi regalano un anno di Cartea Neamului (Il Libro della Famiglia) per il vostro albero genealogico. Attivate il codice {cod} qui: {link} (entro il {date}, senza carta).",
  },
  es: {
    title: "Un regalo de los novios",
    message: "¡Gracias por estar con nosotros!",
    gift: "Os regalamos un año en Cartea Neamului: el árbol de vuestra familia, con sus fotos e historias, guardado para hijos y nietos.",
    scan: "Escanead el código QR o entrad en carteaneamului.ro/activare",
    until: "Activadlo antes del {date}. Gratis 1 año, sin tarjeta.",
    code: "Código",
    whatsapp: "{couple} os agradecen que hayáis estado con ellos y os regalan un año en Cartea Neamului (El Libro de la Familia) para vuestro árbol familiar. Activad el código {cod} aquí: {link} (antes del {date}, sin tarjeta).",
    whatsappNoCouple: "Los novios os agradecen que hayáis estado con ellos y os regalan un año en Cartea Neamului (El Libro de la Familia) para vuestro árbol familiar. Activad el código {cod} aquí: {link} (antes del {date}, sin tarjeta).",
  },
  de: {
    title: "Ein Geschenk des Brautpaares",
    message: "Danke, dass ihr mit uns gefeiert habt!",
    gift: "Wir schenken euch ein Jahr Cartea Neamului: euren Familienstammbaum mit Fotos und Geschichten, bewahrt für Kinder und Enkel.",
    scan: "QR-Code scannen oder carteaneamului.ro/activare öffnen",
    until: "Aktivieren bis {date}. 1 Jahr kostenlos, ohne Karte.",
    code: "Code",
    whatsapp: "{couple} danken euch, dass ihr mit ihnen gefeiert habt, und schenken euch ein Jahr Cartea Neamului (Das Familienbuch) für euren Stammbaum. Code {cod} hier aktivieren: {link} (bis {date}, ohne Karte).",
    whatsappNoCouple: "Das Brautpaar dankt euch, dass ihr mitgefeiert habt, und schenkt euch ein Jahr Cartea Neamului (Das Familienbuch) für euren Stammbaum. Code {cod} hier aktivieren: {link} (bis {date}, ohne Karte).",
  },
  fr: {
    title: "Un cadeau des mariés",
    message: "Merci d’avoir été à nos côtés !",
    gift: "Nous vous offrons un an de Cartea Neamului : l’arbre de votre famille, avec ses photos et ses histoires, gardé pour vos enfants et petits-enfants.",
    scan: "Scannez le code QR ou allez sur carteaneamului.ro/activare",
    until: "À activer avant le {date}. Gratuit 1 an, sans carte.",
    code: "Code",
    whatsapp: "{couple} vous remercient d’avoir été à leurs côtés et vous offrent un an de Cartea Neamului (Le Livre de la Famille) pour votre arbre généalogique. Activez le code {cod} ici : {link} (avant le {date}, sans carte).",
    whatsappNoCouple: "Les mariés vous remercient d’avoir été à leurs côtés et vous offrent un an de Cartea Neamului (Le Livre de la Famille) pour votre arbre généalogique. Activez le code {cod} ici : {link} (avant le {date}, sans carte).",
  },
};

const LOCALE_OF: Record<CardLang, string> = { ro: "ro", en: "en-GB", it: "it", es: "es", de: "de", fr: "fr" };
export const fillText = (s: string, v: Record<string, string>) => s.replace(/\{(\w+)\}/g, (_, k: string) => v[k] ?? `{${k}}`);
/** Data scrisă în limba cartonașului („18 martie 2027”). */
export const cardDate = (d: Date, lang: CardLang) => new Intl.DateTimeFormat(LOCALE_OF[lang], { dateStyle: "long", timeZone: "Europe/Bucharest" }).format(d);

/** Mesajul WhatsApp pentru un cod, în limba cartonașelor (la două limbi, amândouă, una sub alta). */
export function whatsappText(o: { couple: string; cod: string; link: string; until: Date; cardLang: string }): string {
  return cardLangs(o.cardLang).map((l) => {
    const t = CARD_TEXT[l];
    return fillText(o.couple.trim() ? t.whatsapp : t.whatsappNoCouple, { couple: o.couple.trim(), cod: o.cod, link: o.link, date: cardDate(o.until, l) });
  }).join("\n\n");
}
export const whatsappUrl = (text: string) => `https://wa.me/?text=${encodeURIComponent(text)}`;

/** Curăță un text scurt scris de om (fără rânduri noi și spații în plus). */
export const cleanLine = (v: unknown, max: number) => (typeof v === "string" ? v.replace(/\s+/g, " ").trim().slice(0, max) : "");
export const COUPLE_MAX = 80;
export const MESSAGE_MAX = 160;

/* ---------- Cererea de ofertă personalizată (02.12.2026) ---------- */

/** Cine cere oferta: miri (nuntă mare), sală, fotograf sau organizator. Cererea ajunge în Admin → CRM ca deal „pachet_nunta”. */
export const OFFER_WHO = ["miri", "sala", "fotograf", "altul"] as const;
export type OfferWho = (typeof OFFER_WHO)[number];
export const isOfferWho = (v: unknown): v is OfferWho => typeof v === "string" && (OFFER_WHO as readonly string[]).includes(v);
/** Tipul organizației din CRM pentru fiecare. */
export const OFFER_ORG_TYPE: Record<OfferWho, "alt_partener" | "sala_evenimente" | "fotograf"> = { miri: "alt_partener", sala: "sala_evenimente", fotograf: "fotograf", altul: "alt_partener" };
export type OfferForm = { cine: OfferWho; nume: string; localitate: string | null; email: string; telefon: string | null; familii: number | null; data: string | null; mesaj: string | null };
export type OfferError = "cine" | "nume" | "email" | "familii" | "acord";

export function checkOfferForm(f: Record<string, unknown>): { ok: OfferForm } | { error: OfferError } {
  if (!isOfferWho(f.cine)) return { error: "cine" };
  const nume = cleanLine(f.nume, 200);
  if (nume.length < 2) return { error: "nume" };
  const email = cleanLine(f.email, 254).toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return { error: "email" };
  const raw = cleanLine(f.familii, 10);
  const familii = raw ? Number(raw) : null;
  if (familii !== null && (!Number.isInteger(familii) || familii < 1 || familii > 100_000)) return { error: "familii" };
  if (f.acord !== "on" && f.acord !== true) return { error: "acord" };
  const data = typeof f.data === "string" && DATE_RE.test(f.data) ? f.data : null;
  const opt = (v: unknown, max: number) => cleanLine(v, max) || null;
  const mesaj = typeof f.mesaj === "string" ? f.mesaj.trim().slice(0, 2000) || null : null;
  return { ok: { cine: f.cine, nume, localitate: opt(f.localitate, 120), email, telefon: opt(f.telefon, 40), familii, data, mesaj } };
}
