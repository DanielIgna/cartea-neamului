/**
 * Asistentul, pasul 2 „Numele și locul”: doar din conținutul scris de mână și verificat de pe site (content/nume/nume.json,
 * content/localitati/judete.json, regiuni.ts). Un nume care nu e în listă primește răspunsul cinstit „nu avem încă o explicație
 * verificată” și intră în lista numelor cerute din Admin, ca să-l scriem noi.
 */
import { eq } from "drizzle-orm";
import type { Db } from "@/db";
import { appSetting } from "@/db/schema";
import { loadNames, nameText, type Surname } from "@/lib/continut/nume";
import { countyPath, loadCounties, type County } from "@/lib/continut/localitati";
import { REGIONS, REGION_SOURCES, civilByRegion } from "@/lib/continut/regiuni";
import { COUNTIES } from "@/lib/place-key";
import { fold, sufixCunoscut, type Sufix } from "./asistent";

export type ExplicatieNume =
  | { kind: "gasit"; name: string; entry: Surname; text: ReturnType<typeof nameText> }
  | { kind: "sufix"; name: string; sufix: Sufix }
  | { kind: "necunoscut"; name: string };

/** Numele din listă după nume sau după una din variante, fără diacritice și fără litere mari. */
export function cautaNume(nume: string): Surname | null {
  const k = fold(nume);
  if (!k) return null;
  const all = loadNames();
  return all.find((n) => fold(n.name) === k) ?? all.find((n) => n.variants.some((v) => fold(v) === k)) ?? null;
}

export function explicaNume(nume: string): ExplicatieNume {
  const entry = cautaNume(nume);
  if (entry) return { kind: "gasit", name: nume, entry, text: nameText(entry) };
  const sufix = sufixCunoscut(nume);
  return sufix ? { kind: "sufix", name: nume, sufix } : { kind: "necunoscut", name: nume };
}

export type ContextLoc = {
  county: County; path: string;
  regions: { key: string; name: string }[];
  civil: string[]; tips: string[]; guides: string[];
};

/** Județul (după codul lui, „CJ”) cu regiunea istorică, ce acte existau acolo și ghidurile potrivite. */
export function contextLoc(code: string | null | undefined): ContextLoc | null {
  const name = code ? COUNTIES[code] : null;
  if (!name) return null;
  const county = loadCounties().find((c) => fold(c.name) === fold(name));
  if (!county) return null;
  const groups = [...new Set(county.regions.map((r) => REGIONS[r].group))];
  const sources = groups.map((g) => REGION_SOURCES[g]);
  return {
    county, path: countyPath(county),
    regions: county.regions.map((r) => ({ key: r, name: REGIONS[r].name })),
    civil: civilByRegion(county.regions),
    tips: [...new Set(sources.flatMap((s) => s.tips))].slice(0, 3),
    guides: [...new Set(sources.flatMap((s) => s.guides))].slice(0, 3),
  };
}

/** Numele cerute în asistent și negăsite în listă (Admin → Asistent): nume → de câte ori și când ultima dată. */
export const NUME_CERUTE = "asistent_nume_cerute";
export type NumeCerute = Record<string, { name: string; count: number; last: string }>;

export async function numeCerute(db: Pick<Db, "select">): Promise<NumeCerute> {
  const [row] = await db.select({ value: appSetting.value }).from(appSetting).where(eq(appSetting.key, NUME_CERUTE));
  return (row?.value as NumeCerute | undefined) ?? {};
}

/** Ține minte numele negăsite (cel mult 500, cele mai vechi și mai rare ies primele). Nu ține minte cine le-a cerut. */
export async function noteazaNumeCerute(db: Pick<Db, "select" | "insert">, names: string[], now = new Date()) {
  if (!names.length) return;
  const all = await numeCerute(db);
  for (const n of names) {
    const k = fold(n);
    if (!k) continue;
    all[k] = { name: all[k]?.name ?? n.trim(), count: (all[k]?.count ?? 0) + 1, last: now.toISOString() };
  }
  const kept = Object.fromEntries(Object.entries(all).sort((a, b) => b[1].count - a[1].count || b[1].last.localeCompare(a[1].last)).slice(0, 500));
  await db.insert(appSetting).values({ key: NUME_CERUTE, value: kept, updatedAt: now })
    .onConflictDoUpdate({ target: appSetting.key, set: { value: kept, updatedAt: now } });
}
