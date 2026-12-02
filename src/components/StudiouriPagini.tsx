import Link from "next/link";
import { canonicalUrl, webPageJsonLd } from "@/lib/page-metadata";
import { SITE_URL } from "@/lib/site-url";
import { DESIGN_PATH_STUDIO, STORY_PATH, ZONE_PATH, videoLd, HUB_TEXT, SECTOR5, SECTOR5_FAQ, SECTOR5_IMAGES, SECTOR5_PATH, SECTOR5_TEXT, SECTOR5_VIDEOS, STUDIO_CONSENT, STUDIO_HUB, STUDIO_KINDS, sector5JsonLd, type StudioImg, type StudioVideo } from "@/lib/studiouri";
import StudioForm from "@/components/StudioForm";
import type { StudioArticle } from "@/lib/studiouri-articole";

/** Paginile studiourilor partenere (Daniel, 02.12.2026), doar în română: Sector 5 (Etapa 1) și rețeaua din țară (Etapa 2). */

function Gallery({ images }: { images: StudioImg[] }) {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: 14 }}>
      {images.map((img) => (
        <figure key={img.src} style={{ margin: 0 }}>
          <a href={img.src} target="_blank" rel="noopener">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={img.src} width={img.width} height={img.height} alt={img.alt} loading="lazy" decoding="async"
              style={{ width: "100%", height: 280, objectFit: "cover", borderRadius: 8, display: "block" }} />
          </a>
          <figcaption className="muted" style={{ fontSize: 14, marginTop: 6 }}>{img.caption}</figcaption>
        </figure>
      ))}
    </div>
  );
}

/** Videourile: fără sunet, nu se încarcă până nu apasă omul (preload="none"), ca pagina să rămână rapidă. */
function Videos({ videos }: { videos: StudioVideo[] }) {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 14, alignItems: "start" }}>
      {videos.map((v) => (
        <figure key={v.src} style={{ margin: 0 }}>
          <video controls muted playsInline preload="none" poster={v.poster} width={v.width} height={v.height} title={v.title}
            style={{ width: "100%", height: "auto", aspectRatio: "9 / 16", objectFit: "cover", borderRadius: 8, background: "#0b1020", display: "block" }}>
            <source src={v.src} type="video/mp4" />
          </video>
          <figcaption className="muted" style={{ fontSize: 14, marginTop: 6 }}>{v.caption}</figcaption>
        </figure>
      ))}
    </div>
  );
}

const crumbs = (items: { href?: string; label: string }[]) => (
  <nav aria-label="Firul paginii" className="muted" style={{ fontSize: 14 }}>
    {items.map((c, i) => (
      <span key={c.label}>{i > 0 && " › "}{c.href ? <Link href={c.href}>{c.label}</Link> : c.label}</span>
    ))}
  </nav>
);

