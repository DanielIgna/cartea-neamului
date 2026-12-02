import { db } from "@/db";
import { cleanupCatalog, rollupCatalog } from "@/lib/catalog/evenimente";

/**
 * Noaptea (vercel.json): totalurile pe zi ale interesului pentru catalog (ieri și azi) și ștergerea rândurilor mai vechi de
 * 90 de zile. Doar adună și curăță; nu trimite nimic nimănui. Cheia: CRON_SECRET, ca la celelalte.
 */
export async function GET(req: Request) {
  const secret = process.env.CRON_SECRET?.trim();
  if (!secret || req.headers.get("authorization") !== `Bearer ${secret}`) return new Response("nu", { status: 401 });
  const days = await rollupCatalog(db);
  await cleanupCatalog(db);
  return Response.json({ ok: true, days });
}
