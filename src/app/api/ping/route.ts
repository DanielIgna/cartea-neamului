import { sql } from "drizzle-orm";
import { unstable_cache } from "next/cache";
import { db } from "@/db";

export const dynamic = "force-dynamic";

const startedAt = Date.now();
let served = 0;
/** 12 ore: cât ține minte rezultatul ultimei verificări a bazei de date (și cât îl ține CDN-ul Vercel). */
const CHECK_SECONDS = 43_200;

/**
 * Verificarea adevărată a bazei (un `select 1`), făcută cel mult o dată la 12 ore (Daniel, 16.12.2026: compute-ul Neon stătea
 * treaz din cauza monitorului care întreba la câteva minute). Și o eroare rămâne ținută minte, ca o bază căzută să nu fie trezită
 * la fiecare întrebare a monitorului.
 */
const dbCheck = unstable_cache(async () => {
  const t0 = Date.now();
  try {
    await db.execute(sql`select 1`);
    return { db: true, dbMs: Date.now() - t0, checkedAt: new Date().toISOString() };
  } catch {
    return { db: false, dbMs: Date.now() - t0, checkedAt: new Date().toISOString() };
  }
}, ["ping-db-check"], { revalidate: CHECK_SECONDS });

/**
 * Semn de viață pentru un monitor extern (de ex. UptimeRobot): răspunde 200 dacă site-ul merge, fără să trezească baza de date.
 * Starea bazei e cea de la ultima verificare (cel mult o dată la 12 ore). `warm: false` = serverul tocmai a pornit.
 * Nu arată nimic despre oameni sau chei.
 */
export async function GET() {
  served++;
  const check = await dbCheck().catch(() => null);
  return Response.json(
    { ok: true, ...(check ?? {}), warm: served > 1, upSeconds: Math.round((Date.now() - startedAt) / 1000), region: process.env.VERCEL_REGION ?? null },
    { headers: { "cache-control": `public, s-maxage=${CHECK_SECONDS}` } },
  );
}
