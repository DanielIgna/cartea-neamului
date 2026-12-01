/**
 * Planurile și accesul, din panoul de admin („Manager control”). Cât timp plățile nu sunt pornite de acolo, nu e oprit nimeni.
 * Cel care ține site-ul alege cine rămâne gratuit pentru totdeauna (familia, prietenii) și până când a plătit fiecare.
 *
 * Ce rămâne mereu gratuit, orice plan ar avea omul: vederea arborelui, descărcarea arborelui (GEDCOM) și a datelor
 * din „Datele mele” (o cere și legea). După zilele gratuite, fără plată, arborii se pot doar vedea, nu se șterge nimic.
 */
import { eq, sql } from "drizzle-orm";
import { revalidateTag } from "next/cache";
import { z } from "zod";
import type { Db } from "@/db";
import { accountPlan, appSetting } from "@/db/schema";
import { isPlan, type Plan } from "./plan-names";
import { isAdminUser } from "./admin";
import { isDemo } from "./demo";
export { PLANS, isPlan, type Plan } from "./plan-names";

const num = (min: number, max: number, what: string) => z.coerce.number({ invalid_type_error: "Scrie un număr." })
  .min(min, min === 0 ? "Prețul nu poate fi negativ." : `Cel puțin ${min} ${what}.`).max(max, "E prea mult.");
const flag = z.preprocess((v) => v === true || v === "on" || v === "true" || v === "1", z.boolean());

/** Planurile anuale (Daniel, 2026-11-13): Basic, Familie (recomandat) și Premium. Prețurile și plafoanele se schimbă din Admin. */
export const TIERS = ["basic", "familie", "premium"] as const;
export type Tier = (typeof TIERS)[number];
export const isTier = (v: unknown): v is Tier => typeof v === "string" && (TIERS as readonly string[]).includes(v);
export const tierRank = (t: Tier) => TIERS.indexOf(t);
/**
 * Cartea PDF la un plan. Din 18 noiembrie 2026 cartea e un produs separat, plătit (Daniel): în Admin se alege doar „separat”
 * sau „inclusă” (= `toti`, cartea arborilor titularului cât are anul). `una` (o carte aleasă pe an) rămâne doar ca să se
 * citească setările vechi; la publicare se trece pe „separat” (`offerNov18Once`).
 */
export const BOOK_MODES = ["separat", "una", "toti"] as const;
export type BookMode = (typeof BOOK_MODES)[number];
/** Ce se numără într-un arbore: persoane, poze, înregistrări cu glasul, acte și documente, cine scrie și câți arbori are titularul. */
export const LIMIT_KEYS = ["persons", "photos", "audio", "docs", "writers", "trees"] as const;
export type LimitKey = (typeof LIMIT_KEYS)[number];
/** Plafoanele: `null` = fără limită. */
export type Limits = Record<LimitKey, number | null>;

const cap = (what: string) => num(0, 1_000_000, what).int("Scrie un număr întreg.");
const bookMode = z.enum(BOOK_MODES).catch("separat");
const tierFields = <P extends string>(p: P) => ({
  [`${p}Persons`]: cap(""), [`${p}Photos`]: cap(""), [`${p}Audio`]: cap(""), [`${p}Docs`]: cap(""),
  [`${p}Writers`]: cap(""), [`${p}Trees`]: cap(""), [`${p}Book`]: bookMode, [`${p}Print`]: num(0, 90, "").int("Scrie un număr întreg."),
}) as Record<`${P}${"Persons" | "Photos" | "Audio" | "Docs" | "Writers" | "Trees" | "Print"}`, ReturnType<typeof cap>> & Record<`${P}Book`, typeof bookMode>;

/**
 * Modelul de plată ales de Daniel pe 2026-11-12: fiecare om (cel care pornește arborele și fiecare rudă invitată) are câteva
 * zile gratuite cu totul deschis; după ele poate doar să vadă, până plătește anul. Din 2026-11-13 anul are trei planuri:
 * Basic (`priceLei` / `priceEur`, ca înainte), Familie și Premium, fiecare cu plafoanele lui. Cartea PDF se plătește separat
 * la Basic. `on` pornește regulile în site; până atunci nu e oprit nimeni. `startedAt` e ziua pornirii: cine avea cont dinainte
 * primește zilele gratuite de atunci, nu de la facerea contului.
 * Plafoanele: 0 = fără limită.
 */
