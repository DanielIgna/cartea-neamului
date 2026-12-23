import { randomBytes, randomUUID } from "node:crypto";
import type { Db } from "@/db";
import { catalogEvent, pageView } from "@/db/schema";
import { deleteObjects, getObjectBytes, listKeys, objectStoreReady, putObject } from "@/lib/storage";

/**
 * Coada vizitelor și a evenimentelor din magazin (Daniel, 23.12.2026: baza Neon are limită de 7 $/lună, cu oprire la depășire).
 * Fiecare pagină văzută scria un rând în bază și o ținea trează 5 minute; acum rândul, gata făcut (fără IP, doar amprenta zilei),
 * stă în Object Storage și intră în bază dintr-odată: noaptea (cron-ul de dimineață) și când un admin deschide panoul.
 * Sarea zilei stă tot acolo, ca amprentele să se potrivească fără bază; cele vechi se șterg la import, ca înainte.
 * Fără bucket (local, în teste) totul merge direct în bază, ca înainte.
 */
const PREFIX = "coada-analiza/";
const SALT = `${PREFIX}sare/`;
type Kind = "vizita" | "catalog" | "conversie";
/** O conversie din browser (clic pe un buton de început sau pe un desen): sursa se află la import, din vizitele zilei. */
export type QueuedConversion = { day: string; visitor: string; kind: "cta" | "imagine"; label: string; page: string; device: string; country: string | null };
type Rows = { vizita: (typeof pageView.$inferInsert)[]; catalog: (typeof catalogEvent.$inferInsert)[]; conversie: QueuedConversion[] };

export const queueReady = objectStoreReady;

let saltCache: { day: string; salt: string } | null = null;
/** Sarea zilei din Object Storage: făcută o dată, la întâmplare; dacă două servere o fac deodată, câștigă ce a rămas scris. */
export async function queuedSaltOf(day: string): Promise<string> {
  if (saltCache?.day === day) return saltCache.salt;
  const key = `${SALT}${day}`;
  const read = async () => new TextDecoder().decode(await getObjectBytes(key)).trim();
  let salt = await read().catch(() => "");
  if (!salt) {
    await putObject(key, new TextEncoder().encode(randomBytes(24).toString("hex")), "text/plain");
    salt = await read();
  }
  saltCache = { day, salt };
  return salt;
}

/** Pune rânduri în coadă (un fișier mic). Întoarce false dacă nu s-a putut: atunci se scriu direct în bază. */
export async function enqueue<K extends Kind>(kind: K, day: string, visitor: string, rows: Rows[K]): Promise<boolean> {
  if (!rows.length) return true;
  try {
    // Ora la care s-a întâmplat (coloana `at`), nu ora importului.
    const at = new Date().toISOString();
    const body = rows.map((r) => ({ at, ...r }));
    await putObject(`${PREFIX}${kind}/${day}/${visitor}/${Date.now()}-${randomUUID().slice(0, 8)}.json`, new TextEncoder().encode(JSON.stringify(body)), "application/json");
    return true;
  } catch (e) {
    console.error("coada-analiza: nu s-a putut pune în coadă", e instanceof Error ? e.name : "Error");
    return false;
  }
}

/** Vizitele de azi ale unui vizitator care așteaptă încă în coadă (pentru sursa unui cont nou sau a unei plăți). */
export async function queuedVisitsOf(day: string, visitor: string): Promise<{ at: string; path: string; source: string; medium: string | null; campaign: string | null; referrer: string | null; device: string; country: string | null }[]> {
  if (!queueReady()) return [];
  const keys = await listKeys(`${PREFIX}vizita/${day}/${visitor}/`, 300).catch(() => []);
  const parts = await Promise.all(keys.map(async (k) => { try { return JSON.parse(new TextDecoder().decode(await getObjectBytes(k))); } catch { return []; } }));
  return parts.flat();
}

let lastImport = 0;
/**
 * Mută coada în bază: citește fișierele, scrie rândurile în loturi, apoi șterge fișierele. Cel mult `max` fișiere pe rulare.
 * `minGapMs`: nu mai des de atât pe același server (la deschiderea panoului de admin).
 */
export async function importQueue(db: Db, o: { max?: number; minGapMs?: number; today?: string; onConversions?: (rows: QueuedConversion[]) => Promise<void> } = {}) {
  if (!queueReady()) return { files: 0, rows: 0 };
  if (o.minGapMs && Date.now() - lastImport < o.minGapMs) return { files: 0, rows: 0 };
  lastImport = Date.now();
  let files = 0, rows = 0;
  // Vizitele întâi: conversiile își caută sursa în ele.
  for (const kind of ["vizita", "catalog", "conversie"] as const) {
    const keys = await listKeys(`${PREFIX}${kind}/`, o.max ?? 5000);
    for (let i = 0; i < keys.length; i += 50) {
      const part = keys.slice(i, i + 50);
      const read = await Promise.all(part.map(async (k) => {
        try { return { k, rows: JSON.parse(new TextDecoder().decode(await getObjectBytes(k))) as unknown[] }; } catch { return { k, rows: null }; }
      }));
      const ok = read.filter((r) => Array.isArray(r.rows));
      const all = ok.flatMap((r) => r.rows as Record<string, unknown>[]).map((r) => ({ ...r, at: typeof r.at === "string" ? new Date(r.at) : undefined }));
      if (all.length) {
        if (kind === "conversie") await o.onConversions?.(all as unknown as QueuedConversion[]);
        else for (let j = 0; j < all.length; j += 500) {
          const chunk = all.slice(j, j + 500);
          if (kind === "vizita") await db.insert(pageView).values(chunk as Rows["vizita"]);
          else await db.insert(catalogEvent).values(chunk as Rows["catalog"]);
        }
      }
      // Și fișierele stricate (nu se pot citi) pleacă, ca să nu blocheze coada.
      await deleteObjects(read.map((r) => r.k));
      files += part.length;
      rows += all.length;
    }
  }
  // Sărurile zilelor trecute se șterg: amprentele de ieri nu se mai pot reface.
  const today = o.today ?? new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Bucharest" }).format(new Date());
  const old = (await listKeys(SALT, 100).catch(() => [])).filter((k) => k.slice(SALT.length) < today);
  if (old.length) await deleteObjects(old);
  return { files, rows };
}
