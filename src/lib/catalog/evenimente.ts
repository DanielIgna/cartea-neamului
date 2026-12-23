/**
 * Interesul pentru catalog, numărat anonim (Daniel, 02.12.2026, Etapa 2 din arhitectura de marketplace).
 *
 * Aceleași reguli ca la vizite (src/lib/vizite.ts): fără cookie-uri și fără firme din afară; vizitatorul e amprenta zilei (IP +
 * browser + sarea zilei, care se șterge); roboții, adminii, contul de probă și browserele cu „Do Not Track” nu se numără.
 * Ce ținem: ce ofertă (item_ref), ce s-a întâmplat (vizualizare, apariție în listă, plată începută, cumpărare, click spre partener,
 * cerere, căutare), locul din pagină, sursa vizitei, limba și țara. Textul căutat se păstrează simplificat: fără diacritice, fără
 * cifre lungi și fără nimic ce arată a email sau telefon.
 *
 * Rândurile brute se șterg după 90 de zile; noaptea (/api/cron/catalog) se adună în catalog_stats_day și search_stats_day, din
 * care citește Admin → Analiză → Catalog.
 */
import { sql } from "drizzle-orm";
import type { Db } from "@/db";
import { catalogEvent } from "@/db/schema";
import { enqueue, queueReady } from "@/lib/coada-analiza";
import { localDayHour, looksAutomated, refHostOf, sourceOf, visitorOf } from "@/lib/vizite";
import { clientIp } from "@/lib/securitate";
import { plainText } from "./momente";

/** Evenimentele trimise din browser (cumpărarea vine doar din webhook-ul Stripe, căutarea doar de pe server). */
export const CLIENT_EVENTS = ["view", "list_view", "save", "unsave", "checkout_start", "outbound", "lead"] as const;
export type ClientEvent = (typeof CLIENT_EVENTS)[number];
export type CatalogEventType = ClientEvent | "purchase" | "search";
export const isClientEvent = (v: unknown): v is ClientEvent => typeof v === "string" && (CLIENT_EVENTS as readonly string[]).includes(v);

/** „jurnal:bunica-povesteste”, „plan:carte”, „studio:sector-5”. */
export const ITEM_REF_RE = /^[a-z0-9-]{2,30}:[a-z0-9-]{1,80}$/;
export const isItemRef = (v: unknown): v is string => typeof v === "string" && ITEM_REF_RE.test(v);
/** Locul din pagină: „moment:nunta-in-familie”, „telefon”, „site”. */
export const cleanPlacement = (v: unknown) => (typeof v === "string" && /^[a-z0-9:-]{1,60}$/.test(v) ? v : null);

/**
 * Textul căutat, cum îl păstrăm: fără diacritice, cel mult 60 de caractere; null dacă arată a date personale (email, telefon,
 * cifre lungi, adresă web) sau e prea scurt.
 */
export function safeQuery(q: string): string | null {
  if (/@|https?:|www\./i.test(q)) return null;
  if (/\d[\d\s.-]{5,}\d/.test(q)) return null;
  const p = plainText(q).replace(/\d{4,}/g, "").replace(/\s+/g, " ").trim().slice(0, 60);
  return p.length >= 2 ? p : null;
}

export type EventInput = { type: CatalogEventType; ref?: string | null; placement?: string | null; query?: string | null; results?: number | null; amount?: number | null; currency?: string | null };
export type EventCtx = { headers: Headers; logged: boolean; locale?: string | null; ref?: string | null; utmSource?: string | null };

/** Câte evenimente primește o singură trimitere din browser (un pachet de apariții în listă). */
export const MAX_BATCH = 40;

/**
 * Ține minte evenimentele unei cereri, cu amprenta zilei. Întoarce câte a scris (0 pentru roboți). Nu aruncă: o greșeală la
 * numărare nu trebuie să strice pagina sau plata.
 */
export async function recordCatalogEvents(db: Db, events: EventInput[], ctx: EventCtx): Promise<number> {
  try {
    const h = ctx.headers;
    const ua = h.get("user-agent");
    if (looksAutomated({ ua, lang: h.get("accept-language"), country: h.get("x-vercel-ip-country"), city: h.get("x-vercel-ip-city") })) return 0;
    const list = events.slice(0, MAX_BATCH).filter((e) => (e.type === "search" ? !!e.query : isItemRef(e.ref)));
    if (!list.length) return 0;
    const { day } = localDayHour();
    const visitor = await visitorOf(db, day, { ip: clientIp(h), ua, host: h.get("host") });
    const source = sourceOf(refHostOf(ctx.ref ?? null, h.get("host")), ctx.utmSource ?? null);
    const country = h.get("x-vercel-ip-country")?.slice(0, 2) ?? null;
    const rows = list.map((e) => ({
      day, visitor, type: e.type, itemRef: e.ref ?? null, placement: cleanPlacement(e.placement), query: e.query ?? null, results: e.results ?? null,
      amount: e.amount ?? null, currency: e.currency?.slice(0, 3) ?? null, source, locale: ctx.locale?.slice(0, 5) ?? null, country, logged: ctx.logged,
    }));
    // Cu bucket: în coadă, intră în bază noaptea (src/lib/coada-analiza.ts), ca să nu trezească baza; altfel direct.
    if (!(queueReady() && await enqueue("catalog", day, visitor, rows))) await db.insert(catalogEvent).values(rows);
    return list.length;
  } catch (e) {
    console.error("catalog eveniment", e instanceof Error ? e.name : "Error");
    return 0;
  }
}

