import { nameGate } from "@/lib/continut/prag";
import SiteSearch from "@/components/continut/SiteSearch";
import { ORG } from "@/lib/seo/organizatie";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { db } from "@/db";
import JsonLd from "@/components/JsonLd";
import Breadcrumbs from "@/components/continut/Breadcrumbs";
import LegaturiCluster from "@/components/continut/LegaturiCluster";
import CtaArbore, { CtaSus } from "@/components/continut/CtaArbore";
import HubSearch from "@/components/continut/HubSearch";
import Pager from "@/components/continut/Pager";
import { getEntry } from "@/lib/continut/colectii";
import { KIND_LABEL, getName, loadNames, nameText, relatedNames } from "@/lib/continut/nume";
import { nameProfile } from "@/lib/continut/nume-profil";
import { nameDescription, nameFaq, nameRecords, nameRegionGuides, nameTitle } from "@/lib/continut/nume-extra";
import { MIN_TREES } from "@/lib/continut/nume-statistici";
import { publicGrowthSettings, publicSurnameStat } from "@/lib/cache-public";
import { paginate, pageHref } from "@/lib/continut/paginare";
import { REGIONS } from "@/lib/continut/regiuni";
import { countyPath, isCapital, loadCounties } from "@/lib/continut/localitati";
import { genRegionPath, getGenRegion } from "@/lib/genealogie-regiuni";
import { canonicalUrl, publicPageMetadata } from "@/lib/page-metadata";
import { SITE_URL } from "@/lib/site-url";
import ShareCard from "@/components/continut/ShareCard";
import UntranslatedSection from "@/components/UntranslatedNote";
import { getLocale } from "@/i18n/server";
import { LANGUAGE_NAMES, localizedPath } from "@/i18n/locales";
import { langsOf, nameLangOf, nameLocales, namesIn, translationOf } from "@/lib/continut/nume-limbi";
import { IntlNamePage, IntlNamesHub, hubLocales, intlHubMetadata, intlNameMetadata } from "@/components/continut/NamePagesIntl";

/** Paginile /nume (hubul) și /nume/<slug>; le folosesc și variantele gata făcute din app/(public)/pub/[v]/nume. */
const HUB = {
  path: "/nume",
  title: "Nume de familie românești: ce înseamnă și de unde vin | Cartea Neamului",
  description: "Originea, semnificația și răspândirea numelor de familie românești, de la Pop și Popescu la Todea, cu sfaturi de căutare în arhive.",
};

export async function namesHubMetadata(page: number): Promise<Metadata> {
  // /en/nume…: hubul numelor traduse (src/components/continut/NamePagesIntl.tsx).
  const locale = await getLocale();
  const lang = nameLangOf(locale);
  if (lang && page <= 1 && namesIn(lang).length) return intlHubMetadata(lang, locale);
  const pages = paginate(loadNames(), page).pages;
  if (page > pages) notFound();
  if (page <= 1) return publicPageMetadata({ ...HUB, locale, locales: hubLocales() });
  return publicPageMetadata({ path: pageHref(HUB.path, page), title: HUB.title.replace(" | ", ` – pagina ${page} | `), description: `${HUB.description} Pagina ${page} din ${pages}.` });
}

export async function NamesHub({ page }: { page: number }) {
  const locale = await getLocale();
  const lang = nameLangOf(locale);
  if (lang && page <= 1 && namesIn(lang).length) return <IntlNamesHub lang={lang} locale={locale} />;
  const all = loadNames();
  const p = paginate(all, page);
  if (p.outOfRange) notFound();
  const letters = [...new Set(p.items.map((n) => n.name[0].toUpperCase()))];
  // Doar paginile în română au nota „încă netradusă” (cele traduse au ieșit mai sus).
  return (
    <UntranslatedSection><section className="stack content-page" lang="ro">
      <JsonLd data={{
        "@context": "https://schema.org", "@type": "CollectionPage", name: "Nume de familie românești", description: HUB.description,
        url: canonicalUrl(pageHref(HUB.path, p.page)), inLanguage: "ro", isPartOf: { "@type": "WebSite", name: "Cartea Neamului", url: SITE_URL },
        mainEntity: { "@type": "ItemList", numberOfItems: all.length, itemListElement: p.items.map((n, i) => ({ "@type": "ListItem", position: (p.page - 1) * 60 + i + 1, url: canonicalUrl(`/nume/${n.slug}`), name: n.name })) },
      }} />
      <Breadcrumbs items={[{ name: "Nume de familie", path: HUB.path }]} />
      <div className="card">
        <h1 style={{ marginTop: 0 }}>Nume de familie românești</h1>
        <p>De unde vin numele noastre de familie, ce înseamnă, unde sunt mai des întâlnite și cum le cauți în arhive. Multe s-au născut din prenumele unui strămoș, dintr-o meserie, dintr-o poreclă sau din locul de unde a venit familia.</p>
        <p className="muted" style={{ marginBottom: 0 }}>{all.length} de nume · vezi și <Link href="/ghid/nume-schimbate-si-variante">variantele de scriere în acte</Link>, <Link href="/glosar/patronimic">patronimicul</Link>, <Link href="/localitati">arhivele pe județe</Link>{hubLocales().some((l) => l === "en-GB") && <> · <Link href={localizedPath(HUB.path, "en-GB")} hrefLang="en" lang="en">Romanian surnames in English</Link></>}</p>
        <SiteSearch placeholder="Caută un nume de familie" />
        <CtaSus src="nume" />
      </div>
      <HubSearch items={all.map((n) => ({ href: `/nume/${n.slug}`, title: n.name, text: n.variants.join(", ") }))} label="Caută un nume" placeholder="Caută un nume de familie…">
        <div className="card">
          {letters.map((l) => (
            <div key={l}>
              <h2 style={{ margin: "14px 0 6px" }}>{l}</h2>
              <ul className="hub-list hub-cols">
                {p.items.filter((n) => n.name[0].toUpperCase() === l).map((n) => <li key={n.slug}><Link href={`/nume/${n.slug}`}>{n.name}</Link></li>)}
              </ul>
            </div>
          ))}
        </div>
        <Pager base={HUB.path} page={p.page} pages={p.pages} />
      </HubSearch>
      <CtaArbore src="nume" />
    </section></UntranslatedSection>
  );
}