export const PlanSettings = z.object({
  on: flag,
  startedAt: z.string().datetime().nullable().catch(null),
  trialDays: num(1, 90, "zile").int("Scrie un număr întreg."),
  priceLei: num(0, 5000, ""),
  priceEur: num(0, 1000, ""),
  invitePriceLei: num(0, 5000, ""),
  invitePriceEur: num(0, 1000, ""),
  bookLei: num(0, 5000, ""),
  bookEur: num(0, 1000, ""),
  betaDays: num(0, 3650, "zile").int("Scrie un număr întreg."),
  trialPersons: num(5, 100000, "persoane").int("Scrie un număr întreg."),
  trialPhotos: cap(""),
  trialAudio: cap(""),
  trialDocs: cap(""),
  ...tierFields("basic"),
  familieLei: num(0, 5000, ""),
  familieEur: num(0, 1000, ""),
  ...tierFields("familie"),
  premiumLei: num(0, 5000, ""),
  premiumEur: num(0, 1000, ""),
  ...tierFields("premium"),
  // Îmbunătățirile din 2026-11-13: pachetul Basic + cartea PDF, „de la X lei” la cartea tipărită (0 = nu se arată),
  // zilele în plus pentru cine aduce o rudă care își deschide arborele și plătește, aducerea aminte înainte de expirare.
  bundleLei: num(0, 5000, ""),
  bundleEur: num(0, 1000, ""),
  printFromLei: num(0, 100000, ""),
  printFromEur: num(0, 20000, ""),
  referralDays: num(0, 365, "zile").int("Scrie un număr întreg."),
  reminderDays: num(0, 60, "zile").int("Scrie un număr întreg."),
  // „Păstrarea” (Daniel, 2026-11-13): după un an plătit, o sumă mică pe an ca familia să vadă și să asculte tot online, fără
  // adăugări noi; și pachetul „Păstrare + cartea PDF”. Aceeași sumă la orice plan.
  keepLei: num(0, 5000, ""),
  keepEur: num(0, 1000, ""),
  keepBookLei: num(0, 5000, ""),
  keepBookEur: num(0, 1000, ""),
  // Prețurile în moneda locală (Daniel, 2026-11-14): oprit = euro pentru toți cei care nu folosesc româna. Pornit = dolari
  // (SUA), dolari canadieni, lire (Marea Britanie), franci (Elveția, din 01.12.2026), șecheli (Israel), socotiți din euro cu
  // aceste cursuri, rotunjiți în sus.
  localCurrency: flag,
  rateUsd: num(0.1, 100, ""),
  rateCad: num(0.1, 100, ""),
  rateGbp: num(0.1, 100, ""),
  rateChf: num(0.1, 100, ""),
  rateIls: num(0.1, 100, ""),
  // Abonamentele (Daniel, 25.11.2026): planul se reînnoiește singur, lunar, trimestrial sau anual, până omul oprește reînnoirea
  // dintr-un clic. Anul e cel mai ieftin (20% sub lunar, Daniel 25.11.2026). 0 = perioada nu se oferă la acel plan (Basic: doar anual, fiindcă
  // la 6 lei pe lună comisionul cardului ar lua o parte prea mare). `subs` oprit = plata anuală o dată, fără reînnoire, ca înainte.
  subs: flag,
  basicMonthLei: num(0, 5000, ""), basicMonthEur: num(0, 1000, ""), basicQuarterLei: num(0, 5000, ""), basicQuarterEur: num(0, 1000, ""),
  familieMonthLei: num(0, 5000, ""), familieMonthEur: num(0, 1000, ""), familieQuarterLei: num(0, 5000, ""), familieQuarterEur: num(0, 1000, ""),
  premiumMonthLei: num(0, 5000, ""), premiumMonthEur: num(0, 1000, ""), premiumQuarterLei: num(0, 5000, ""), premiumQuarterEur: num(0, 1000, ""),
  // Reînnoirea de fidelitate: din al doilea an (după ce arborele e făcut), anul costă mai puțin. 0 = prețul întreg.
  basicRenewLei: num(0, 5000, ""), basicRenewEur: num(0, 1000, ""),
  familieRenewLei: num(0, 5000, ""), familieRenewEur: num(0, 1000, ""),
  premiumRenewLei: num(0, 5000, ""), premiumRenewEur: num(0, 1000, ""),
});
export type PlanSettings = z.infer<typeof PlanSettings>;
export const DEFAULT_SETTINGS: PlanSettings = {
  on: false, startedAt: null, trialDays: 7, priceLei: 69, priceEur: 14, invitePriceLei: 69, invitePriceEur: 14, bookLei: 39, bookEur: 8,
  // Cei care au testat site-ul înainte de pornirea plăților au primul an gratuit (alegerea lui Daniel, 2026-11-12).
  betaDays: 365,
  // Cât încape familia apropiată (părinți, bunici, soț/soție, copii, frați, nepoți): în zilele gratuite, un arbore al cuiva
  // care n-a plătit nu crește peste atât (alegerea lui Daniel, 2026-11-13), ca să nu se facă tot neamul fără plată.
  trialPersons: 30, trialPhotos: 40, trialAudio: 10, trialDocs: 10,
  basicPersons: 100, basicPhotos: 200, basicAudio: 20, basicDocs: 40, basicWriters: 2, basicTrees: 1, basicBook: "separat", basicPrint: 0,
  familieLei: 149, familieEur: 30,
  familiePersons: 400, familiePhotos: 800, familieAudio: 80, familieDocs: 150, familieWriters: 8, familieTrees: 2, familieBook: "separat", familiePrint: 0,
  premiumLei: 249, premiumEur: 50,
  premiumPersons: 0, premiumPhotos: 3000, premiumAudio: 250, premiumDocs: 500, premiumWriters: 20, premiumTrees: 5, premiumBook: "separat", premiumPrint: 0,
  bundleLei: 99, bundleEur: 20, printFromLei: 0, printFromEur: 0, referralDays: 30, reminderDays: 14,
  keepLei: 25, keepEur: 5, keepBookLei: 59, keepBookEur: 12,
  // Cursurile BCE din 17.11.2026 (USD 1,0989, CAD 1,5704, GBP 0,8331, CHF 0,9233), puțin în sus pentru comisionul de schimb.
  localCurrency: true, rateUsd: 1.1, rateCad: 1.58, rateGbp: 0.86, rateChf: 0.94, rateIls: 4,
  subs: true,
  basicMonthLei: 0, basicMonthEur: 0, basicQuarterLei: 0, basicQuarterEur: 0,
  familieMonthLei: 15.49, familieMonthEur: 3.12, familieQuarterLei: 41.99, familieQuarterEur: 8.49,
  premiumMonthLei: 25.9, premiumMonthEur: 5.19, premiumQuarterLei: 69.99, premiumQuarterEur: 13.99,
  basicRenewLei: 56, basicRenewEur: 12, familieRenewLei: 119, familieRenewEur: 24, premiumRenewLei: 199, premiumRenewEur: 40,
};
const capOf = (n: number) => (n > 0 ? n : null);
const K = { persons: "Persons", photos: "Photos", audio: "Audio", docs: "Docs", writers: "Writers", trees: "Trees" } as const;

