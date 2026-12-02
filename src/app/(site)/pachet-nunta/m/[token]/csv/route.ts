import { db } from "@/db";
import { activareUrl } from "@/lib/coduri-activare";
import { toCsv } from "@/lib/carduri-cadou";
import { bundleByToken, bundleCodes } from "@/lib/pachet-nunta-server";

export const dynamic = "force-dynamic";

/** Lista codurilor pachetului (cod, link de activare, stare), pentru miri sau tipografie. */
export async function GET(_req: Request, { params }: { params: Promise<{ token: string }> }) {
  const { token } = await params;
  const b = await bundleByToken(db, token);
  if (!b) return new Response("Nu există", { status: 404 });
  const codes = await bundleCodes(db, b.id);
  const csv = toCsv(["nr", "cod", "link_activare", "stare", "activabil_pana_la"], codes.map((c, i) => [i + 1, c.cod, activareUrl(c.cod), c.status, c.expiresAt ?? b.codesExpireAt]));
  return new Response(csv, { headers: { "content-type": "text/csv; charset=utf-8", "content-disposition": `attachment; filename="pachet-nunta-coduri.csv"`, "cache-control": "private, no-store", "x-robots-tag": "noindex" } });
}
