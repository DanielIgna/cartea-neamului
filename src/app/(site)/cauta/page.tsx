import type { Metadata } from "next";
import Link from "next/link";
import { db } from "@/db";
import { searchSite } from "@/lib/continut/cautare";
import { catalogOffers, searchOffers } from "@/lib/catalog/oferte";
import { headers } from "next/headers";
import { recordCatalogEvents, safeQuery } from "@/lib/catalog/evenimente";
import { currentUser } from "@/lib/access";
import { isAdminUser } from "@/lib/admin";
import { isDemo } from "@/lib/demo";
import { canonicalUrl } from "@/lib/page-metadata";

/** Rezultatele căutării nu intră în Google (noindex), dar legăturile din ele se urmează. Adresa canonică e /cauta, fără ?q=. */
export const metadata: Metadata = {
  title: "Caută în Cartea Neamului: nume, localități, ghiduri",
  description: "Caută un nume de familie, o comună, un oraș sau un județ, un ghid ori un termen din glosar: unde găsești actele și arhivele familiei tale.",
  alternates: { canonical: canonicalUrl("/cauta") },
  robots: { index: false, follow: true },
};

export default async function SearchPage({ searchParams }: { searchParams: Promise<{ q?: string | string[] }> }) {
  const raw = (await searchParams).q;
  const q = (Array.isArray(raw) ? raw[0] : raw ?? "").slice(0, 80);
  const hits = searchSite(q);
  // Produsele și serviciile din catalog (02.12.2026), din baza de date, deasupra paginilor.
  const products = q.trim().length >= 2 ? searchOffers(await catalogOffers(db), q, 8) : [];
  // Ce caută oamenii (Admin → Analiză → Catalog): doar textul simplificat și câte rezultate a găsit; fără admini, cont de probă
  // sau browsere cu „Do Not Track” / „Global Privacy Control”.
  const query = q.trim().length >= 2 ? safeQuery(q) : null;
  if (query) {
    const h = await headers();
    const me = await currentUser().catch(() => null);
    if (h.get("dnt") !== "1" && h.get("sec-gpc") !== "1" && !(me && (isDemo(me.email) || isAdminUser(me)))) {
      await recordCatalogEvents(db, [{ type: "search", query, results: products.length + hits.length }], { headers: h, logged: !!me, locale: "ro" });
    }
  }
  return (
    <section className="stack" style={{ maxWidth: 760, margin: "0 auto" }}>
      <div className="card">
        <h1 style={{ marginTop: 0 }}>Caută</h1>
        <form action="/cauta" method="get" role="search" style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          <input name="q" defaultValue={q} placeholder="un nume de familie, o comună, un ghid, un jurnal…" aria-label="Ce cauți" style={{ flex: "1 1 260px" }} autoFocus={!q} />
          <button className="btn primary">Caută</button>
        </form>
        {q.trim().length >= 2 && (
          hits.length === 0 && products.length === 0
            ? <p className="muted" style={{ marginBottom: 0 }}>N-am găsit nimic pentru „{q}”. Încearcă fără diacritice sau doar începutul numelui; poți căuta și în <Link href="/nume">numele de familie</Link> sau în <Link href="/localitati">localități</Link>.</p>
            : <ul className="search-hits">
                {products.map((o) => <li key={o.ref}><Link href={o.href}>{o.title}</Link> <small className="muted">{o.price ? `Produse și servicii · ${o.price}` : "Produse și servicii"}</small></li>)}
                {hits.map((h) => <li key={h.href}><Link href={h.href}>{h.title}</Link> <small className="muted">{h.kind}</small></li>)}
              </ul>
        )}
      </div>
    </section>
  );
}