export function Sector5Page() {
  const t = SECTOR5_TEXT;
  const page = webPageJsonLd({ path: SECTOR5_PATH, title: t.h1, description: t.metaDescription, crumb: "Sector 5 Sânnicolau Mare", locale: "ro" });
  const graph = page["@graph"] as Record<string, unknown>[];
  const studio = sector5JsonLd(SITE_URL)["@graph"];
  const ld = { "@context": "https://schema.org", "@graph": [{ ...graph[0], about: { "@id": `${SITE_URL}${SECTOR5_PATH}#studio` }, image: SECTOR5_IMAGES.slice(0, 4).map((i) => canonicalUrl(i.src)) }, ...graph.slice(1), ...studio] };
  const mapQuery = encodeURIComponent(`${SECTOR5.street}, ${SECTOR5.city}, ${SECTOR5.county}`);
  return (
    <section className="stack" style={{ maxWidth: 920, margin: "0 auto" }} data-cat-view="studio:sector-5">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      {crumbs([{ href: "/", label: "Acasă" }, { href: STUDIO_HUB, label: "Studiouri partenere" }, { label: "Sector 5, Sânnicolau Mare" }])}
      <div className="card">
        <div className="section-label" style={{ marginTop: 0 }}>{t.label}</div>
        <h1>{t.h1}</h1>
        {t.intro.map((p) => <p key={p}>{p}</p>)}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={SECTOR5_IMAGES[1].src} width={SECTOR5_IMAGES[1].width} height={SECTOR5_IMAGES[1].height} alt={SECTOR5_IMAGES[1].alt} fetchPriority="high"
          style={{ width: "100%", height: "auto", maxHeight: 560, objectFit: "cover", borderRadius: 10, display: "block" }} />
      </div>
      <div className="card">
        <h2 style={{ marginTop: 0 }}>{t.forWhoTitle}</h2>
        <ul>{t.forWho.map((li) => <li key={li}>{li}</li>)}</ul>
      </div>
      <div className="card">
        <h2 style={{ marginTop: 0 }}>{t.journeyTitle}</h2>
        {t.journey.map((p) => <p key={p}>{p}</p>)}
        <h3>{t.stepsTitle}</h3>
        <ol>{t.steps.map((li) => <li key={li}>{li}</li>)}</ol>
        <p style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
          <Link className="btn primary" href="/intrare?mod=cont-nou&src=sector-5">{t.ctaTree} →</Link>
          <Link className="btn" href="/produse#planuri">{t.ctaPlans}</Link>
        </p>
      </div>
      <div className="card">
        <h2 style={{ marginTop: 0 }}>{t.benefitTitle}</h2>
        <p style={{ marginBottom: 0 }}>{t.benefit}</p>
      </div>
      <div className="card">
        <h2 style={{ marginTop: 0 }}>{t.galleryTitle}</h2>
        <Gallery images={SECTOR5_IMAGES} />
      </div>
      <div className="card">
        <h2 style={{ marginTop: 0 }}>{t.videosTitle}</h2>
        <p className="muted">{t.videosNote}</p>
        <Videos videos={SECTOR5_VIDEOS} />
      </div>
      <div className="card">
        <h2 style={{ marginTop: 0 }}>{t.visitTitle}</h2>
        <p>
          <b>{SECTOR5.name}</b>, {SECTOR5.street}, {SECTOR5.city}, județul {SECTOR5.county}<br />
          Telefon: <a href={`tel:${SECTOR5.phoneIntl}`} data-cat-ev="outbound" data-cat-ref="studio:sector-5" data-cat-pl="telefon">{SECTOR5.phone}</a> · Site: <a href={SECTOR5.site} target="_blank" rel="noopener" data-cat-ev="outbound" data-cat-ref="studio:sector-5" data-cat-pl="site">sector5nava.ro</a> ·{" "}
          <a href={`https://www.google.com/maps/search/?api=1&query=${mapQuery}`} target="_blank" rel="noopener" data-cat-ev="outbound" data-cat-ref="studio:sector-5" data-cat-pl="harta">Vezi pe hartă</a>
        </p>
        <p className="muted" style={{ marginBottom: 0 }}>{t.visitNote}</p>
        <p className="muted" style={{ fontSize: 14, marginBottom: 0 }}>
          Design: <a href={SECTOR5.designBy.url} target="_blank" rel="nofollow noopener">{SECTOR5.designBy.name}</a>
        </p>
      </div>
      <div className="card">
        <h2 style={{ marginTop: 0 }}>Întrebări frecvente</h2>
        {SECTOR5_FAQ.map((f) => (
          <div key={f.q}>
            <h3 style={{ fontSize: 17, marginBottom: 4 }}>{f.q}</h3>
            <p style={{ marginTop: 0 }}>{f.a}</p>
          </div>
        ))}
      </div>
      <div className="card">
        <h2 style={{ marginTop: 0 }}>{t.networkTitle}</h2>
        <p>{t.networkText}</p>
        <p style={{ display: "flex", flexWrap: "wrap", gap: 10, marginBottom: 0 }}>
          <Link className="btn" href={STUDIO_HUB}>{t.networkCta} →</Link>
          <Link className="btn" href={ZONE_PATH}>{t.zoneCta}</Link>
          <Link className="btn" href={DESIGN_PATH_STUDIO}>{t.designCta}</Link>
          <Link className="btn" href={STORY_PATH}>{t.storyCta}</Link>
        </p>
      </div>
    </section>
  );
}

