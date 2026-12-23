import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import ProdText from "@/components/ProdText";
import { localizedPath, type Locale } from "@/i18n/locales";
import { SHOP_CATEGORIES, SHOP_PATH, fill, modelPath, modelText, shopPrice, type ShopModel } from "@/lib/invitatii-nunta";
import { categoryText } from "@/lib/magazin-texte";
import { HOME_LABEL, canonicalUrl } from "@/lib/page-metadata";
import HomePlans from "@/components/HomePlans";
import { homePlanCards } from "@/lib/home-plans";
import { tierPrice, type PlanSettings } from "@/lib/plans";
import { money } from "@/lib/plati";
import { PRODUCTS_PATH, shopPageText } from "@/lib/produse-texte";
import { SITE_URL } from "@/lib/site-url";
import { MOMENTS, momentPath } from "@/lib/catalog/momente";
import { digitalOfferExtras } from "@/lib/seo/oferta-digitala";
import { offerNames } from "@/lib/seo/ghid-comparatie";

type Item = { key: string; title: string; text: string; price?: string; extra?: string; names?: string[]; href: string; cta: string; noAccount: boolean; img?: { src: string; width: number; height: number } };

/**
 * „Produse și servicii” (/produse, Daniel, 27.11.2026): tot ce se poate cumpăra pe site, pe carduri, cu prețul de acum (din Admin)
 * și cu semnul „Fără cont” / „Cu cont”. Invitațiile de nuntă (fără cont) vin din baza de date; restul ține de arbore și duce la
 * paginile care există deja (plata, darul). Planurile apar doar cât timp vânzările sunt pornite.
 */
/**
 * Numele scurte ale modelelor (02.12.2026): „Invitație de nuntă Bucovina” → „Bucovina”. Se scoate începutul comun (2–4 cuvinte)
 * care se repetă la cel puțin două modele, ca lista de pe card să rămână scurtă în orice limbă.
 */
function shortNames(names: string[]): string[] {
  // Începutul care se repetă la cele mai multe modele; la egalitate, cel mai lung („Invitație de nuntă”, nu „Invitație de nuntă Țara”).
  const count = new Map<string, number>();
  for (const n of names) {
    const w = n.split(/\s+/);
    for (let k = 2; k <= 4 && k < w.length; k++) { const pre = w.slice(0, k).join(" "); count.set(pre, (count.get(pre) ?? 0) + 1); }
  }
  let best = "";
  let bestN = 1;
  for (const [pre, c] of count) if (c > bestN || (c === bestN && c >= 2 && pre.length > best.length)) { best = pre; bestN = c; }
  return names.map((n) => {
    if (!best || !n.startsWith(best + " ")) return n;
    const rest = n.slice(best.length + 1);
    return rest.charAt(0).toLocaleUpperCase() + rest.slice(1);
  });
}
const SHOWN = 3;

