import { LOCALES, NEW_LOCALES, type Locale } from "@/i18n/locales";
import { SHOP_PATH } from "@/lib/invitatii-nunta";

/**
 * Paginile publice pe care le vrem în Google: din ele se fac sitemap.xml, robots.txt și lista din Admin → SEO.
 * (Fără importuri de pe server, ca să poată fi folosit oriunde.)
 */
/** `roOnly`: conținutul e doar în română; adresele pe limbi (/it/…) trimit canonic la cea românească și nu intră în sitemap. */
export const PUBLIC_PAGES: { path: string; label: string; priority: number; changeFrequency: "weekly" | "monthly" | "yearly"; roOnly?: boolean }[] = [
  { path: "/", label: "Prima pagină", priority: 1, changeFrequency: "weekly" },
  { path: "/istoria-umanitatii", label: "Istoria umanității", priority: 0.7, changeFrequency: "monthly", roOnly: true },
  { path: "/istoria-neamului", label: "Istoria Neamului, de la primii creștini până azi", priority: 0.8, changeFrequency: "monthly", roOnly: true },
  { path: "/istoria-umanitatii/crize", label: "Crizele care au schimbat lumea", priority: 0.6, changeFrequency: "monthly", roOnly: true },
  { path: "/istoria-umanitatii/primul-razboi-mondial", label: "Primul Război Mondial (1914–1918)", priority: 0.6, changeFrequency: "monthly", roOnly: true },
  { path: "/istoria-umanitatii/gripa-spaniola", label: "Gripa spaniolă (1918–1920)", priority: 0.6, changeFrequency: "monthly", roOnly: true },
  { path: "/istoria-umanitatii/anii-interbelici", label: "Între războaie (1919–1939)", priority: 0.6, changeFrequency: "monthly", roOnly: true },
  { path: "/istoria-umanitatii/al-doilea-razboi-mondial", label: "Al Doilea Război Mondial (1939–1945)", priority: 0.6, changeFrequency: "monthly", roOnly: true },
  { path: "/istoria-umanitatii/tiparul-istoriei", label: "Tiparul istoriei: ce a fost va mai fi", priority: 0.6, changeFrequency: "monthly", roOnly: true },
  { path: "/genealogii-vechi", label: "Genealogii vechi", priority: 0.6, changeFrequency: "monthly", roOnly: true },
  { path: "/libertatea-de-a-crede", label: "Libertatea de a crede", priority: 0.6, changeFrequency: "monthly" },
  { path: "/cadou-de-sarbatori", label: "Cadou de sărbători", priority: 0.7, changeFrequency: "monthly" },
  // Invitații de nuntă (Daniel, 27.11.2026): lista, în toate limbile. Paginile modelelor vin din baza de date (publicate din Admin)
  // și intră în sitemap de acolo (src/lib/invitatii-nunta-sitemap.ts).
  { path: SHOP_PATH, label: "Invitații de nuntă", priority: 0.7, changeFrequency: "weekly" },
  // Categoriile noi ale magazinului (Daniel, 28.11.2026): listele, în toate limbile; produsele vin din baza de date, ca invitațiile.
  { path: "/accesorii-nunta", label: "Accesorii nuntă", priority: 0.6, changeFrequency: "weekly" },
  { path: "/jurnale", label: "Jurnale de familie", priority: 0.6, changeFrequency: "weekly" },
  { path: "/arbori-printabili", label: "Arbori genealogici de completat", priority: 0.6, changeFrequency: "weekly" },
  { path: "/pentru-copii", label: "Abecedar și fișe pentru copii", priority: 0.5, changeFrequency: "weekly" },
  // Magazinul (Daniel, 27.11.2026): toate produsele și serviciile, cu linkul „Magazin” din antet.
  { path: "/produse", label: "Produse și servicii", priority: 0.7, changeFrequency: "weekly" },
  // „Design by Cartea Neamului” (Daniel, 28.11.2026): pentru cine caută numele după un produs „designed by Cartea Neamului”.
  // Doar în română și engleză (vezi NOT_YET_TRANSLATED mai jos).
  { path: "/design-by-cartea-neamului", label: "Design by Cartea Neamului", priority: 0.6, changeFrequency: "monthly" },
  // Studiourile partenere (Daniel, 02.12.2026): rețeaua din țară + design tematic, și primul studio, Sector 5 (Sânnicolau Mare).
  { path: "/studiouri-partenere", label: "Studiouri partenere și design tematic", priority: 0.6, changeFrequency: "monthly", roOnly: true },
  { path: "/studiouri-partenere/sector-5-sannicolau-mare", label: "Sector 5 Sânnicolau Mare (studio partener)", priority: 0.6, changeFrequency: "monthly", roOnly: true },
  { path: "/studiouri-partenere/studio-foto-tematic-timisoara-arad", label: "Studio foto tematic Timișoara–Arad", priority: 0.5, changeFrequency: "monthly", roOnly: true },
  { path: "/studiouri-partenere/design-tematic-spatii-copii", label: "Design tematic pentru spații", priority: 0.5, changeFrequency: "monthly", roOnly: true },
  { path: "/studiouri-partenere/sector-5-si-cartea-neamului", label: "Sector 5 și Cartea Neamului", priority: 0.5, changeFrequency: "monthly", roOnly: true },
  { path: "/studiouri-partenere/pensiuni-colt-foto-de-familie", label: "Pensiuni și locuri de vacanță", priority: 0.5, changeFrequency: "monthly", roOnly: true },
  { path: "/studiouri-partenere/sali-de-evenimente-colt-foto-de-familie", label: "Săli de evenimente", priority: 0.5, changeFrequency: "monthly", roOnly: true },
  { path: "/studiouri-partenere/fotografi-nunti-botezuri-familie", label: "Fotografi și videografi", priority: 0.5, changeFrequency: "monthly", roOnly: true },
  { path: "/studiouri-partenere/sannicolau-mare-cu-copiii", label: "Sânnicolau Mare cu copiii", priority: 0.5, changeFrequency: "monthly", roOnly: true },
  { path: "/studiouri-partenere/poze-de-absolvire-si-poza-clasei", label: "Poze de absolvire și poza clasei", priority: 0.5, changeFrequency: "monthly", roOnly: true },
  // Pachetul de nuntă, darul mirilor pentru invitați (Daniel, 02.12.2026): în română și engleză (vezi NOT_YET_TRANSLATED).
  { path: "/pachet-nunta", label: "Mărturii de nuntă: cadou pentru nuntași", priority: 0.7, changeFrequency: "monthly" },
  // „Ghid și comparație” (Daniel, 09.12.2026, AEO): arbore online vs. desenat de mână, pași, pachete și prețuri, în toate limbile.
  { path: "/arbore-genealogic-online", label: "Arbore genealogic online sau de mână: ghid", priority: 0.8, changeFrequency: "monthly" },
  // Etapa 3 AEO (Daniel, 09.12.2026): comparația cinstită a site-urilor de genealogie și „Despre”, în ro, en, it, es, de, fr.
  { path: "/cel-mai-bun-site-arbore-genealogic", label: "Cel mai bun site de arbore genealogic", priority: 0.8, changeFrequency: "monthly" },
  { path: "/despre", label: "Despre Cartea Neamului", priority: 0.6, changeFrequency: "monthly" },
  { path: "/resurse-genealogie", label: "Resurse gratuite pentru genealogie", priority: 0.6, changeFrequency: "monthly" },
  { path: "/surse-publice", label: "Unde îți cauți strămoșii gratuit (surse publice)", priority: 0.7, changeFrequency: "monthly", roOnly: true },
  { path: "/contact", label: "Contact", priority: 0.4, changeFrequency: "yearly" },
  { path: "/parteneri", label: "Parteneri", priority: 0.3, changeFrequency: "yearly" },
  { path: "/confidentialitate", label: "Confidențialitate", priority: 0.3, changeFrequency: "yearly" },
  { path: "/termeni", label: "Termeni", priority: 0.3, changeFrequency: "yearly" },
];

