import Link from "next/link";
import { unstable_cache } from "next/cache";
import type { Metadata } from "next";
import { db } from "@/db";
import Breadcrumbs from "@/components/continut/Breadcrumbs";
import JsonLd from "@/components/JsonLd";
import { getLocale } from "@/i18n/server";
import { dirOf, localizedPath } from "@/i18n/locales";
import { DEFAULT_SETTINGS, PLANS_TAG, planSettings } from "@/lib/plans";
import { HOME_LABEL, publicPageMetadata } from "@/lib/page-metadata";
import { HUB_PATH, hubContent } from "@/lib/seo/ghid-comparatie";
import { DESIGN_PATH } from "@/components/DesignBy";
import { AEO3_UPDATED, aeoContent, aeoJsonLd, aeoPath, type AeoKind } from "@/lib/seo/aeo-pagini";

const cachedPlans = unstable_cache(() => planSettings(db), ["plan-settings"], { tags: [PLANS_TAG], revalidate: 600 });
const settings = () => cachedPlans().catch(() => DEFAULT_SETTINGS);

export async function paginaAeoMetadata(kind: AeoKind): Promise<Metadata> {
  const [locale, s] = await Promise.all([getLocale(), settings()]);
  const c = aeoContent(kind, locale, s);
  return publicPageMetadata({ path: aeoPath(kind), title: c.title, description: c.description, locale });
}

const slug = (s: string, i: number) => `q${i + 1}-${s.toLowerCase().normalize("NFKD").replace(/[^\p{L}\p{N}]+/gu, "-").replace(/^-|-$/g, "").slice(0, 40)}`;

/**
 * Paginile-răspuns AEO din etapa 3 (09.12.2026): /cel-mai-bun-site-arbore-genealogic și /despre. Răspunsul scurt sus,
 * întrebările ca H2 cu liste, tabelul (doar la comparație), întrebările frecvente (aceleași în FAQPage) și legătura spre ghid.
 */
export default async function PaginaAeo({ kind }: { kind: AeoKind }) {
  const [locale, s] = await Promise.all([getLocale(), settings()]);
  const c = aeoContent(kind, locale, s);
  const hub = hubContent(locale, s);
  const home = localizedPath("/", locale);
  const signup = `/intrare?mod=cont-nou&src=aeo-${kind}`;
  const heads = [...c.sections.map((x) => x.q), ...(c.table ? [c.table.q] : []), c.faqTitle];
  const date = new Date(`${AEO3_UPDATED}T00:00:00Z`).toLocaleDateString(locale, { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
  const other: AeoKind = kind === "despre" ? "alegere" : "despre";
  const otherC = aeoContent(other, locale, s);
  return (
    <section className="stack content-page" lang={locale} dir={dirOf(locale)}>
      <JsonLd data={aeoJsonLd(kind, locale, c)} />
      <Breadcrumbs home={{ name: HOME_LABEL[locale], path: home }} items={[{ name: c.nav, path: localizedPath(aeoPath(kind), locale) }]} />
      <article className="card prose">
        <h1>{c.h1}</h1>
        <p className="lead">{c.lead}</p>
        <p className="aeo-answer"><strong>{c.answer}</strong></p>
        <p className="cta-top">
          <Link className="btn primary" href={signup}>{c.cta} →</Link>
          <small className="muted">{c.ctaNote} · {c.updatedLabel} {date}</small>
        </p>
        <nav className="toc" aria-label={c.tocLabel}>
          <b>{c.tocLabel}</b>
          <ol>{heads.map((h, i) => <li key={h}><a href={`#${slug(h, i)}`}>{h}</a></li>)}</ol>
        </nav>
        {c.sections.map((sec, i) => (
          <div key={sec.q}>
            <h2 id={slug(sec.q, i)}>{sec.q}</h2>
            {sec.p && <p>{sec.p}</p>}
            <ul>{sec.items.map((it) => <li key={it}>{it}</li>)}</ul>
          </div>
        ))}
        {c.table && (
          <>
            <h2 id={slug(c.table.q, c.sections.length)}>{c.table.q}</h2>
            <p>{c.table.intro}</p>
            <div className="ah-table-wrap">
              <table className="plain aeo-table">
                <caption className="sr-only">{c.table.q}</caption>
                <thead><tr>{c.table.head.map((h) => <th key={h} scope="col">{h}</th>)}</tr></thead>
                <tbody>{c.table.rows.map((r) => <tr key={r[0]}><th scope="row">{r[0]}</th>{r.slice(1).map((x, j) => <td key={j}>{x}</td>)}</tr>)}</tbody>
              </table>
            </div>
            <p><strong>{c.table.verdict}</strong></p>
          </>
        )}
        <h2 id={slug(c.faqTitle, heads.length - 1)}>{c.faqTitle}</h2>
        {c.faq.map((f) => (
          <div key={f.q}>
            <h3>{f.q}</h3>
            <p>{f.a}</p>
          </div>
        ))}
        <p className="aeo-link">
          <Link href={localizedPath(HUB_PATH, locale)}>{hub.nav} →</Link><br />
          <Link href={localizedPath(aeoPath(other), locale)}>{otherC.nav} →</Link>
          {/* Pagina mărcii (Design by Cartea Neamului), legată din text, nu doar din subsol (raportul de legături, 09.12.2026). */}
          {kind === "despre" && (locale === "ro" || locale === "en-GB" || locale === "en-US") && <><br /><Link href={localizedPath(DESIGN_PATH, locale)}>Design by Cartea Neamului →</Link></>}
        </p>
      </article>
      <div className="card cta-card">
        <h2 style={{ marginTop: 0 }}>{c.cta}</h2>
        <p>{c.ctaNote}</p>
        <Link className="btn primary" href={signup}>{c.cta} →</Link>
      </div>
    </section>
  );
}