/** Plafoanele unui plan plătit. */
export function tierLimits(t: Tier, s: PlanSettings): Limits {
  return Object.fromEntries(LIMIT_KEYS.map((k) => [k, capOf(s[`${t}${K[k]}`])])) as Limits;
}
/** Plafoanele din zilele gratuite (și după ele, când arborele e doar de citit): un arbore, doar titularul scrie. */
export const trialLimits = (s: PlanSettings): Limits =>
  ({ persons: s.trialPersons, photos: capOf(s.trialPhotos), audio: capOf(s.trialAudio), docs: capOf(s.trialDocs), writers: 1, trees: 1 });
/** Cartea PDF și reducerea la tipar pe un plan. */
export const tierBook = (t: Tier, s: PlanSettings): BookMode => s[`${t}Book`];
export const tierPrint = (t: Tier, s: PlanSettings): number => s[`${t}Print`];
const KEY = "planuri";
/** Eticheta cache-ului cu prețurile de pe prima pagină; se golește la fiecare salvare din Admin. */
export const PLANS_TAG = "plan-settings";

/** Setările plăților, cum le-a lăsat cel care ține site-ul (sau cele propuse, dacă nu le-a schimbat). */
export async function planSettings(db: Pick<Db, "select">): Promise<PlanSettings> {
  const [row] = await db.select({ value: appSetting.value }).from(appSetting).where(eq(appSetting.key, KEY));
  const parsed = PlanSettings.safeParse({ ...DEFAULT_SETTINGS, ...(row?.value as object | undefined) });
  return parsed.success ? parsed.data : DEFAULT_SETTINGS;
}

/** Salvează setările; ziua pornirii se ține minte prima dată când se pornesc plățile și se uită când se opresc. */
export async function savePlanSettings(db: Pick<Db, "insert" | "select">, v: PlanSettings, by: string, now = new Date()) {
  const before = await planSettings(db);
  const value: PlanSettings = { ...v, startedAt: v.on ? (before.on && before.startedAt ? before.startedAt : now.toISOString()) : null };
  await db.insert(appSetting).values({ key: KEY, value, updatedBy: by, updatedAt: now })
    .onConflictDoUpdate({ target: appSetting.key, set: { value, updatedBy: by, updatedAt: now } });
  try { revalidateTag(PLANS_TAG); } catch { /* în afara unei cereri Next (teste, scripturi) nu e cache de golit */ }
  return value;
}

/**
 * Pornirea vânzării cerută de Daniel pe 2026-11-13 („pornește-o tu”): o singură dată, la publicare (scripts/deploy-db.ts).
 * Un semn în `app_setting` ține minte că s-a făcut, ca o oprire ulterioară din Admin să rămână oprire.
 */
export async function startSalesOnce(db: Pick<Db, "insert" | "select">, now = new Date()): Promise<"pornit" | "deja"> {
  const MARK = "planuri_pornite_2026_11_13";
  const [seen] = await db.select({ key: appSetting.key }).from(appSetting).where(eq(appSetting.key, MARK));
  if (seen) return "deja";
  const before = await planSettings(db);
  const value: PlanSettings = { ...before, on: true, startedAt: before.on && before.startedAt ? before.startedAt : now.toISOString() };
  await db.insert(appSetting).values({ key: KEY, value, updatedAt: now }).onConflictDoUpdate({ target: appSetting.key, set: { value, updatedAt: now } });
  await db.insert(appSetting).values({ key: MARK, value: { at: now.toISOString() }, updatedAt: now }).onConflictDoNothing();
  return "pornit";
}

/**
 * Prețurile în moneda locală pornite (Daniel, 01.12.2026: „pornește lucrul”, pentru SUA, Canada, Marea Britanie și Elveția):
 * o singură dată, la publicare. Cursul francului vine din valorile de pornire; cursul dolarului canadian, dacă era încă cel
 * vechi (1,55), se aduce la 1,58. O oprire ulterioară din Admin rămâne oprire.
 */
export async function localCurrencyOnce(db: Pick<Db, "insert" | "select">, now = new Date()): Promise<"pornit" | "deja"> {
  const MARK = "moneda_locala_2026_12_01";
  const [seen] = await db.select({ key: appSetting.key }).from(appSetting).where(eq(appSetting.key, MARK));
  if (seen) return "deja";
  const [row] = await db.select({ value: appSetting.value }).from(appSetting).where(eq(appSetting.key, KEY));
  if (row) {
    const before = await planSettings(db);
    const value: PlanSettings = { ...before, localCurrency: true, rateCad: before.rateCad === 1.55 ? 1.58 : before.rateCad };
    await db.insert(appSetting).values({ key: KEY, value, updatedAt: now }).onConflictDoUpdate({ target: appSetting.key, set: { value, updatedAt: now } });
  }
  await db.insert(appSetting).values({ key: MARK, value: { at: now.toISOString() }, updatedAt: now }).onConflictDoNothing();
  try { revalidateTag(PLANS_TAG); } catch { /* în afara unei cereri Next nu e cache de golit */ }
  return "pornit";
}

/**
 * Basic de la 50 la 49 de lei pe an (Daniel, 2026-11-13), la fel și anul unei rude care scrie: o singură dată, la publicare.
 * Schimbă doar ce era încă 50, ca un preț pus altfel din Admin să rămână cum l-a pus; anii deja plătiți nu se ating.
 */