export async function nameMetadata(slug: string): Promise<Metadata> {
  const n = getName(slug);
  if (!n) notFound();
  // În limba paginii, dacă numele e tradus în ea (/en/nume/popescu); altfel pagina românească, cu hreflang spre traduceri.
  const locale = await getLocale();
  const lang = nameLangOf(locale);
  const t = lang ? translationOf(n.slug, lang) : null;
  if (lang && t) return intlNameMetadata(n, t, lang, locale);
  const meta = publicPageMetadata({ path: `/nume/${n.slug}`, title: nameTitle(n), description: nameDescription(n), image: { url: `/api/card?nume=${n.slug}`, alt: `Numele de familie ${n.name}` }, locale, locales: nameLocales(langsOf(n.slug)) });
  // Sub pragul de conținut propriu: deschisă oamenilor, dar nu în Google (src/lib/continut/prag.ts).
  return nameGate(n) ? { ...meta, robots: { index: false, follow: true } } : meta;
}

export async function NamePage({ slug }: { slug: string }) {
  const n = getName(slug);
  if (!n) notFound();
  const locale = await getLocale();
  const lang = nameLangOf(locale);
  const tr = lang ? translationOf(n.slug, lang) : null;
  if (lang && tr) return <IntlNamePage n={n} t={tr} lang={lang} locale={locale} />;
  const t = nameText(n);
  const other = langsOf(n.slug);
  const [stat, growth] = await Promise.all([publicSurnameStat(n.name), publicGrowthSettings()]);
  const related = relatedNames(n);
  const guides = [...new Set([...nameRegionGuides(n), ...t.guides])].slice(0, 5).map((g) => getEntry("ghid", g)).filter((g) => !!g);
  const faq = nameFaq(n);
  const path = `/nume/${n.slug}`;
  // Doar paginile în română au nota „încă netradusă” (cele traduse au ieșit mai sus).
  return (
    <UntranslatedSection><section className="stack content-page" lang="ro">
      <JsonLd data={{
        "@context": "https://schema.org", "@type": "Article", headline: `Numele de familie ${n.name}`, description: nameDescription(n),
        url: canonicalUrl(path), mainEntityOfPage: canonicalUrl(path), inLanguage: "ro", about: { "@type": "Thing", name: `${n.name} (nume de familie)` },
        author: ORG, publisher: ORG,
        image: `${SITE_URL}/api/card?nume=${n.slug}`,
      }} />
      <JsonLd data={{ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) }} />
      <Breadcrumbs items={[{ name: "Nume de familie", path: "/nume" }, { name: n.name, path }]} />
      <article className="card prose">
        <div className="section-label" style={{ marginTop: 0 }}>{KIND_LABEL[n.kind]}</div>
        <h1>Numele de familie {n.name}</h1>
        <div className="facts">
          <div><b>Regiuni</b>{n.regions.length ? <RegionLinks regions={n.regions} /> : "toată țara"}</div>
          <div><b>Se mai scrie</b>{n.variants.length ? n.variants.join(", ") : "—"}</div>
          {stat && <div><b>În Cartea Neamului</b>peste {stat.personsAtLeast} de persoane, în {stat.trees} arbori</div>}
        </div>
        <CtaSus src={`nume-${n.slug}`} label={`Începe arborele familiei ${n.name}`} />
        {other.length > 0 && <p className="muted small">Pagina și în: {other.map((l, i) => { const loc = l === "en" ? "en-GB" : l; return <span key={l}>{i ? ", " : ""}<Link href={localizedPath(path, loc)} hrefLang={l} lang={l}>{LANGUAGE_NAMES[loc].replace(/ \(.*\)$/, "")}</Link></span>; })}</p>}
        <h2>Originea și semnificația</h2>
        <p>{renderEm(t.origin)}</p>
        <p>{t.kindText}</p>
        {t.note && <p className="prose-note">{renderEm(t.note)}</p>}
        {n.story?.length ? (<>
          <h2>Povestea numelui {n.name}</h2>
          {n.story.map((p) => <p key={p.slice(0, 50)}>{renderEm(p)}</p>)}
        </>) : null}
        <h2>Ce spun datele despre numele {n.name}</h2>
        {nameProfile(n).map((p) => <p key={p.slice(0, 50)}>{renderEm(p)}</p>)}
        <h2>Unde e mai des întâlnit</h2>
        <p>{t.where}</p>
        <WhereLinks regions={n.regions} />
        {n.variants.length > 0 && (
          <>
            <h2>Variante de scriere</h2>
            <p>În acte și în bazele de date, numele {n.name} poate apărea și ca: {n.variants.map((v, i) => <span key={v}>{i ? ", " : ""}<b>{v}</b></span>)}. Caută și forma fără diacritice; vezi <Link href="/ghid/nume-schimbate-si-variante">de ce se scriu numele diferit</Link>.</p>
          </>
        )}
        <h2>În ce acte apare de obicei</h2>
        {nameRecords(n).map((r) => <p key={r}>{r}</p>)}
        <h2>Cum cauți familia {n.name} în arhive</h2>
        {t.civil.map((c) => <p key={c}>{c}</p>)}
        <ul>{t.tips.map((x) => <li key={x}>{renderEm(x)}</li>)}</ul>
        <h2>Întrebări frecvente despre numele {n.name}</h2>
        {faq.map((f) => <details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>)}
        {stat && <p className="muted small">Cifra din Cartea Neamului e un total anonim al arborilor de pe platformă, arătat doar de la {MIN_TREES} arbori în sus, fără nicio dată despre o persoană anume.</p>}
      </article>
      {guides.length > 0 && (
        <div className="card">
          <h2 style={{ marginTop: 0 }}>Ghiduri utile</h2>
          <ul className="hub-list">{guides.map((g) => <li key={g!.path}><Link href={g!.path}>{g!.title}</Link> <span className="muted">{g!.description}</span></li>)}</ul>
        </div>
      )}
      {related.length > 0 && (
        <div className="card">
          <h2 style={{ marginTop: 0 }}>Nume înrudite</h2>
          <div className="chips">{related.map((r) => <Link key={r.slug} className="chip" href={`/nume/${r.slug}`}>{r.name}</Link>)}</div>
        </div>
      )}
      {growth.shareCards && <ShareCard url={canonicalUrl(path)} image={`/api/card?nume=${n.slug}`} campaign="card-nume"
        text={`Știai de unde vine numele ${n.name}? Uite ce înseamnă și unde găsești actele familiei:`} />}
      <LegaturiCluster kind="nume" />
      <CtaArbore src={`nume-${n.slug}`} title={`Începe arborele familiei ${n.name}`} text="Primele 7 zile sunt gratuite, fără card. Adaugi părinții și bunicii, iar rudele pot completa ce știu ele." />
      <p className="muted small" style={{ textAlign: "center" }}><Link href="/nume">← Toate numele de familie</Link></p>
    </section></UntranslatedSection>
  );
}

