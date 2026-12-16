import { LOCALES, NEW_LOCALES, type Locale } from "@/i18n/locales";
import { PUBLIC_PAGES } from "@/lib/public-pages";
import { sectionOf } from "@/lib/public-sections";
import { isCategoryProductPath, isModelPath } from "@/lib/invitatii-nunta";

/**
 * Paginile publice, pentru vizitatorii fără cont, se servesc gata făcute din cache: câte o variantă pentru fiecare limbă,
 * temă și dacă anunțul despre cookie-uri a fost deja închis. Varianta e un singur segment, ex. „ro.auto.0”, în adresa
 * internă /pub/<varianta>/<pagina>, la care middleware.ts trimite cererea (adresa din browser rămâne cea obișnuită).
 * (Fișier fără importuri de pe server, ca să meargă și în middleware.)
 */
export type PublicVariant = { locale: Locale; theme: "auto" | "light" | "dark"; cookieSeen: boolean };

export const PUBLIC_PREFIX = "/pub";
const THEMES = ["auto", "light", "dark"] as const;

export function variantKey(v: PublicVariant): string {
  return `${v.locale}.${v.theme}.${v.cookieSeen ? 1 : 0}`;
}

export function parseVariant(key: string): PublicVariant | null {
  const [locale, theme, seen, ...rest] = decodeURIComponent(key).split(".");
  if (rest.length || !(LOCALES as readonly string[]).includes(locale) || !(THEMES as readonly string[]).includes(theme) || (seen !== "0" && seen !== "1")) return null;
  return { locale: locale as Locale, theme: theme as PublicVariant["theme"], cookieSeen: seen === "1" };
}

/** Toate variantele (fiecare limbă × 3 teme × anunț închis sau nu), reîmprospătate o dată pe zi (salvările din Admin le refac pe loc). */
export const ALL_VARIANTS = LOCALES.flatMap((locale) => THEMES.flatMap((theme) => [false, true].map((cookieSeen) => variantKey({ locale, theme, cookieSeen }))));

/**
 * Variantele făcute dinainte, la publicare: toate pentru limbile vechi; pentru limbile adăugate pe 19.11.2026 doar tema
 * automată (cea pe care o primesc Google și vizitatorii noi), ca publicarea să nu dureze de două ori mai mult. Restul se fac
 * la prima cerere și apoi stau în cache, la fel de repede.
 */
export const PREBUILT_VARIANTS = ALL_VARIANTS.filter((key) => {
  const [locale, theme] = key.split(".");
  return theme === "auto" || !(NEW_LOCALES as readonly string[]).includes(locale);
});

/** Paginile care au variantă gata făcută: toate cele din PUBLIC_PAGES. */
export const PUBLIC_PATHS = new Set(PUBLIC_PAGES.map((p) => p.path));

/** Paginile servite gata făcute: cele din PUBLIC_PAGES și cele din secțiunile publice (ghiduri, glosar…). */
// Paginile modelelor de invitații de nuntă (/invitatii-nunta/<slug>) vin din baza de date; pagina dă 404 pentru un slug nepublicat.
export const isPublicPath = (pathname: string) => PUBLIC_PATHS.has(pathname) || sectionOf(pathname) !== null || isModelPath(pathname) || isCategoryProductPath(pathname);

/** Varianta făcută la publicare pentru paginile din secțiuni (cea pe care o primesc Google și vizitatorii noi în română). */
export const BUILD_VARIANT = variantKey({ locale: "ro", theme: "auto", cookieSeen: false });