export default async function Produse({ locale, models, s, more = {} }: {
  locale: Locale; models: ShopModel[]; s: PlanSettings;
  /** Categoriile noi (28.11.2026): accesoriile de nuntă și jurnalele publicate, câte un card fiecare. */
  more?: { accesorii?: ShopModel[]; jurnal?: ShopModel[]; arbori?: ShopModel[]; copii?: ShopModel[] };
}) {
  const t = shopPageText(locale);
  const lei = locale === "ro";
  const fmt = (p: { lei: number; eur: number }) => money(lei ? p.lei : p.eur, locale).label;
  const items: Item[] = [];
  /** Pozele cardurilor fără poze proprii (public/produse/*.webp, 1280×640): capturi din platformă (copacul, cartea PDF generată, cardul cadou cu codul ascuns, Filmul vieții), nu imagini de stoc. */
  const art = (k: string) => ({ src: `/produse/${k}.webp`, width: 1280, height: 640 });
  if (models.length) {
    const cheapest = models.reduce((a, m) => (shopPrice(m, locale).value < shopPrice(a, locale).value ? m : a));
    const names = models.map((m) => (modelText(m, locale) ?? modelText(m, "ro"))?.name ?? m.slug);
    items.push({
      key: "invitatii", title: t.invTitle, text: t.invText, price: fill(t.from, { price: shopPrice(cheapest, locale).label }),
      names, href: SHOP_PATH, cta: t.see, noAccount: true, img: models[0].images[0],
    });
  }
  for (const c of ["accesorii", "arbori", "jurnal", "copii"] as const) {
    const list = more[c] ?? [];
    if (!list.length) continue;
    const ct = categoryText(c, locale);
    const cheapest = list.reduce((a, m) => (shopPrice(m, locale).value < shopPrice(a, locale).value ? m : a));
    const names = list.map((m) => (modelText(m, locale) ?? modelText(m, "ro"))?.name ?? m.slug);
    items.push({
      key: c, title: ct.prodTitle, text: ct.prodText, price: fill(t.from, { price: shopPrice(cheapest, locale).label }),
      names, href: SHOP_CATEGORIES[c].path, cta: t.see, noAccount: true, img: list[0].images[0],
    });
  }
  const all = [...models, ...(more.accesorii ?? []), ...(more.jurnal ?? []), ...(more.arbori ?? []), ...(more.copii ?? [])];
  const cards = s.on ? await homePlanCards(s, locale) : null;
  if (s.on) {
    const year = (k: "basic" | "familie" | "premium") => fmt(tierPrice(k, true, s));
    // Darul se poate face pe oricare plan (Basic, Familie, Premium), pe un an.
    const tiers = fill(t.plansPrices, { basic: year("basic"), familie: year("familie"), premium: year("premium") });
    // Arborele și ce ține de el vin primele (analiza CSO, 18.12.2026); magazinul (invitații, accesorii…) după ele.
    items.unshift(
      { key: "carte", title: t.bookTitle, text: t.bookText, price: fmt({ lei: s.bookLei, eur: s.bookEur }), href: "/plata", cta: t.see, noAccount: false, img: art("carte") },
      { key: "cadou", title: t.giftTitle, text: t.giftText, price: fill(t.from, { price: fmt(tierPrice("basic", true, s)) }), extra: tiers, href: "/cadou-de-sarbatori", cta: t.see, noAccount: false, img: art("cadou") },
    );
    if (s.keepLei > 0) items.splice(2, 0, { key: "pastrare", title: t.keepTitle, text: t.keepText, price: fill(t.perYear, { price: fmt({ lei: s.keepLei, eur: s.keepEur }) }), href: "/plata", cta: t.see, noAccount: false, img: art("pastrare") });
  }
  const own = canonicalUrl(localizedPath(PRODUCTS_PATH, locale));
  /**
   * Produsele arborelui pentru Google Merchant Center (Daniel, 23.12.2026): planurile Basic, Familie, Premium, cartea în PDF și
   * Păstrarea, fiecare cu poza reală de pe această pagină, livrare digitală gratuită și fără retur. Prețul e cel de acum din Admin.
   */
  const cur = lei ? "RON" : "EUR";
  const on = offerNames(locale);
  const productLd = (sku: string, name: string, description: string, image: string, v: { lei: number; eur: number }) => ({
    "@type": "Product", "@id": `${own}#${sku}`, name, description, image: [`${SITE_URL}${image}`], sku: `cartea-neamului-${sku}`,
    brand: { "@type": "Brand", name: "Cartea Neamului" },
    offers: {
      "@type": "Offer", url: own, price: (lei ? v.lei : v.eur).toFixed(2), priceCurrency: cur,
      availability: "https://schema.org/InStock", itemCondition: "https://schema.org/NewCondition",
      seller: { "@type": "Organization", name: "Cartea Neamului", url: SITE_URL },
      ...digitalOfferExtras(cur),
    },
  });
  const planProducts = s.on ? [
    productLd("basic", on.basic, t.plansText, "/produse/arbore.webp", tierPrice("basic", true, s)),
    productLd("familie", on.familie, t.plansText, "/produse/arbore.webp", tierPrice("familie", true, s)),
    productLd("premium", on.premium, t.plansText, "/produse/arbore.webp", tierPrice("premium", true, s)),
    productLd("carte-pdf", t.bookTitle, t.bookText, "/produse/carte.webp", { lei: s.bookLei, eur: s.bookEur }),
    ...(s.keepLei > 0 ? [productLd("pastrare", t.keepTitle, t.keepText, "/produse/pastrare.webp", { lei: s.keepLei, eur: s.keepEur })] : []),
  ] : [];
  const ld = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "CollectionPage", "@id": `${own}#page`, url: own, name: t.metaTitle, description: t.metaDescription, inLanguage: locale, isPartOf: { "@type": "WebSite", name: "Cartea Neamului", url: SITE_URL } },
      { "@type": "BreadcrumbList", itemListElement: [{ name: HOME_LABEL[locale], path: "/" }, { name: t.title, path: PRODUCTS_PATH }].map((x, i) => ({ "@type": "ListItem", position: i + 1, name: x.name, item: canonicalUrl(localizedPath(x.path, locale)) })) },
      ...(all.length ? [{ "@type": "ItemList", itemListElement: all.map((m, i) => ({ "@type": "ListItem", position: i + 1, url: canonicalUrl(localizedPath(modelPath(m), locale)) })) }] : []),
      ...planProducts,
    ],
  };
  return (
    <section data-preturi className="stack prod" style={{ maxWidth: 1000, margin: "0 auto" }}>
      <JsonLd data={ld} />
      <nav aria-label="breadcrumb" className="crumbs"><Link href="/">{HOME_LABEL[locale]}</Link> <span aria-hidden="true">›</span> <span aria-current="page">{t.title}</span></nav>
      <div className="card">
        <h1 style={{ marginTop: 0 }}>{t.title}</h1>
        <p className="shop-lead" style={{ marginBottom: 0 }}>{t.lead}</p>
      </div>
      {/* Momentele de familie din catalog (02.12.2026): paginile lor sunt deocamdată doar în română. */}
      {locale === "ro" && (
        <nav className="card prod-moments" aria-label="Momente de familie">
          <h2 style={{ marginTop: 0, fontSize: "1.1rem" }}>Caută după momentul din familie</h2>
          <p style={{ margin: 0, display: "flex", flexWrap: "wrap", gap: 8 }}>
            {MOMENTS.map((m) => <Link key={m.slug} className="btn" href={momentPath(m)}>{m.name}</Link>)}
          </p>
        </nav>
      )}
      {/* Planurile arborelui familiei, primele pe pagină (analiza CSO, 18.12.2026). */}
      {cards && (
        <section className="card prod-plans" aria-labelledby="prod-plans" id="planuri">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="prod-plans-img" src="/produse/arbore.webp" width={1600} height={800} alt="" loading="lazy" decoding="async" />
          <span className="pill">{t.withAccount}</span>
          <h2 id="prod-plans">{t.plansTitle}</h2>
          <p className="muted">{t.plansText}</p>
          <HomePlans plans={cards.plans} periods={cards.periods} {...cards.props} />
        </section>
      )}
      <ul className="prod-grid">
        {items.map((it) => (
          <li key={it.key} className={`card prod-item prod-${it.key}`}>
            {it.img && (
              <Link href={it.href} className="prod-img" tabIndex={-1} aria-hidden="true">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={it.img.src} width={it.img.width} height={it.img.height} alt="" loading="lazy" decoding="async" />
              </Link>
            )}
            <span className={it.noAccount ? "pill ok" : "pill"}>{it.noAccount ? t.noAccount : t.withAccount}</span>
            <h2><Link href={it.href}>{it.title}</Link></h2>
            <ProdText text={it.text} more={t.readMore} less={t.readLess} />
            {it.names?.length ? (() => {
              const short = shortNames(it.names);
              // „+1 modele” nu sună bine: dacă ar rămâne unul singur, îl arătăm și pe el.
              const shown = short.length - SHOWN <= 1 ? short.length : SHOWN;
              const rest = short.length - shown;
              return (
                <p className="prod-extra" title={it.names.join(", ")}>
                  {short.slice(0, shown).join(" · ")}
                  {rest > 0 && <> <Link href={it.href} className="prod-n">{fill(t.moreModels, { n: String(rest) })}</Link></>}
                </p>
              );
            })() : it.extra ? <p className="prod-extra">{it.extra}</p> : null}
            <div className="prod-foot">
              {it.price ? <p className="prod-price"><b>{it.price}</b></p> : <span />}
              <Link className={it.noAccount ? "btn primary" : "btn"} href={it.href}>{it.cta} →</Link>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