/** *cuvânt* → cursiv, ca în fișierul de date. */
function renderEm(s: string) {
  return s.split(/(\*[^*]+\*)/g).map((part, i) => (part.startsWith("*") && part.endsWith("*") && part.length > 2 ? <i key={i}>{part.slice(1, -1)}</i> : part));
}

/** Regiunile unui nume, fiecare cu legătură spre ghidul regiunii (/genealogie/regiune/<slug>). */
function RegionLinks({ regions }: { regions: (keyof typeof REGIONS)[] }) {
  return <>{regions.map((r, i) => {
    const g = getGenRegion(r);
    return <span key={r}>{i ? ", " : ""}{g ? <Link href={genRegionPath(g)}>{REGIONS[r].name}</Link> : REGIONS[r].name}</span>;
  })}</>;
}

/** Unde cauți mai departe: ghidul fiecărei regiuni și pagina fiecărui județ din ele (arhiva, registrele, localitățile). */
function WhereLinks({ regions }: { regions: (keyof typeof REGIONS)[] }) {
  if (!regions.length) return <p>Vezi <Link href="/genealogie">genealogia pe regiuni, județe și orașe</Link> ca să afli unde sunt actele locului din care se trage familia ta.</p>;
  const counties = loadCounties().filter((c) => c.regions.some((r) => regions.includes(r)));
  return (
    <>
      <p>Cum se caută strămoșii în fiecare regiune: <RegionLinks regions={regions} />. Arhiva și registrele fiecărui județ din aceste regiuni sunt pe pagina județului:</p>
      <div className="chips">{counties.map((c) => <Link key={c.slug} className="chip" href={countyPath(c)}>{isCapital(c) ? "București" : c.name}</Link>)}</div>
    </>
  );
}
