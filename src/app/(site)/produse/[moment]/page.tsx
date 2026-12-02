import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { db } from "@/db";
import JsonLd from "@/components/JsonLd";
import { loadCollection } from "@/lib/continut/colectii";
import { CATALOG_PATH, MIN_INDEX, MOMENTS, momentBySlug, momentPath } from "@/lib/catalog/momente";
import { catalogOffers, offersOf } from "@/lib/catalog/oferte";
import { canonicalUrl, publicPageMetadata } from "@/lib/page-metadata";
import { SITE_URL } from "@/lib/site-url";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ moment: string }> };

/**
 * Un moment de familie din catalog (/produse/nunta-in-familie, Daniel, 02.12.2026): textul momentului, ofertele lui (produse
 * digitale, planuri, servicii partenere) și ghidurile legate. Doar în română. Intră în Google doar de la MIN_INDEX oferte; sub prag
 * pagina există, dar e noindex (legăturile din ea se urmează).
 */
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const m = momentBySlug((await params).moment);
  if (!m) notFound();
  const n = offersOf(m, await catalogOffers(db)).length;
  return {
    ...publicPageMetadata({ path: momentPath(m), title: `${m.metaTitle} | Cartea Neamului`, description: m.metaDescription, locale: "ro", locales: ["ro"] }),
    ...(n < MIN_INDEX ? { robots: { index: false, follow: true } } : {}),
  };
}

export default async function MomentPage({ params }: Props) {
  const m = momentBySlug((await params).moment);
  if (!m) notFound();
  const offers = offersOf(m, await catalogOffers(db));
  const guides = loadCollection("ghid").filter((g) => m.guides.includes(g.path));
  const own = canonicalUrl(momentPath(m));
  const ld = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "CollectionPage", "@id": `${own}#page`, url: own, name: m.h1, description: m.metaDescription, inLanguage: "ro", isPartOf: { "@type": "WebSite", name: "Cartea Neamului", url: SITE_URL } },
      { "@type": "BreadcrumbList", itemListElement: [{ name: "Acasă", path: "/" }, { name: "Produse și servicii", path: CATALOG_PATH }, { name: m.name, path: momentPath(m) }].map((x, i) => ({ "@type": "ListItem", position: i + 1, name: x.name, item: canonicalUrl(x.path) })) },
      ...(offers.length ? [{ "@type": "ItemList", itemListElement: offers.map((o, i) => ({ "@type": "ListItem", position: i + 1, name: o.title, url: canonicalUrl(o.href.split("#")[0]) })) }] : []),
    ],
  };
  const others = MOMENTS.filter((x) => x.slug !== m.slug);
  return (
    <section className="stack prod" style={{ maxWidth: 1000, margin: "0 auto" }}>
      <JsonLd data={ld} />
      <nav aria-label="breadcrumb" className="crumbs">
        <Link href="/">Acasă</Link> <span aria-hidden="true">›</span> <Link href={CATALOG_PATH}>Produse și servicii</Link> <span aria-hidden="true">›</span> <span aria-current="page">{m.name}</span>
      </nav>
      <div className="card">
        <h1 style={{ marginTop: 0 }}>{m.h1}</h1>
        <p className="shop-lead" style={{ marginBottom: 0 }}>{m.lead}</p>
      </div>
      {offers.length === 0 ? (
        <div className="card"><p className="muted" style={{ margin: 0 }}>Pregătim ofertele pentru acest moment. Până atunci, vezi <Link href={CATALOG_PATH}>toate produsele și serviciile</Link>.</p></div>
      ) : (
        <ul className="prod-grid">
          {offers.map((o) => (
            <li key={o.ref} className="card prod-item" data-cat-ref={o.ref} data-cat-pl={`moment:${m.slug}`}>
              {o.img && (
                <Link href={o.href} className="prod-img" tabIndex={-1} aria-hidden="true">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={o.img.src} width={o.img.width} height={o.img.height} alt="" loading="lazy" decoding="async" />
                </Link>
              )}
              <span className={o.offerType === "serviciu_partener" ? "pill" : o.noAccount ? "pill ok" : "pill"}>
                {o.offerType === "serviciu_partener" ? `Partener: ${o.by}` : o.offerType === "serviciu" ? "Serviciu" : o.noAccount ? "Fără cont" : "Cu cont"}
              </span>
              {o.bilingual && <span className="pill" style={{ marginLeft: 6 }}>Bilingv {o.bilingual.toUpperCase().replace("+", " + ")}</span>}
              <h2><Link href={o.href}>{o.title}</Link></h2>
              <p>{o.text}</p>
              <div className="prod-foot">
                {o.price ? <p className="prod-price"><b>{o.price}</b></p> : <p className="prod-price muted">Preț la cerere</p>}
                <Link className={o.noAccount ? "btn primary" : "btn"} href={o.href}>Vezi →</Link>
              </div>
            </li>
          ))}
        </ul>
      )}
      {guides.length > 0 && (
        <div className="card">
          <h2 style={{ marginTop: 0 }}>Citește și</h2>
          <ul>{guides.map((g) => <li key={g.path}><Link href={g.path}>{g.title}</Link></li>)}</ul>
        </div>
      )}
      <nav className="card" aria-label="Alte momente de familie">
        <h2 style={{ marginTop: 0 }}>Alte momente de familie</h2>
        <p style={{ marginBottom: 0 }}>{others.map((x, i) => <span key={x.slug}>{i > 0 && " · "}<Link href={momentPath(x)}>{x.name}</Link></span>)}</p>
      </nav>
    </section>
  );
}