export function StudiosHubPage({ kind }: { kind?: string }) {
  const t = HUB_TEXT;
  const ld = webPageJsonLd({ path: STUDIO_HUB, title: t.h1, description: t.metaDescription, crumb: "Studiouri partenere", locale: "ro" });
  const concept = SECTOR5_VIDEOS.filter((v) => v.src.includes("concept"));
  (ld["@graph"] as Record<string, unknown>[]).push(...concept.map((v) => videoLd(SITE_URL, v)));
  return (
    <section className="stack" style={{ maxWidth: 920, margin: "0 auto" }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      {crumbs([{ href: "/", label: "Acasă" }, { label: "Studiouri partenere" }])}
      <div className="card">
        <div className="section-label" style={{ marginTop: 0 }}>{t.label}</div>
        <h1>{t.h1}</h1>
        {t.intro.map((p) => <p key={p}>{p}</p>)}
      </div>
      <div className="card">
        <h2 style={{ marginTop: 0 }}>{t.listTitle}</h2>
        <Link href={SECTOR5_PATH} style={{ display: "grid", gridTemplateColumns: "minmax(110px, 160px) 1fr", gap: 14, alignItems: "center", textDecoration: "none", color: "inherit" }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={SECTOR5_IMAGES[0].src} width={SECTOR5_IMAGES[0].width} height={SECTOR5_IMAGES[0].height} alt={SECTOR5_IMAGES[0].alt} loading="lazy"
            style={{ width: "100%", height: 150, objectFit: "cover", borderRadius: 8 }} />
          <span>
            <b style={{ fontSize: 18 }}>Sector 5, Sânnicolau Mare (Timiș)</b><br />
            <span className="muted">Navă spațială pentru poze de familie, de absolvire și de grup. Primul studio partener.</span><br />
            <span style={{ textDecoration: "underline" }}>Vezi studioul →</span>
          </span>
        </Link>
      </div>
      <div className="card">
        <h2 style={{ marginTop: 0 }}>Pe zone</h2>
        <ul style={{ marginTop: 0 }}>
          <li><Link href={ZONE_PATH}>Studio foto tematic în zona Timișoara–Arad</Link>: Sector 5 Sânnicolau Mare, pentru familiile și școlile din Banat.</li>
          <li><Link href={DESIGN_PATH_STUDIO}>Design tematic pentru spații de joacă și studiouri foto</Link>, în toată România.</li>
        </ul>
        <h2>{t.whyTitle}</h2>
        <ul>{t.why.map((li) => <li key={li}>{li}</li>)}</ul>
        <p className="muted" style={{ marginBottom: 0 }}>{t.whyNote}</p>
      </div>
      <div className="card" id="design-tematic">
        <h2 style={{ marginTop: 0 }}>{t.designTitle}</h2>
        {t.design.map((p) => <p key={p}>{p}</p>)}
        <h3>{t.designStepsTitle}</h3>
        <ol>{t.designSteps.map((s) => <li key={s.t}><b>{s.t}.</b> {s.d}</li>)}</ol>
        <p className="muted">{t.designVideoNote}</p>
        <Videos videos={concept} />
      </div>
      <div className="card" id="formular">
        <h2 style={{ marginTop: 0 }}>{t.formTitle}</h2>
        <p>{t.formIntro}</p>
        <StudioForm kinds={Object.entries(STUDIO_KINDS)} consent={STUDIO_CONSENT} defaultKind={kind} />
        <p className="muted" style={{ marginBottom: 0 }}>
          Folosim datele doar ca să-ți răspundem; nu le dăm nimănui. Detalii în <Link href="/confidentialitate">Politica de confidențialitate</Link>.
        </p>
      </div>
    </section>
  );
}

/** Cardul „Studiouri partenere” de sub magazin (/produse), doar în română: pozele de la Sector 5 și legătura spre rețea. */
export function StudiosProductCard() {
  const img = SECTOR5_IMAGES[1];
  return (
    <section className="stack" style={{ maxWidth: 1100, margin: "24px auto 0", padding: "0 16px" }} aria-labelledby="produse-studiouri">
      <div className="card" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 18, alignItems: "center" }}>
        <Link href={SECTOR5_PATH} aria-label="Vezi studioul Sector 5">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={img.src} width={img.width} height={img.height} alt={img.alt} loading="lazy" decoding="async"
            style={{ width: "100%", height: 260, objectFit: "cover", borderRadius: 8, display: "block" }} />
        </Link>
        <div>
          <div className="section-label" style={{ marginTop: 0 }}>Studiouri partenere</div>
          <h2 id="produse-studiouri" style={{ marginTop: 4 }}>Locuri pentru amintiri de familie</h2>
          <p>Studiouri și spații tematice unde familiile își fac poze împreună, păstrate apoi în arborele familiei. Familiile care vin la un studio partener primesc acolo un cod de reducere pentru primul an.</p>
          <p style={{ display: "flex", flexWrap: "wrap", gap: 10, marginBottom: 0 }}>
            <Link className="btn primary" href={SECTOR5_PATH}>Sector 5, Sânnicolau Mare →</Link>
            <Link className="btn" href={STUDIO_HUB}>Studiouri partenere și design tematic</Link>
          </p>
        </div>
      </div>
    </section>
  );
}

