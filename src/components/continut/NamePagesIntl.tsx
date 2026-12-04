import Link from "next/link";
import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import Breadcrumbs from "@/components/continut/Breadcrumbs";
import CtaArbore, { CtaSus } from "@/components/continut/CtaArbore";
import { localizedPath, type Locale } from "@/i18n/locales";
import { canonicalUrl, publicPageMetadata } from "@/lib/page-metadata";
import { ORG } from "@/lib/seo/organizatie";
import { SITE_URL } from "@/lib/site-url";
import { getName, relatedNames, type Surname } from "@/lib/continut/nume";
import { NAME_LANGS, intlIndexable, intlNameDescription, langsOf, nameLocales, namesIn, translationOf, type NameLang, type NameTranslation } from "@/lib/continut/nume-limbi";
import { NAME_UI } from "@/lib/continut/nume-limbi-ui";

/**
 * Paginile de nume în alte limbi (/en/nume, /en/nume/popescu…; Daniel, 04.12.2026). Aceeași adresă de bază ca pagina
 * românească (/nume/<slug>), cu prefixul limbii: canonica e pagina însăși, hreflang leagă toate limbile în care e scris numele.
 */
const HUB = "/nume";

export function intlNameMetadata(n: Surname, t: NameTranslation, lang: NameLang, locale: Locale): Metadata {
  const u = NAME_UI[lang]!;
  const meta = publicPageMetadata({
    path: `${HUB}/${n.slug}`, title: `${u.title(n.name)} | Cartea Neamului`, description: intlNameDescription(n, lang), locale,
    locales: nameLocales(langsOf(n.slug)), image: { url: `/api/card?nume=${n.slug}`, alt: u.cardAlt(n.name) },
  });
  return intlIndexable(t) ? meta : { ...meta, robots: { index: false, follow: true } };
}

/** Limbile hubului /nume: româna și toate limbile cu măcar un nume tradus (la fel ca în sitemap). */
export const hubLocales = () => nameLocales(NAME_LANGS.filter((l) => namesIn(l).length));

export function intlHubMetadata(lang: NameLang, locale: Locale): Metadata {
  const u = NAME_UI[lang]!;
  return publicPageMetadata({ path: HUB, title: `${u.hubTitle} | Cartea Neamului`, description: u.hubDescription, locale, locales: hubLocales() });
}

/** *cuvânt* → cursiv, ca în fișierul de date. */
function renderEm(s: string) {
  return s.split(/(\*[^*]+\*)/g).map((part, i) => (part.startsWith("*") && part.endsWith("*") && part.length > 2 ? <i key={i}>{part.slice(1, -1)}</i> : part));
}

/** Terminația unui nume, dacă e una din blocul „What does your surname ending mean?”. */
function endingOf(name: string): string | null {
  const s = name.toLowerCase();
  for (const e of ["escu", "eanu", "ean", "aș", "uț"]) if (s.endsWith(e)) return `-${e}`;
  return null;
}