export async function basicPrice49Once(db: Pick<Db, "insert" | "select">, now = new Date()): Promise<"schimbat" | "deja"> {
  const MARK = "pret_basic_49_2026_11_13";
  const [seen] = await db.select({ key: appSetting.key }).from(appSetting).where(eq(appSetting.key, MARK));
  if (seen) return "deja";
  const [row] = await db.select({ value: appSetting.value }).from(appSetting).where(eq(appSetting.key, KEY));
  if (row) {
    const before = await planSettings(db);
    const value: PlanSettings = { ...before, priceLei: before.priceLei === 50 ? 49 : before.priceLei, invitePriceLei: before.invitePriceLei === 50 ? 49 : before.invitePriceLei };
    await db.insert(appSetting).values({ key: KEY, value, updatedAt: now }).onConflictDoUpdate({ target: appSetting.key, set: { value, updatedAt: now } });
  }
  await db.insert(appSetting).values({ key: MARK, value: { at: now.toISOString() }, updatedAt: now }).onConflictDoNothing();
  return "schimbat";
}

/**
 * Schimbarea de ofertă din 18 noiembrie 2026 (Daniel), o singură dată, la publicare: cartea PDF devine produs separat.
 * - prețul cărții 39 lei / 8 € (doar dacă era încă cel vechi, 99 / 20);
 * - cartea „separat” la toate planurile (Daniel o poate pune „inclusă” din Admin, dar nu se pornește singură);
 * - pachetele recalculate după noul preț: Basic + cartea 79 lei / 16 € (în loc de 88 / 18), Păstrare + cartea 59 lei / 12 €
 *   (în loc de 64 / 13), doar dacă erau încă cele vechi;
 * - fără reducere la cartea tipărită și fără „de la X lei” (site-ul nu mai vinde și nu mai promite tipar).
 * Anii și cărțile deja plătite nu se ating.
 */
export async function offerNov18Once(db: Pick<Db, "insert" | "select">, now = new Date()): Promise<"schimbat" | "deja"> {
  const MARK = "oferta_2026_11_18";
  const [seen] = await db.select({ key: appSetting.key }).from(appSetting).where(eq(appSetting.key, MARK));
  if (seen) return "deja";
  const [row] = await db.select({ value: appSetting.value }).from(appSetting).where(eq(appSetting.key, KEY));
  if (row) {
    const b = await planSettings(db);
    const was = (v: number, old: number, next: number) => (v === old ? next : v);
    const value: PlanSettings = {
      ...b,
      bookLei: was(b.bookLei, 99, 39), bookEur: was(b.bookEur, 20, 8),
      basicBook: "separat", familieBook: "separat", premiumBook: "separat",
      basicPrint: 0, familiePrint: 0, premiumPrint: 0, printFromLei: 0, printFromEur: 0,
      bundleLei: was(b.bundleLei, 129, 79), bundleEur: was(b.bundleEur, 25, 16),
      keepBookLei: was(b.keepBookLei, 109, 59), keepBookEur: was(b.keepBookEur, 22, 12),
    };
    await db.insert(appSetting).values({ key: KEY, value, updatedAt: now }).onConflictDoUpdate({ target: appSetting.key, set: { value, updatedAt: now } });
  }
  await db.insert(appSetting).values({ key: MARK, value: { at: now.toISOString() }, updatedAt: now }).onConflictDoNothing();
  try { revalidateTag(PLANS_TAG); } catch { /* în afara unei cereri Next */ }
  return "schimbat";
}

/**
 * Basic 69 lei / 14 € pe an (Daniel, 25.11.2026, la fel ca pe Trendyol): și ruda invitată plătește tot atât, iar pachetul
 * Basic + cartea PDF ajunge la 99 lei / 20 €. Reînnoirea din al doilea an rămâne 39 lei / 8 €; codurile (NEAM90…) se aplică din 69.
 * O singură dată și doar unde valorile erau cele vechi; abonamentele deja pornite își păstrează prețul din Stripe.
 */
export async function basicPrice69Once(db: Pick<Db, "insert" | "select">, now = new Date()): Promise<"schimbat" | "deja"> {
  const MARK = "basic_69_2026_11_25";
  const [seen] = await db.select({ key: appSetting.key }).from(appSetting).where(eq(appSetting.key, MARK));
  if (seen) return "deja";
  const [row] = await db.select({ value: appSetting.value }).from(appSetting).where(eq(appSetting.key, KEY));
  if (row) {
    const b = await planSettings(db);
    const was = (v: number, old: number, next: number) => (v === old ? next : v);
    const value: PlanSettings = {
      ...b,
      priceLei: was(b.priceLei, 49, 69), priceEur: was(b.priceEur, 10, 14),
      invitePriceLei: was(b.invitePriceLei, 49, 69), invitePriceEur: was(b.invitePriceEur, 10, 14),
      bundleLei: was(b.bundleLei, 79, 99), bundleEur: was(b.bundleEur, 16, 20),
    };
    await db.insert(appSetting).values({ key: KEY, value, updatedAt: now }).onConflictDoUpdate({ target: appSetting.key, set: { value, updatedAt: now } });
  }
  await db.insert(appSetting).values({ key: MARK, value: { at: now.toISOString() }, updatedAt: now }).onConflictDoNothing();
  try { revalidateTag(PLANS_TAG); } catch { /* în afara unei cereri Next */ }
  return "schimbat";
}

/**
 * Reducerile de 20% (Daniel, 25.11.2026): „la planul basic as face o reducere de 20% maxim” și „anual -20%, nu până la 27%”.
 * Reînnoirea Basic 39 lei / 8 € devine 56 lei / 12 € (cel mult 20% sub 69 / 14). Anualul rămâne 149 / 249 lei, iar lunarul scade
 * cât anualul să fie cu 20% sub 12 luni plătite lunar: Familie 15,49 lei / 3,12 €, Premium 25,90 lei / 5,19 €; trimestrialul,
 * ≈ 10% sub lunar: 41,99 lei / 8,49 € și 69,99 lei / 13,99 €. O singură dată, doar unde erau valorile vechi.
 */
