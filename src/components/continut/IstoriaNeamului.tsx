import Link from "next/link";
import type { Metadata } from "next";
import Breadcrumbs from "@/components/continut/Breadcrumbs";
import CtaArbore from "@/components/continut/CtaArbore";
import JsonLd from "@/components/JsonLd";
import Prose from "@/components/continut/Prose";
import { faqItems, type Block } from "@/lib/continut/markdown";
import { EPOCI, H1, LEAD, LEGATE, PATH, PRACTIC, REGIUNI, SEO, UPDATED, istoriaBlocks } from "@/lib/istorie/istoria-neamului";
import { canonicalUrl, publicPageMetadata } from "@/lib/page-metadata";
import { BYLINE, ORG } from "@/lib/seo/organizatie";

export const istoriaNeamuluiMetadata = (): Metadata => publicPageMetadata(SEO);

const day = (d: string) => new Date(`${d}T00:00:00Z`).toLocaleDateString("ro-RO", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

/** Textul, cu fiecare „### Ce înseamnă asta pentru arborele familiei tale” pus într-o casetă (până la următorul titlu). */
function WithBoxes({ blocks }: { blocks: Block[] }) {
  const parts: { box: boolean; blocks: Block[] }[] = [];
  for (const b of blocks) {
    const startsBox = b.t === "h3" && b.v === PRACTIC;
    const endsBox = b.t === "h2" || (b.t === "h3" && !startsBox);
    const last = parts.at(-1);
    if (startsBox) parts.push({ box: true, blocks: [b] });
    else if (!last || (last.box && endsBox)) parts.push({ box: false, blocks: [b] });
    else last.blocks.push(b);
  }
  return parts.map((p, i) => p.box
    ? <aside key={i} className="in-practic" aria-label={PRACTIC}><Prose blocks={p.blocks} /></aside>
    : <Prose key={i} blocks={p.blocks} />);
}

/** Exploratorul de regiuni: câte o regiune istorică, deschisă la clic (fără JavaScript, cu <details>). */
function Regiuni() {
  return (
    <div className="in-regiuni">
      {REGIUNI.map((r) => (
        <details key={r.slug} id={`regiune-${r.slug}`}>
          <summary><b>{r.nume}</b> <span className="muted small">{r.alteNume}</span></summary>
          <dl>
            <dt>De unde vine numele</dt><dd>{r.origine}</dd>
            <dt>Prima atestare</dt><dd>{r.atestare}</dd>
            <dt>Cine a stăpânit-o</dt><dd><ol>{r.stapaniri.map((s) => <li key={s}>{s}</li>)}</ol></dd>
            <dt>Limbile actelor</dt><dd>{r.acte}</dd>
          </dl>
          <p className="small">
            <Link href={r.pagina}>Cum îți cauți strămoșii în {r.nume.replace(/^Țara Românească: /, "")}</Link>
            {r.ghiduri.map((g) => <span key={g.href}> · <Link href={g.href}>{g.text}</Link></span>)}
          </p>
        </details>
      ))}
    </div>
  );
}

/** Pagina pilon /istoria-neamului (text în src/lib/istorie/istoria-neamului.ts). Aceeași pentru toți: fără conținut doar pentru cont. */
export default function IstoriaNeamului() {
  const { before, after } = istoriaBlocks();
  const all = [...before, ...after];
  const toc = all.filter((b) => b.t === "h2");
  const faq = faqItems(all);
  const url = canonicalUrl(PATH);
  return (
    <section className="stack content-page" lang="ro">
      <JsonLd data={{
        "@context": "https://schema.org", "@type": "Article", headline: H1, description: SEO.description, url, mainEntityOfPage: url,
        inLanguage: "ro", datePublished: UPDATED, dateModified: UPDATED, author: ORG, publisher: ORG,
        about: [{ "@type": "Thing", name: "Istoria românilor" }, { "@type": "Thing", name: "Limba română" }, { "@type": "Thing", name: "Creștinismul la români" }],
      }} />
      {faq.length >= 2 && <JsonLd data={{ "@context": "https://schema.org", "@type": "FAQPage", inLanguage: "ro", mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) }} />}
      <Breadcrumbs items={[{ name: "Istoria umanității", path: "/istoria-umanitatii" }, { name: "Istoria Neamului", path: PATH }]} />
      <article className="card prose">
        <div className="section-label" style={{ marginTop: 0 }}>Istoria Neamului</div>
        <h1>{H1}</h1>
        <p className="lead">{LEAD}</p>
        <p className="muted small">De {BYLINE} · actualizat la {day(UPDATED)}</p>
        <nav className="in-epoci" aria-label="Epocile">
          {EPOCI.map((e, i) => (
            <a key={e.id} href={`#${e.id}`}><span className="in-nr">{i + 1}</span><b>{e.nume}</b><span className="muted small">{e.ani}</span></a>
          ))}
        </nav>
        <nav className="toc" aria-label="Cuprins">
          <b>Cuprins</b>
          <ol>{toc.map((b) => "id" in b && <li key={b.id}><a href={`#${b.id}`}>{b.v}</a></li>)}</ol>
        </nav>
        <WithBoxes blocks={before} />
        <Regiuni />
        <WithBoxes blocks={after} />
      </article>
      <div className="card">
        <h2 style={{ marginTop: 0 }}>Mai departe</h2>
        <ul className="hub-list">{LEGATE.map((l) => <li key={l.href}><Link href={l.href}>{l.text}</Link></li>)}</ul>
      </div>
      <CtaArbore src="istoria-neamului" />
    </section>
  );
}
