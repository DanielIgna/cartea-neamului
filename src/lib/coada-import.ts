import type { Db } from "@/db";
import { importQueue } from "@/lib/coada-analiza";
import { cleanupConversions, recordQueuedConversions } from "@/lib/conversii";
import { cleanupVisits } from "@/lib/vizite";

/**
 * Coada vizitelor (src/lib/coada-analiza.ts) mutată în bază, plus curățenia de 13 luni. Rulează noaptea din cron și când un admin
 * deschide panoul (atunci baza e oricum trează). Nu aruncă.
 */
export async function importAnalytics(db: Db, o: { minGapMs?: number; max?: number } = {}) {
  try {
    const r = await importQueue(db, { ...o, onConversions: (rows) => recordQueuedConversions(db, rows) });
    if (r.files && !o.minGapMs) await Promise.all([cleanupVisits(db).catch(() => {}), cleanupConversions(db).catch(() => {})]);
    return r;
  } catch (e) {
    console.error("coada-analiza: importul n-a mers", e);
    return null;
  }
}
