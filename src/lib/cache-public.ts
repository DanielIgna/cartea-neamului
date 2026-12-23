import { unstable_cache } from "next/cache";
import { db } from "@/db";
import { GROWTH_DEFAULTS, GROWTH_TAG, growthSettingsOrThrow, type GrowthSettings } from "@/lib/crestere";
import { fold } from "@/lib/continut/nume";
import { publicStat, surnameTotals, type PublicStat, type RawStat } from "@/lib/continut/nume-statistici";
import { areaTotals, publicAreaStat, type AreaStat } from "@/lib/continut/localitati-statistici";
import { PUBLISHED_TAG, pageDataOrThrow, publishedMapOrThrow, type PageData } from "@/lib/motor-seo/motor";

/**
 * Ce citesc din bază paginile publice (nume, localități, comune), ținut o zi în cache-ul comun al site-ului (Daniel, 23.12.2026:
 * baza Neon pe plata cu limită de 7 $/lună, să se trezească aproape deloc). Înainte fiecare server ținea totalurile 10 minute
 * în memorie, deci Google, trecând prin mii de pagini, trezea baza la fiecare pornire de server.
 * O eroare nu intră în cache: atunci se folosește ultima valoare bună de pe serverul acesta, altfel nimic (ca înainte).
 */
const DAY = 86_400;

/** Ține ultima valoare bună și o refolosește când baza nu răspunde. */
function lastGood<T, A extends unknown[]>(fn: (...a: A) => Promise<T>, empty: T) {
  const memo = new Map<string, T>();
  return async (...a: A): Promise<T> => {
    const k = JSON.stringify(a);
    try {
      const v = await fn(...a);
      if (memo.size > 5000) memo.clear();
      memo.set(k, v);
      return v;
    } catch { return memo.get(k) ?? empty; }
  };
}

const surnamesRaw = unstable_cache(async () => [...(await surnameTotals(db))], ["pub-surname-totals"], { revalidate: DAY });
const surnames = lastGood(surnamesRaw, [] as [string, RawStat][]);
let surnameIndex: { src: unknown; map: Map<string, RawStat> } | null = null;
export async function publicSurnameStat(name: string): Promise<PublicStat | null> {
  const list = await surnames();
  if (surnameIndex?.src !== list) surnameIndex = { src: list, map: new Map(list) };
  return publicStat(surnameIndex.map.get(fold(name)));
}

type AreaRow = [string, { trees: number; surnames: [string, { name: string; trees: number }][] }];
const areasRaw = unstable_cache(async (): Promise<AreaRow[]> =>
  [...(await areaTotals(db))].map(([k, v]) => [k, { trees: v.trees, surnames: [...v.surnames] }]), ["pub-area-totals"], { revalidate: DAY });
const areas = lastGood(areasRaw, [] as AreaRow[]);
let areaIndex: { src: unknown; map: Map<string, AreaRow[1]> } | null = null;
export async function publicAreaStatCached(area: string): Promise<AreaStat | null> {
  const list = await areas();
  if (areaIndex?.src !== list) areaIndex = { src: list, map: new Map(list) };
  const raw = areaIndex.map.get(area);
  return publicAreaStat(raw ? { trees: raw.trees, surnames: new Map(raw.surnames) } : null);
}

/** Comunele publicate de motorul SEO (adresa → data ultimei schimbări). */
const publishedRaw = unstable_cache(async () => [...(await publishedMapOrThrow(db))].map(([p, d]) => [p, d.toISOString()] as [string, string]),
  ["pub-published-map"], { revalidate: DAY, tags: [PUBLISHED_TAG] });
const published = lastGood(publishedRaw, [] as [string, string][]);
export async function publicPublishedMap(): Promise<Map<string, Date>> {
  return new Map((await published()).map(([p, d]) => [p, new Date(d)]));
}

const pageDataRaw = unstable_cache((path: string) => pageDataOrThrow(db, path), ["pub-page-data"], { revalidate: DAY, tags: [PUBLISHED_TAG] });
export const publicPageData = lastGood(pageDataRaw, null as PageData | null);

const growthRaw = unstable_cache(() => growthSettingsOrThrow(db), ["pub-growth"], { revalidate: DAY, tags: [GROWTH_TAG] });
export const publicGrowthSettings = lastGood(growthRaw, GROWTH_DEFAULTS as GrowthSettings);