/**
 * Cumpărarea confirmată de Stripe (din webhook): fără amprentă de browser, deci vizitatorul e „plata”. Se scrie o singură dată
 * pe comandă (webhook-ul o cheamă doar când comanda e nouă).
 */
export async function recordPurchase(db: Db, p: { ref: string; amount: number; currency: string; locale?: string | null }) {
  if (!isItemRef(p.ref)) return;
  try {
    await db.insert(catalogEvent).values({ day: localDayHour().day, visitor: "plata", type: "purchase", itemRef: p.ref, amount: p.amount, currency: p.currency.slice(0, 3), locale: p.locale ?? null });
  } catch (e) {
    console.error("catalog cumparare", e instanceof Error ? e.name : "Error");
  }
}

/**
 * Adună zilele date (implicit ieri și azi) în catalog_stats_day și search_stats_day. Se poate rula de oricâte ori: totalurile
 * unei zile se rescriu din rândurile ei.
 */
export async function rollupCatalog(db: Db, days?: string[]): Promise<number> {
  const today = localDayHour().day;
  const yesterday = localDayHour(new Date(Date.now() - 86_400_000)).day;
  const list = (days ?? [yesterday, today]).filter((d) => /^\d{4}-\d{2}-\d{2}$/.test(d));
  for (const d of list) {
    await db.execute(sql`delete from catalog_stats_day where day = ${d}`);
    await db.execute(sql`insert into catalog_stats_day (day, item_ref, views, list_views, saves, checkouts, purchases, outbound, leads, visitors)
      select day, item_ref,
        count(*) filter (where type = 'view'), count(*) filter (where type = 'list_view'),
        greatest(count(*) filter (where type = 'save') - count(*) filter (where type = 'unsave'), 0),
        count(*) filter (where type = 'checkout_start'), count(*) filter (where type = 'purchase'),
        count(*) filter (where type = 'outbound'), count(*) filter (where type = 'lead'),
        count(distinct visitor) filter (where type <> 'purchase')
      from catalog_event where day = ${d} and item_ref is not null group by day, item_ref`);
    await db.execute(sql`delete from search_stats_day where day = ${d}`);
    await db.execute(sql`insert into search_stats_day (day, query, searches, zero)
      select day, query, count(*), count(*) filter (where coalesce(results, 0) = 0)
      from catalog_event where day = ${d} and type = 'search' and query is not null group by day, query`);
  }
  return list.length;
}

/** Curățenia: rândurile brute după 90 de zile, totalurile după 13 luni. */
export async function cleanupCatalog(db: Db) {
  await db.execute(sql`delete from catalog_event where day < (current_date - interval '90 days')`);
  await db.execute(sql`delete from catalog_stats_day where day < (current_date - interval '13 months')`);
  await db.execute(sql`delete from search_stats_day where day < (current_date - interval '13 months')`);
}

type Range = { from: string; to: string };
const n = (v: unknown) => Number(v ?? 0) || 0;

export type ItemStats = { ref: string; views: number; listViews: number; saves: number; checkouts: number; purchases: number; outbound: number; leads: number; visitors: number };

/** Totalurile pe ofertă într-un interval (din catalog_stats_day), cele mai văzute primele. */
export async function itemStats(db: Db, r: Range): Promise<ItemStats[]> {
  const res = await db.execute(sql`select item_ref, sum(views) v, sum(list_views) lv, sum(saves) s, sum(checkouts) c, sum(purchases) p, sum(outbound) o, sum(leads) l, sum(visitors) u
    from catalog_stats_day where day between ${r.from} and ${r.to} group by item_ref order by sum(views) desc, sum(list_views) desc limit 200`);
  return ((res.rows ?? []) as Record<string, unknown>[]).map((x) => ({
    ref: String(x.item_ref), views: n(x.v), listViews: n(x.lv), saves: n(x.s), checkouts: n(x.c), purchases: n(x.p), outbound: n(x.o), leads: n(x.l), visitors: n(x.u),
  }));
}

/** Ce s-a căutat (din search_stats_day): cele mai dese și cele fără niciun rezultat (idei de produse noi). */
export async function searchStats(db: Db, r: Range, limit = 30) {
  const res = await db.execute(sql`select query, sum(searches) s, sum(zero) z from search_stats_day where day between ${r.from} and ${r.to}
    group by query order by sum(searches) desc limit ${limit * 3}`);
  const all = ((res.rows ?? []) as Record<string, unknown>[]).map((x) => ({ query: String(x.query), searches: n(x.s), zero: n(x.z) }));
  return { top: all.slice(0, limit), missing: all.filter((x) => x.zero > 0 && x.zero === x.searches).slice(0, limit) };
}