export async function discount20Once(db: Pick<Db, "insert" | "select">, now = new Date()): Promise<"schimbat" | "deja"> {
  const MARK = "reducere_20_2026_11_25";
  const [seen] = await db.select({ key: appSetting.key }).from(appSetting).where(eq(appSetting.key, MARK));
  if (seen) return "deja";
  const [row] = await db.select({ value: appSetting.value }).from(appSetting).where(eq(appSetting.key, KEY));
  if (row) {
    const b = await planSettings(db);
    const was = (v: number, old: number, next: number) => (v === old ? next : v);
    const value: PlanSettings = {
      ...b,
      basicRenewLei: was(b.basicRenewLei, 39, 56), basicRenewEur: was(b.basicRenewEur, 8, 12),
      familieMonthLei: was(b.familieMonthLei, 16.99, 15.49), familieMonthEur: was(b.familieMonthEur, 3.49, 3.12),
      familieQuarterLei: was(b.familieQuarterLei, 45.99, 41.99), familieQuarterEur: was(b.familieQuarterEur, 9.49, 8.49),
      premiumMonthLei: was(b.premiumMonthLei, 27.99, 25.9), premiumMonthEur: was(b.premiumMonthEur, 5.99, 5.19),
      premiumQuarterLei: was(b.premiumQuarterLei, 75.99, 69.99), premiumQuarterEur: was(b.premiumQuarterEur, 15.99, 13.99),
    };
    await db.insert(appSetting).values({ key: KEY, value, updatedAt: now }).onConflictDoUpdate({ target: appSetting.key, set: { value, updatedAt: now } });
  }
  await db.insert(appSetting).values({ key: MARK, value: { at: now.toISOString() }, updatedAt: now }).onConflictDoNothing();
  try { revalidateTag(PLANS_TAG); } catch { /* în afara unei cereri Next */ }
  return "schimbat";
}

/** Planul ales pentru un cont; „gratuit” fără notă și fără plată șterge alegerea, ca omul să fie din nou ca toți. */
export async function setAccountPlan(db: Pick<Db, "insert" | "delete">, userId: string, plan: Plan, note: string | null, by: string, now = new Date(),
  paidUntil: Date | null = null, tier: Tier | null = null) {
  const clean = note?.trim().slice(0, 200) || null;
  if (plan === "gratuit" && !clean && !paidUntil) {
    await db.delete(accountPlan).where(eq(accountPlan.userId, userId));
    return;
  }
  // Cine are an plătit (sau „Plătit” pus de mână) are și un plan: Basic, dacă nu s-a ales altul.
  const t = tier ?? (plan === "familie" || paidUntil ? "basic" : null);
  await db.insert(accountPlan).values({ userId, plan, note: clean, paidUntil, tier: t, setBy: by, updatedAt: now })
    .onConflictDoUpdate({ target: accountPlan.userId, set: { plan, note: clean, paidUntil, tier: t, setBy: by, updatedAt: now } });
}

export type AccountPlanRow = { plan: Plan; tier: Tier | null; note: string | null; paidUntil: string | null; keepUntil: string | null; updatedAt: string | null };
export async function accountPlans(db: Pick<Db, "select">): Promise<Map<string, AccountPlanRow>> {
  const rows = await db.select().from(accountPlan);
  return new Map(rows.map((r) => [r.userId, {
    plan: isPlan(r.plan) ? r.plan : "gratuit", tier: isTier(r.tier) ? r.tier : null, note: r.note, paidUntil: r.paidUntil?.toISOString() ?? null, keepUntil: r.keepUntil?.toISOString() ?? null, updatedAt: r.updatedAt?.toISOString() ?? null,
  }]));
}

const DAY = 86_400_000;
/**
 * Ce poate face un om acum:
 * - „deschis”: plățile nu sunt pornite, toți pot tot (ca până acum);
 * - „mereu”: gratuit pentru totdeauna (familia, prietenii, contul demo, cel care ține site-ul);
 * - „platit”: are anul plătit pe un plan (Basic, Familie, Premium; fără dată = pus „Plătit” de mână, fără termen);
 * - „beta”: avea cont înainte de pornirea plăților, deci are primul an gratuit (`betaDays` de la pornire);
 * - „proba”: e în zilele gratuite;
 * - „expirat”: zilele gratuite (sau anul plătit) s-au terminat: arborii lui sunt doar de citit până plătește. Dacă a avut
 *   un an (plătit sau primul an din beta), poate lua „Păstrarea” (`keepable`); cât o are (`keptUntil`), familia vede și
 *   ascultă tot online. Fără ea, numele, datele și textele rămân de văzut, iar pozele și glasurile altora doar în mic.
 * Fiecare om are zilele lui: și cel care pornește arborele, și fiecare rudă invitată (alegerea lui Daniel din 2026-11-12).
 */
export type Access =
  | { kind: "deschis" }
  | { kind: "mereu" }
  | { kind: "platit"; until: Date | null; tier: Tier }
  | { kind: "beta"; until: Date }
  | { kind: "proba"; until: Date; daysLeft: number }
  | { kind: "expirat"; since: Date; keptUntil?: Date | null; keepable?: boolean };

/**
 * `freeUntil`: zilele gratuite câștigate prin invitații (src/lib/invitatii.ts) lungesc zilele gratuite sau primul an din beta;
 * anul plătit se lungește direct în `paidUntil`.
 */