/** Blocul cu terminațiile numelor românești, cu legături spre numele traduse în aceeași limbă. */
export function EndingsBlock({ lang, name }: { lang: NameLang; name?: string }) {
  const u = NAME_UI[lang]!;
  const ending = name ? endingOf(name) : null;
  return (
    <div className="card">
      <h2 style={{ marginTop: 0 }}>{u.endingsTitle}</h2>
      <p>{u.endingsIntro}{ending && name ? <> <b>{u.endingThis(name, ending)}</b></> : null}</p>
      <ul>
        {u.endings.map((e) => {
          const links = e.examples.map((slug) => getName(slug)).filter((x): x is Surname => !!x && !!translationOf(x.slug, lang));
          return (
            <li key={e.ending}>
              <b>{e.ending}</b> {e.text}
              {links.length > 0 && <> ({links.map((x, i) => <span key={x.slug}>{i ? ", " : ""}<Link href={localizedPath(`${HUB}/${x.slug}`, firstLocale(lang))}>{x.name}</Link></span>)})</>}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

const firstLocale = (lang: NameLang): Locale => (lang === "en" ? "en-GB" : lang);

export function IntlNamesHub({ lang, locale }: { lang: NameLang; locale: Locale }) {
  const u = NAME_UI[lang]!;
  const names = namesIn(lang);
  const hub = localizedPath(HUB, locale);
  const home = localizedPath("/", locale);
  return (
    <section className="stack content-page" lang={lang}>
      <JsonLd data={{
        "@context": "https://schema.org", "@type": "CollectionPage", name: u.hubH1, description: u.hubDescription,
        url: canonicalUrl(hub), inLanguage: lang, isPartOf: { "@type": "WebSite", name: "Cartea Neamului", url: SITE_URL },
        mainEntity: { "@type": "ItemList", numberOfItems: names.length, itemListElement: names.map((n, i) => ({ "@type": "ListItem", position: i + 1, url: canonicalUrl(localizedPath(`${HUB}/${n.slug}`, locale)), name: n.name })) },
      }} />
      <Breadcrumbs home={{ name: u.home, path: home }} label={u.crumbsLabel} items={[{ name: u.hubCrumb, path: hub }]} />
      <div className="card">
        <h1 style={{ marginTop: 0 }}>{u.hubH1}</h1>
        {u.hubIntro.map((p) => <p key={p.slice(0, 40)}>{p}</p>)}
        <CtaSus src={`nume-${lang}`} label={u.ctaTop} note={u.ctaTopNote} />
      </div>
      <div className="card">
        <ul className="hub-list">
          {names.map((n) => {
            const t = translationOf(n.slug, lang)!;
            return <li key={n.slug}><Link href={localizedPath(`${HUB}/${n.slug}`, locale)}>{n.name}</Link> <span className="muted">{renderEm(t.meaning)}</span></li>;
          })}
        </ul>
        <p className="muted small" style={{ marginBottom: 0 }}><span lang="ro"><Link href={HUB} hrefLang="ro">{u.hubAll}</Link></span></p>
      </div>
      <EndingsBlock lang={lang} />
      <CtaArbore src={`nume-${lang}`} title={u.ctaTop} text={u.ctaText} />
    </section>
  );
}

export function IntlNamePage({ n, t, lang, locale }: { n: Surname; t: NameTranslation; lang: NameLang; locale: Locale }) {
  const u = NAME_UI[lang]!;
  const path = localizedPath(`${HUB}/${n.slug}`, locale);
  const hub = localizedPath(HUB, locale);
  const regions = n.regions.map((r) => u.regionName[r]);
  const related = relatedNames(n, 20).filter((x) => !!translationOf(x.slug, lang)).slice(0, 8);
  const src = `nume-${lang}-${n.slug}`;
  return (
    <section className="stack content-page" lang={lang}>
      <JsonLd data={{
        "@context": "https://schema.org", "@type": "Article", headline: u.h1(n.name), description: intlNameDescription(n, lang),
        url: canonicalUrl(path), mainEntityOfPage: canonicalUrl(path), inLanguage: lang, about: { "@type": "Thing", name: u.cardAlt(n.name) },
        author: ORG, publisher: ORG, image: `${SITE_URL}/api/card?nume=${n.slug}`,
      }} />
      <Breadcrumbs home={{ name: u.home, path: localizedPath("/", locale) }} label={u.crumbsLabel} items={[{ name: u.hubCrumb, path: hub }, { name: n.name, path }]} />
      <article className="card prose">
        <div className="section-label" style={{ marginTop: 0 }}>{u.kindLabel[n.kind]}</div>
        <h1>{u.h1(n.name)}</h1>
        <div className="facts">
          <div><b>{u.factRegions}</b>{regions.length ? u.list(regions) : u.wholeCountry}</div>
          <div><b>{u.factVariants}</b>{n.variants.length ? n.variants.join(", ") : "—"}</div>
        </div>
        <p className="muted small">{u.readRo}: <span lang="ro"><Link href={`${HUB}/${n.slug}`} hrefLang="ro">{u.readRoLink(n.name)}</Link></span></p>
        <CtaSus src={src} label={u.ctaTop} note={u.ctaTopNote} />
        <h2>{u.origin}</h2>
        <p>{renderEm(t.meaning)}</p>
        <p>{u.kindText[n.kind]}</p>
        {t.note && <p className="prose-note">{renderEm(t.note)}</p>}
        {t.story?.length ? (<>
          <h2>{u.story(n.name)}</h2>
          {t.story.map((p) => <p key={p.slice(0, 50)}>{renderEm(p)}</p>)}
        </>) : null}
        <h2>{u.where}</h2>
        <p>{u.whereText(n.name, regions)}</p>
        <h2>{u.variants}</h2>
        {n.variants.length > 0 && <p>{u.variantsText(n.name, n.variants)}</p>}
        <p>{u.diacritics}</p>
        <h2>{u.abroadTitle(n.name)}</h2>
        <ul>{u.abroad.map((x) => <li key={x.slice(0, 40)}>{x}</li>)}</ul>
      </article>
      <EndingsBlock lang={lang} name={n.name} />
      {related.length > 0 && (
        <div className="card">
          <h2 style={{ marginTop: 0 }}>{u.related}</h2>
          <div className="chips">{related.map((r) => <Link key={r.slug} className="chip" href={localizedPath(`${HUB}/${r.slug}`, locale)}>{r.name}</Link>)}</div>
        </div>
      )}
      <CtaArbore src={src} title={u.ctaTitle(n.name)} text={u.ctaText} />
      <p className="muted small" style={{ textAlign: "center" }}><Link href={hub}>← {u.allNames}</Link></p>
    </section>
  );
}