/** Părțile private: arborii, invitațiile, mesajele, datele cuiva, intrarea în cont, plata și panoul de admin nu au ce căuta în Google. */
export const PRIVATE_PREFIXES = ["/admin", "/api/", "/invitatie/", "/arbore/", "/arbore-nou", "/primii-pasi", "/scoala-cod/", "/cod/", "/studio/", "/scoala/fisa/", "/datele-mele", "/mesaje", "/a/", "/intrare", "/intrare/eroare", "/plata", "/parteneri/dezabonare", "/dezabonare", "/cadou/", "/activeaza", "/magazin/", "/card/", "/card-imagine/", "/r/", "/widget/", "/invitatii-nunta/gata", "/api/invitatii-nunta/", "/accesorii-nunta/gata", "/jurnale/gata", "/arbori-printabili/gata", "/pentru-copii/gata", "/api/magazin/", "/pachet-nunta/gata", "/pachet-nunta/m/", "/api/pachet-nunta/"];

/** Paginile din PUBLIC_PAGES care au text în limbile site-ului (toate sau, pentru limbile noi, cele din pageLocales). */
export const TRANSLATED_PAGES = PUBLIC_PAGES.filter((p) => !p.roOnly);

/**
 * Paginile încă netraduse în limbile adăugate pe 19.11.2026 (până atunci textul lor ar ieși în engleză): în acele limbi nu
 * au adresă proprie, nu intră în sitemap, iar /pt/termeni trimite la /termeni. Se scoate pagina de aici când e tradusă.
 */
const NOT_YET_TRANSLATED: Record<string, readonly Locale[]> = {
  // Scrisă doar în română și engleză (Daniel, 28.11.2026).
  "/design-by-cartea-neamului": LOCALES.filter((l) => l !== "ro" && l !== "en-GB" && l !== "en-US"),
  // Scris în română, engleză, italiană, spaniolă, germană și franceză (02.12.2026); cartonașele au limba lor, aleasă de miri.
  "/pachet-nunta": LOCALES.filter((l) => !["ro", "en-GB", "en-US", "it", "es", "de", "fr"].includes(l)),
  // Etapa 3 AEO: scrise în română, engleză, italiană, spaniolă, germană și franceză (09.12.2026).
  "/cel-mai-bun-site-arbore-genealogic": LOCALES.filter((l) => !["ro", "en-GB", "en-US", "it", "es", "de", "fr"].includes(l)),
  "/despre": LOCALES.filter((l) => !["ro", "en-GB", "en-US", "it", "es", "de", "fr"].includes(l)),
};

/** Limbile în care o pagină publică are text adevărat (româna mereu). */
export function pageLocales(path: string): readonly Locale[] {
  const page = PUBLIC_PAGES.find((p) => p.path === path);
  if (!page || page.roOnly) return ["ro"];
  const missing = NOT_YET_TRANSLATED[path] ?? [];
  return LOCALES.filter((l) => !missing.includes(l));
}
