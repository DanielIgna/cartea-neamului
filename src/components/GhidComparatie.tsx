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
import { HUB_PATH, HUB_UPDATED, hubContent, hubJsonLd } from "@/lib/seo/ghid-comparatie";

const cachedPlans = unstable_cache(() => planSettings(db), ["plan-settings"], { tags: [PLANS_TAG], revalidate: 600 });
const settings = () => cachedPlans().catch(() => DEFAULT_SETTINGS);

export async function ghidComparatieMetadata(): Promise<Metadata> {
  const [locale, s] = await Promise.all([getLocale(), settings()]);
  const c = hubContent(locale, s);
  return publicPageMetadata({ path: HUB_PATH, title: c.title, description: c.description, locale });
}

const slug = (s: string, i: number) => `q${i + 1}-${s.toLowerCase().normalize("NFKD").replace(/[^\p{L}\p{N}]+/gu, "-").replace(/^-|-$/g, "").slice(0, 40)}`;

/**
 * „Ghid și comparație” (/arbore-genealogic-online, 09.12.2026): răspunsul scurt de citat sus, întrebările ca titluri H2 cu liste,
 * tabelul „arbore de mână vs. Basic”, întrebările frecvente (aceleași în FAQPage) și îndemnul. Text în src/lib/seo/ghid-comparatie*.
 */
export default async function GhidComparatie() {
  const [locale, s] = await Promise.all([getLocale(), settings()]);
  const c = hubContent(locale, s);
  const home = localizedPath("/", locale);
  const signup = `/intrare?mod=cont-nou&src=ghid-comparatie`;
  const heads = [...c.sections.map((x) => x.q), c.table.q, c.faqTitle];
  const date = new Date(`${HUB_UPDATED}T00:00:00Z`).toLocaleDateString(locale, { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
  return (
    <section className="stack content-page" lang={locale} dir={dirOf(locale)}>
      <JsonLd data={hubJsonLd(locale, s, c)} />
      <Breadcrumbs home={{ name: HOME_LABEL[locale], path: home }} items={[{ name: c.nav, path: localizedPath(HUB_PATH, locale) }]} />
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
        <h2 id={slug(c.table.q, c.sections.length)}>{c.table.q}</h2>
        <p>{c.table.intro}</p>
        <div className="ah-table-wrap">
          <table className="plain aeo-table">
            <caption className="sr-only">{c.table.q}</caption>
            <thead><tr><th scope="col">{c.table.colTopic}</th><th scope="col">{c.table.colHand}</th><th scope="col">{c.table.colApp}</th></tr></thead>
            <tbody>{c.table.rows.map((r) => <tr key={r[0]}><th scope="row">{r[0]}</th><td>{r[1]}</td><td>{r[2]}</td></tr>)}</tbody>
          </table>
        </div>
        <p><strong>{c.table.verdict}</strong></p>
        <h2 id={slug(c.faqTitle, c.sections.length + 1)}>{c.faqTitle}</h2>
        {c.faq.map((f) => (
          <div key={f.q}>
            <h3>{f.q}</h3>
            <p>{f.a}</p>
          </div>
        ))}
      </article>
      <div className="card cta-card">
        <h2 style={{ marginTop: 0 }}>{c.cta}</h2>
        <p>{c.ctaNote}</p>
        <Link className="btn primary" href={signup}>{c.cta} →</Link>
      </div>
    </section>
  );
}
