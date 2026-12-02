import Link from "next/link";
import { db } from "@/db";
import { Stat, num } from "@/components/admin/ui";
import { itemStats, rollupCatalog, searchStats, type ItemStats } from "@/lib/catalog/evenimente";
import { MOMENTS } from "@/lib/catalog/momente";
import { catalogOffers } from "@/lib/catalog/oferte";
import { localDayHour } from "@/lib/vizite";

type Range = { from: string; to: string; days: number };
const sum = (l: ItemStats[], k: keyof Omit<ItemStats, "ref">) => l.reduce((a, x) => a + x[k], 0);
const rate = (a: number, b: number) => (b ? `${Math.round((a / b) * 1000) / 10}%` : "—");

/**
 * Admin → Analiză → Catalog (Daniel, 02.12.2026): interesul pentru oferte, numărat anonim (src/lib/catalog/evenimente.ts).
 * Topul ofertelor (vizualizări, apariții în liste, plăți începute, cumpărări, clicuri spre parteneri, cereri), momentele care
 * atrag și ce caută oamenii, mai ales ce nu găsesc (idei de produse noi). Citește totalurile pe zi; ziua de azi se adună la deschidere.
 */
export async function CatalogTab({ cur, prev }: { cur: Range; prev: Range }) {
  // Totalurile de azi (și ieri) se refac la fiecare deschidere; noaptea le face /api/cron/catalog.
  if (cur.to >= localDayHour().day) await rollupCatalog(db).catch(() => 0);
  const [items, before, search, offers] = await Promise.all([
    itemStats(db, cur).catch(() => []), itemStats(db, prev).catch(() => []), searchStats(db, cur).catch(() => ({ top: [], missing: [] })), catalogOffers(db).catch(() => []),
  ]);
  const byRef = new Map(offers.map((o) => [o.ref, o]));
  const name = (ref: string) => byRef.get(ref)?.title ?? ref;
  const views = sum(items, "views"), checkouts = sum(items, "checkouts"), purchases = sum(items, "purchases");
  const moments = MOMENTS.map((m) => {
    const refs = new Set(offers.filter((o) => o.moments.includes(m.slug)).map((o) => o.ref));
    const mine = items.filter((x) => refs.has(x.ref));
    return { m, views: sum(mine, "views"), lists: sum(mine, "listViews"), checkouts: sum(mine, "checkouts"), purchases: sum(mine, "purchases") };
  }).sort((a, b) => b.views - a.views);
  const partners = items.filter((x) => x.outbound || x.leads);
  return (
    <>
      <div className="stats">
        <Stat label="Vizualizări de oferte" value={num(views)} hint={`înainte: ${num(sum(before, "views"))}`} />
        <Stat label="Plăți începute" value={num(checkouts)} hint={`din vizualizări: ${rate(checkouts, views)}`} />
        <Stat label="Cumpărări (Stripe)" value={num(purchases)} hint={`din plăți începute: ${rate(purchases, checkouts)}`} />
        <Stat label="Clicuri și cereri spre parteneri" value={num(sum(items, "outbound") + sum(items, "leads"))} />
      </div>
      <div className="card">
        <h2 style={{ marginTop: 0 }}>Ofertele</h2>
        {items.length ? (
          <div className="an-scroll">
            <table className="an-table">
              <thead><tr><th>Ofertă</th><th>Vizualizări</th><th>Vizitatori</th><th>În liste</th><th>Plată începută</th><th>Cumpărări</th><th>Conversie</th></tr></thead>
              <tbody>{items.map((x) => {
                const o = byRef.get(x.ref);
                return (
                  <tr key={x.ref}>
                    <td>{o ? <Link href={o.href}>{o.title}</Link> : x.ref}<div className="muted" style={{ fontSize: 12 }}>{x.ref}</div></td>
                    <td>{num(x.views)}</td><td>{num(x.visitors)}</td><td>{num(x.listViews)}</td><td>{num(x.checkouts)}</td><td>{num(x.purchases)}</td>
                    <td>{rate(x.purchases, x.views)}</td>
                  </tr>
                );
              })}</tbody>
            </table>
          </div>
        ) : <p className="muted">Nicio ofertă văzută în această perioadă. Numărarea a început pe 2 decembrie 2026.</p>}
      </div>
      <div className="card">
        <h2 style={{ marginTop: 0 }}>Momentele de familie</h2>
        <div className="an-scroll">
          <table className="an-table">
            <thead><tr><th>Moment</th><th>Vizualizări</th><th>Apariții în liste</th><th>Plăți începute</th><th>Cumpărări</th></tr></thead>
            <tbody>{moments.map((r) => (
              <tr key={r.m.slug}><td><Link href={`/produse/${r.m.slug}`}>{r.m.name}</Link></td><td>{num(r.views)}</td><td>{num(r.lists)}</td><td>{num(r.checkouts)}</td><td>{num(r.purchases)}</td></tr>
            ))}</tbody>
          </table>
        </div>
      </div>
      <div className="card">
        <h2 style={{ marginTop: 0 }}>Ce caută oamenii</h2>
        {search.top.length ? (
          <div className="an-scroll">
            <table className="an-table">
              <thead><tr><th>Căutare</th><th>De câte ori</th><th>Fără rezultat</th></tr></thead>
              <tbody>{search.top.map((x) => <tr key={x.query}><td>{x.query}</td><td>{num(x.searches)}</td><td>{num(x.zero)}</td></tr>)}</tbody>
            </table>
          </div>
        ) : <p className="muted">Nicio căutare în această perioadă.</p>}
        {search.missing.length > 0 && (
          <>
            <h3>Căutate, dar negăsite: idei de produse sau ghiduri</h3>
            <p>{search.missing.map((x) => `${x.query} (${x.searches})`).join(" · ")}</p>
          </>
        )}
      </div>
      <div className="card">
        <h2 style={{ marginTop: 0 }}>Parteneri și servicii</h2>
        {partners.length ? (
          <ul>{partners.map((x) => <li key={x.ref}><b>{name(x.ref)}</b>: {num(x.outbound)} clicuri (telefon, site, hartă), {num(x.leads)} cereri</li>)}</ul>
        ) : <p className="muted">Niciun clic sau nicio cerere spre parteneri în această perioadă.</p>}
      </div>
      <p className="muted" style={{ fontSize: 13, margin: 0 }}>
        Cum numărăm: fără cookie-uri, cu amprenta zilei din Analiză. Adminii, contul de probă, roboții și browserele cu „Do Not Track” nu se numără.
        Textul căutat se păstrează fără diacritice, fără cifre lungi și fără adrese. Rândurile brute se șterg după 90 de zile, totalurile pe zi după 13 luni.
      </p>
    </>
  );
}