export function accessFor(a: { createdAt: Date; plan: Plan | null; paidUntil: Date | null; tier?: Tier | null; exempt?: boolean; keepUntil?: Date | null; freeUntil?: Date | null }, s: PlanSettings, now = new Date()): Access {
  const ended = (since: Date, hadYear: boolean): Access =>
    ({ kind: "expirat", since, keptUntil: a.keepUntil && a.keepUntil > now ? a.keepUntil : null, keepable: hadYear || !!(a.keepUntil) });
  if (!s.on) return { kind: "deschis" };
  if (a.exempt || a.plan === "mereu") return { kind: "mereu" };
  // „familie” în `account_plan.plan` înseamnă „a plătit anul”; planul ales (Basic / Familie / Premium) e în `tier`.
  const tier = a.tier ?? "basic";
  if (a.paidUntil && a.paidUntil > now) return { kind: "platit", until: a.paidUntil, tier };
  if (a.plan === "familie" && !a.paidUntil) return { kind: "platit", until: null, tier };
  const started = s.startedAt ? new Date(s.startedAt) : now;
  if (s.betaDays > 0 && a.createdAt < started) {
    const betaEnd = new Date(Math.max(started.getTime() + s.betaDays * DAY, a.freeUntil?.getTime() ?? 0));
    if (now < betaEnd) return { kind: "beta", until: betaEnd };
    return ended(a.paidUntil && a.paidUntil > betaEnd ? a.paidUntil : betaEnd, true);
  }
  const from = Math.max(a.createdAt.getTime(), started.getTime());
  // Contul refăcut cu un email care și-a folosit deja zilele gratuite („fara-proba”) nu le mai primește o dată.
  const trialEnd = new Date(Math.max(from + (a.plan === "fara-proba" ? 0 : s.trialDays) * DAY, a.freeUntil?.getTime() ?? 0));
  if (now < trialEnd) return { kind: "proba", until: trialEnd, daysLeft: Math.ceil((trialEnd.getTime() - now.getTime()) / DAY) };
  return ended(a.paidUntil && a.paidUntil > trialEnd ? a.paidUntil : trialEnd, !!a.paidUntil);
}

/** Are „Păstrarea” acum? */
export const isKept = (a: Access) => a.kind === "expirat" && !!a.keptUntil;
/** Poate lua (sau prelungi) „Păstrarea”: doar după un an avut (plătit sau beta), cu anul terminat. */
export const mayKeep = (a: Access) => a.kind === "expirat" && !!a.keepable;
/** Până când ține „Păstrarea” dacă se plătește acum: un an de azi sau de la sfârșitul celei în curs. */
export function keepEnd(a: Access, now = new Date()) {
  const from = a.kind === "expirat" && a.keptUntil && a.keptUntil > now ? a.keptUntil : now;
  return new Date(from.getTime() + 365 * DAY);
}

/**
 * Pozele, glasurile și actele dintr-un arbore se deschid întregi? Da, cât titularul ține arborele (anul plătit, beta, gratuit
 * mereu, zilele gratuite, plăți oprite) sau are „Păstrarea”; da și pentru cine își are el însuși anul. Altfel se arată doar în
 * mic (pozele) și nu se ascultă online; fișierele încărcate de om însuși se deschid mereu întregi (sunt datele lui).
 */
export function fullMedia(owner: Access | null, viewer: Access) {
  if (viewer.kind === "deschis" || holdsYear(viewer)) return true;
  if (!owner) return false;
  return owner.kind !== "expirat" || isKept(owner);
}
export const mayWrite = (a: Access) => a.kind !== "expirat";

/**
 * Reguli ca plata să nu se poată ocoli invitându-se unul pe altul (Daniel, 2026-11-13). Lucrul împreună rămâne deschis,
 * dar arborele crește doar cât îi dă planul titularului:
 * - „ține arborele”: proprietarul are anul (plătit, primul an din beta, gratuit mereu sau plățile oprite);
 * - plafoanele unui arbore (persoane, poze, glasuri, acte, cine scrie) vin din planul titularului; în zilele gratuite
 *   (și după ele) sunt cele de probă;
 * - câți arbori are un om vine din planul lui;
 * - rudele se invită să scrie doar într-un arbore pe care îl ține titularul, cât încap în plafonul de scriitori;
 * - la Familie și Premium (și în primul an din beta, care are plafoanele Familie) cei care scriu nu plătesc separat;
 *   la Basic, ruda invitată are zilele ei gratuite și apoi își plătește anul, ca înainte;
 * - o rudă invitată în zilele ei gratuite nu mai scrie într-un arbore al cărui proprietar a rămas doar cu citirea.
 * Peste plafon nu se șterge nimic: se opresc doar adăugările noi.
 */
export const holdsYear = (a: Access) => a.kind === "deschis" || a.kind === "mereu" || a.kind === "platit" || a.kind === "beta";

/** Planul cu care se socotește un om: cel plătit; primul an din beta are plafoanele planului Familie. */
export const tierOf = (a: Access): Tier | null => (a.kind === "platit" ? a.tier : a.kind === "beta" ? "familie" : null);

/** Plafoanele unui om (pentru arborii lui): `null` = fără nicio limită. */
export function limitsFor(a: Access, s: PlanSettings): Limits | null {
  if (a.kind === "deschis" || a.kind === "mereu") return null;
  const t = tierOf(a);
  return t ? tierLimits(t, s) : trialLimits(s);
}

/** Cât mai încape dintr-un lucru într-un arbore, după planul titularului: `null` = fără limită. */
export function room(owner: Access, what: LimitKey, used: number, s: PlanSettings): { cap: number; used: number; left: number } | null {
  const c = limitsFor(owner, s)?.[what] ?? null;
  return c === null ? null : { cap: c, used, left: Math.max(0, c - used) };
}

