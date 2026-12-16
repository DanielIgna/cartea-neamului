import { z } from "zod";
import { db } from "@/db";
import { currentUser } from "@/lib/access";
import { isAdminUser } from "@/lib/admin";
import { isDemo } from "@/lib/demo";
import { looksAutomated } from "@/lib/vizite";
import { MAX_BATCH, isClientEvent, isItemRef, recordCatalogEvents } from "@/lib/catalog/evenimente";

export const dynamic = "force-dynamic";

const Body = z.object({
  e: z.array(z.object({ t: z.string().max(20), r: z.string().max(120), p: z.string().max(60).nullish() })).max(MAX_BATCH),
  ref: z.string().max(500).nullish(),
  us: z.string().max(80).nullish(),
  lang: z.string().max(10).nullish(),
});
const none = () => new Response(null, { status: 204 });
/** Cookie-ul de sesiune better-auth (cu sau fără prefixul __Secure-), ca în middleware.ts. */
const hasSession = (cookie: string | null) => !!cookie && /(?:^|;\s*)(?:__Secure-)?[\w.-]*session_token=/.test(cookie);

/**
 * Interesul pentru catalog (Daniel, 02.12.2026), trimis de src/components/CatalogBeacon.tsx: vizualizări, apariții în liste,
 * plăți începute, clicuri spre parteneri, cereri. Numărat anonim (src/lib/catalog/evenimente.ts); adminii și contul de probă nu
 * se numără. Răspunsul e mereu gol.
 */
export async function POST(req: Request) {
  const h = req.headers;
  // Roboții primesc 204 înainte de orice: fără sesiune, fără bază de date (16.12.2026, Neon să doarmă).
  if (looksAutomated({ ua: h.get("user-agent"), lang: h.get("accept-language"), country: h.get("x-vercel-ip-country"), city: h.get("x-vercel-ip-city") })) return none();
  const parsed = Body.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return none();
  const me = hasSession(h.get("cookie")) ? await currentUser().catch(() => null) : null;
  if (me && (isDemo(me.email) || isAdminUser(me))) return none();
  const d = parsed.data;
  const events = d.e.filter((x) => isClientEvent(x.t) && isItemRef(x.r)).map((x) => ({ type: x.t as never, ref: x.r, placement: x.p ?? null }));
  if (events.length) await recordCatalogEvents(db, events, { headers: req.headers, logged: !!me, locale: d.lang, ref: d.ref, utmSource: d.us });
  return none();
}
