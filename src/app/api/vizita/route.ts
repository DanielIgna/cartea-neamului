import { z } from "zod";
import { db } from "@/db";
import { currentUser } from "@/lib/access";
import { isAdminUser } from "@/lib/admin";
import { isDemo } from "@/lib/demo";
import { clientIp } from "@/lib/securitate";
import { cleanupVisits, looksAutomated, recordVisit } from "@/lib/vizite";
import { queueReady } from "@/lib/coada-analiza";
import { cleanupConversions, queueBrowserConversion, recordConversion } from "@/lib/conversii";
import { ctaTarget } from "@/lib/cta";

export const dynamic = "force-dynamic";

const Body = z.object({
  path: z.string().max(500),
  ref: z.string().max(500).nullish(),
  src: z.string().max(80).nullish(),
  us: z.string().max(80).nullish(),
  um: z.string().max(80).nullish(),
  uc: z.string().max(120).nullish(),
  w: z.number().int().min(0).max(10_000).nullish(),
  lang: z.string().max(10).nullish(),
  /** Clic pe un buton de început: adresa spre care duce (/intrare, /plata…). Nu e o pagină nouă, ci o conversie. */
  cta: z.string().max(60).nullish(),
  /** Clic pe un desen din ghid, glosar sau o pagină de rudenie: numele fișierului (Admin → SEO → Imagini). */
  img: z.string().max(60).nullish(),
});
const none = () => new Response(null, { status: 204 });
/** Cookie-ul de sesiune better-auth (cu sau fără prefixul __Secure-), ca în middleware.ts. */
const hasSession = (cookie: string | null) => !!cookie && /(?:^|;\s*)(?:__Secure-)?[\w.-]*session_token=/.test(cookie);

/**
 * O pagină deschisă, trimisă de src/components/VisitBeacon.tsx, numărată anonim (src/lib/vizite.ts). Adminii și contul de probă
 * nu se numără, ca să nu umfle cifrele. Răspunsul e mereu gol.
 */
export async function POST(req: Request) {
  const h = req.headers;
  // Roboții (și centrele de date) primesc 204 înainte de orice: fără sesiune, fără bază de date (16.12.2026, Neon să doarmă).
  if (looksAutomated({ ua: h.get("user-agent"), lang: h.get("accept-language"), country: h.get("x-vercel-ip-country"), city: h.get("x-vercel-ip-city") })) return none();
  const parsed = Body.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return none();
  // Sesiunea se citește doar dacă browserul are cookie-ul ei; un vizitator fără cont nu atinge tabelele de conturi.
  const me = hasSession(h.get("cookie")) ? await currentUser().catch(() => null) : null;
  if (me && (isDemo(me.email) || isAdminUser(me))) return none();
  const d = parsed.data;
  if (d.img) {
    if (/^[a-z0-9-]{2,60}$/.test(d.img) && !(await queueBrowserConversion(db, "imagine", h, d.img, d.path).catch(() => false))) await recordConversion(db, "imagine", { headers: h, label: d.img, page: d.path });
    return none();
  }
  if (d.cta) {
    const target = ctaTarget(d.cta) ?? (/^[a-z0-9-]{2,40}$/.test(d.cta) ? d.cta : null);
    if (target && !(await queueBrowserConversion(db, "cta", h, target, d.path).catch(() => false))) await recordConversion(db, "cta", { headers: h, label: target, page: d.path });
    return none();
  }
  try {
    await recordVisit(db, { path: d.path, ref: d.ref, src: d.src, utmSource: d.us, utmMedium: d.um, utmCampaign: d.uc, width: d.w, lang: d.lang }, {
      ip: clientIp(h), ua: h.get("user-agent"), host: h.get("host"), country: h.get("x-vercel-ip-country"),
      region: h.get("x-vercel-ip-country-region"), city: h.get("x-vercel-ip-city"), logged: !!me, acceptLanguage: h.get("accept-language"),
    });
    // Curățenia se face la import când e coadă (baza e trează oricum atunci).
    if (!queueReady() && Math.random() < 0.01) await Promise.all([cleanupVisits(db).catch(() => {}), cleanupConversions(db).catch(() => {})]);
  } catch (e) {
    console.error("vizita: nu s-a putut număra", e);
  }
  return none();
}