/** Câte persoane mai încap: `null` = fără limită. Plafonul vine din planul titularului. */
export function personRoom(owner: Access, count: number, s: PlanSettings): number | null {
  return room(owner, "persons", count, s)?.left ?? null;
}

/** Cei care scriu în arborele titularului nu plătesc separat (Familie, Premium, beta, gratuit mereu, plăți oprite)? */
export const coversWriters = (owner: Access) =>
  owner.kind === "deschis" || owner.kind === "mereu" || owner.kind === "beta" || (owner.kind === "platit" && owner.tier !== "basic");

/** Poate scrie în arbore omul ăsta, ținând seama de proprietar? (Pe al lui arbore, cât nu i-a expirat anul, da.) */
export function writesInTree(me: Access, owner: Access | null, isOwner: boolean) {
  if (isOwner) return me.kind !== "expirat";
  if (owner && coversWriters(owner)) return true;
  if (me.kind === "expirat") return false;
  if (me.kind !== "proba" || !owner) return true;
  return owner.kind !== "expirat";
}

/** Se poate invita încă o rudă care să scrie în arbore? Doar dacă titularul ține arborele și mai e loc în plafonul de scriitori. */
export function mayInviteWriters(owner: Access, writers: number, s: PlanSettings) {
  if (!holdsYear(owner)) return false;
  const r = room(owner, "writers", writers, s);
  return r === null || r.left > 0;
}

/** Poate porni încă un arbore? Câți arbori are fiecare plan (în zilele gratuite, unul). */
export function mayStartTree(me: Access, ownedTrees: number, s: PlanSettings) {
  const c = limitsFor(me, s)?.trees ?? null;
  return c === null || ownedTrees < c;
}

/** Prețul anului pe un plan. La Basic, ruda invitată (fără arbore al ei) plătește prețul pentru invitați. */
export function tierPrice(t: Tier, ownsTree: boolean, s: PlanSettings): { lei: number; eur: number } {
  if (t === "familie") return { lei: s.familieLei, eur: s.familieEur };
  if (t === "premium") return { lei: s.premiumLei, eur: s.premiumEur };
  return ownsTree ? { lei: s.priceLei, eur: s.priceEur } : { lei: s.invitePriceLei, eur: s.invitePriceEur };
}
/** Perioada abonamentului: o lună, trei luni sau un an. */
export const PERIODS = ["luna", "trimestru", "an"] as const;
export type Period = (typeof PERIODS)[number];
export const isPeriod = (v: unknown): v is Period => typeof v === "string" && (PERIODS as readonly string[]).includes(v);
/** Câte luni ține fiecare perioadă (cum le numără Stripe: luni din calendar). */
export const PERIOD_MONTHS: Record<Period, number> = { luna: 1, trimestru: 3, an: 12 };
const PERIOD_KEY = { luna: "Month", trimestru: "Quarter" } as const;

/**
 * Prețul unei perioade pe un plan: anul (întreg sau, cu `loyal`, cel de reînnoire din al doilea an) ori luna / trimestrul din
 * Admin. `null` = perioada nu se oferă la planul ăsta (prețul 0 în Admin).
 */
export function periodPrice(t: Tier, p: Period, ownsTree: boolean, s: PlanSettings, loyal = false): { lei: number; eur: number } | null {
  if (p === "an") {
    const full = tierPrice(t, ownsTree, s);
    if (!loyal) return full;
    const rl = s[`${t}RenewLei`], re = s[`${t}RenewEur`];
    return { lei: rl > 0 ? Math.min(rl, full.lei) : full.lei, eur: re > 0 ? Math.min(re, full.eur) : full.eur };
  }
  const k = PERIOD_KEY[p];
  const lei = s[`${t}${k}Lei`], eur = s[`${t}${k}Eur`];
  return lei > 0 && eur > 0 ? { lei, eur } : null;
}
/**
 * Prețul tăiat de lângă preț (Daniel, 25.11.2026), doar unul real, spus ce e (regula Omnibus: nu e un „preț de dinainte”):
 * cine are prețul de reînnoire vede prețul întreg al anului; altfel, la anual și trimestrial, cât ar costa aceeași perioadă plătită lunar.
 * null = nimic de tăiat (plata lunară, Basic fără plată lunară, sau prețul nu e mai mic).
 */
export function comparePrice(t: Tier, p: Period, ownsTree: boolean, s: PlanSettings, loyal: boolean, lei: boolean):
  { kind: "full"; was: number } | { kind: "monthly"; was: number; count: number; month: number } | null {
  const now = periodPrice(t, p, ownsTree, s, loyal);
  if (!now) return null;
  const pay = lei ? now.lei : now.eur;
  if (p === "an" && loyal) {
    const full = tierPrice(t, ownsTree, s);
    const was = lei ? full.lei : full.eur;
    return was > pay ? { kind: "full", was } : null;
  }
  if (p === "luna" || !s.subs) return null;
  const m = periodPrice(t, "luna", ownsTree, s);
  if (!m) return null;
  const month = lei ? m.lei : m.eur, count = PERIOD_MONTHS[p];
  const was = Math.round(month * count * 100) / 100;
  return was > pay ? { kind: "monthly", was, count, month } : null;
}
/** Perioadele oferite la un plan (anul mereu; luna și trimestrul doar cu abonamentele pornite și prețul pus). */
export const periodsFor = (t: Tier, s: PlanSettings): Period[] => PERIODS.filter((p) => p === "an" || (s.subs && periodPrice(t, p, true, s) !== null));
/** Cât economisești pe an cu plata anuală față de cea lunară, în procente întregi (0 dacă nu se oferă lunar). */
export function yearSaving(t: Tier, s: PlanSettings, lei: boolean): number {
  const m = periodPrice(t, "luna", true, s);
  if (!m) return 0;
  const y = tierPrice(t, true, s);
  const perYear = (lei ? m.lei : m.eur) * 12;
  return Math.max(0, Math.round((1 - (lei ? y.lei : y.eur) / perYear) * 100));
}
/** Sfârșitul unei perioade începute la `from`, plus o zi și jumătate de rezervă cât Stripe încasează reînnoirea. */
export function periodEnd(from: Date, p: Period) {
  const d = new Date(from);
  d.setUTCMonth(d.getUTCMonth() + PERIOD_MONTHS[p]);
  return d;
}
export const RENEW_GRACE_MS = 36 * 3_600_000;