/** Paginile SEO ale studiourilor (zona Timișoara–Arad, design tematic): text bogat, poze, videouri, întrebări, VideoObject + FAQ. */
export function StudioArticlePage({ a }: { a: StudioArticle }) {
  const page = webPageJsonLd({ path: a.path, title: a.h1, description: a.metaDescription, crumb: a.crumb, locale: "ro" });
  const graph = page["@graph"] as Record<string, unknown>[];
  const ld = {
    "@context": "https://schema.org",
    "@graph": [
      { ...graph[0], about: { "@id": `${SITE_URL}${SECTOR5_PATH}#studio` }, image: [a.hero, ...a.images].map((i) => canonicalUrl(i.src)) }, ...graph.slice(1),
      ...a.videos.map((v) => videoLd(SITE_URL, v)),
      { "@type": "FAQPage", mainEntity: a.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
    ],
  };
  return (
    <section className="stack" style={{ maxWidth: 920, margin: "0 auto" }} data-cat-view={a.path === DESIGN_PATH_STUDIO ? "serviciu:design-tematic" : "studio:sector-5"}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      {crumbs([{ href: "/", label: "Acasă" }, { href: STUDIO_HUB, label: "Studiouri partenere" }, { label: a.crumb }])}
      <div className="card">
        <div className="section-label" style={{ marginTop: 0 }}>{a.label}</div>
        <h1>{a.h1}</h1>
        {a.lead.map((p) => <p key={p}>{p}</p>)}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={a.hero.src} width={a.hero.width} height={a.hero.height} alt={a.hero.alt} fetchPriority="high"
          style={{ width: "100%", height: "auto", maxHeight: 560, objectFit: "cover", borderRadius: 10, display: "block" }} />
      </div>
      {a.sections.map((sec) => (
        <div className="card" key={sec.h2}>
          <h2 style={{ marginTop: 0 }}>{sec.h2}</h2>
          {sec.paras?.map((p) => <p key={p}>{p}</p>)}
          {sec.list && <ul>{sec.list.map((li) => <li key={li}>{li}</li>)}</ul>}
          {sec.links && <ul style={{ marginBottom: 0 }}>{sec.links.map((l) => <li key={l.href}><Link href={l.href}>{l.label}</Link></li>)}</ul>}
        </div>
      ))}
      <div className="card">
        <h2 style={{ marginTop: 0 }}>Din Sector 5 Sânnicolau Mare</h2>
        <Gallery images={a.images} />
        {a.videos.length > 0 && <div style={{ marginTop: 16 }}><Videos videos={a.videos} /></div>}
      </div>
      <div className="card">
        <h2 style={{ marginTop: 0 }}>Întrebări frecvente</h2>
        {a.faq.map((f) => (
          <div key={f.q}>
            <h3 style={{ fontSize: 17, marginBottom: 4 }}>{f.q}</h3>
            <p style={{ marginTop: 0 }}>{f.a}</p>
          </div>
        ))}
        <p style={{ display: "flex", flexWrap: "wrap", gap: 10, marginBottom: 0 }}>
          {a.cta.map((c, i) => <Link key={c.href} className={i === 0 ? "btn primary" : "btn"} href={c.href}>{c.label}</Link>)}
        </p>
      </div>
    </section>
  );
}