/** Prețul anului Basic pentru un om (cel mai mic: cel arătat în bandă). */
export const yearPrice = (ownsTree: boolean, s: PlanSettings) => tierPrice("basic", ownsTree, s);

/** Câți plătesc acum și cât ar aduce anul dacă toți cei în probă sau cu timpul expirat ar plăti (măcar Basic). */
export function revenue(people: { access: Access; ownsTree: boolean }[], s: PlanSettings) {
  let paying = 0, leiNow = 0, wouldPay = 0, leiPossible = 0;
  for (const p of people) {
    if (p.access.kind === "platit") { const { lei } = tierPrice(p.access.tier, p.ownsTree, s); paying++; leiNow += lei; leiPossible += lei; }
    if (p.access.kind === "proba" || p.access.kind === "expirat") { wouldPay++; leiPossible += yearPrice(p.ownsTree, s).lei; }
  }
  return { paying, wouldPay, leiYearNow: leiNow, leiYearPossible: leiPossible };
}

/** Mărimea fiecărui arbore: persoane și fișiere (poze, acte, înregistrări), cu proprietarul lui. Doar citiri. */
export async function treeSizes(db: Db) {
  const r = await db.execute(sql`select t.id, t.name, t.owner_id, t.created_at,
      (select count(*) from person p where p.tree_id = t.id) as persons,
      (select count(*) from document d where d.tree_id = t.id and d.file_key is not null) as files,
      (select count(*) from tree_member m where m.tree_id = t.id) as members
    from tree t order by persons desc`);
  return ((r.rows ?? []) as Record<string, unknown>[]).map((x) => ({
    id: String(x.id), name: String(x.name), ownerId: (x.owner_id as string) ?? null, createdAt: x.created_at ? new Date(x.created_at as string).toISOString() : null,
    persons: Number(x.persons ?? 0), files: Number(x.files ?? 0), members: Number(x.members ?? 0),
  }));
}

/** Oamenii cu ce le trebuie pentru acces: când și-au făcut contul, dacă sunt scutiți și dacă au un arbore al lor. */
export async function accessPeople(db: Db) {
  const r = await db.execute(sql`select u.id, u.email, u.email_verified, u.created_at, u.free_until,
      exists (select 1 from tree t where t.owner_id = u.id) as owns
    from "user" u`);
  return ((r.rows ?? []) as Record<string, unknown>[]).map((x) => {
    const createdAt = new Date(x.created_at as string);
    const email = String(x.email ?? "");
    return { id: String(x.id), createdAt, freeUntil: x.free_until ? new Date(x.free_until as string) : null, ownsTree: !!x.owns, exempt: isDemo(email) || isAdminUser({ email, emailVerified: !!x.email_verified, createdAt }) };
  });
}

export type PlanOverview = Awaited<ReturnType<typeof planOverview>>;

/**
 * Totul despre plăți dintr-o privire: setările, planul și accesul fiecărui om și ce ar aduce. Cât timp plățile sunt oprite,
 * accesul se socotește ca și cum ar fi pornite azi, ca să se vadă dinainte ce s-ar întâmpla.
 */
export async function planOverview(db: Db, now = new Date()) {
  const settings = await planSettings(db);
  const sim: PlanSettings = settings.on ? settings : { ...settings, on: true, startedAt: now.toISOString() };
  const plans = await accountPlans(db);
  const people = await accessPeople(db);
  const access = new Map<string, Access>();
  for (const p of people) {
    const ap = plans.get(p.id);
    access.set(p.id, accessFor({ createdAt: p.createdAt, plan: ap?.plan ?? null, paidUntil: ap?.paidUntil ? new Date(ap.paidUntil) : null, tier: ap?.tier, exempt: p.exempt, freeUntil: p.freeUntil,
      keepUntil: ap?.keepUntil ? new Date(ap.keepUntil) : null }, sim, now));
  }
  const planOf = (uid: string | null): Plan => (uid ? plans.get(uid)?.plan ?? "gratuit" : "gratuit");
  const trees = (await treeSizes(db)).map((t) => ({ ...t, plan: planOf(t.ownerId), access: t.ownerId ? access.get(t.ownerId) ?? null : null }));
  const kinds = [...access.values()].map((a) => a.kind);
  return {
    settings, plans, trees, access,
    revenue: revenue(people.map((p) => ({ access: access.get(p.id)!, ownsTree: p.ownsTree })), sim),
    counts: {
      mereu: kinds.filter((k) => k === "mereu").length,
      platit: kinds.filter((k) => k === "platit").length,
      proba: kinds.filter((k) => k === "proba").length,
      expirat: kinds.filter((k) => k === "expirat").length,
      beta: kinds.filter((k) => k === "beta").length,
      pastrare: [...access.values()].filter(isKept).length,
      basic: [...access.values()].filter((a) => a.kind === "platit" && a.tier === "basic").length,
      familie: [...access.values()].filter((a) => a.kind === "platit" && a.tier === "familie").length,
      premium: [...access.values()].filter((a) => a.kind === "platit" && a.tier === "premium").length,
    },
  };
}
