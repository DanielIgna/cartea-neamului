import Link from "next/link";
import { digitalOfferExtras } from "@/lib/seo/oferta-digitala";
import { localizedPath, type Locale } from "@/i18n/locales";
import { webPageJsonLd, canonicalUrl } from "@/lib/page-metadata";
import { BUNDLE_PATH, BUNDLE_SIZES, CARD_CHOICES, CARD_TEXT, bundlePrice, cardChoiceLabel, type BundleSettings, type CardLang } from "@/lib/pachet-nunta";
import { Logo } from "@/components/Logo";
import { bundleText } from "@/lib/pachet-nunta-texte";
import PachetNuntaOferta from "@/components/PachetNuntaOferta";
import { FOTOGRAFI_PATH, SALI_PATH, STUDIO_HUB } from "@/lib/studiouri";

/**
 * Pagina „Pachet de nuntă – Darul mirilor pentru invitați” (02.12.2026): pentru miri (cum funcționează, ce primesc invitații,
 * prețuri, comanda fără cont) și pentru săli și fotografi (de ce să-l pună în ofertă, legătura de partener). Română și engleză.
 */
export default function PachetNunta({ locale, settings, open, error, partner, demoQr }: {
  locale: Locale; settings: BundleSettings; open: boolean; error?: string | null; partner?: { ref: string; name: string } | null;
  /** QR-ul cartonașului de exemplu (spre pagina pachetului), făcut pe server. */
  demoQr?: string;
}) {
  const t = bundleText(locale);
  const ro = locale === "ro";
  const own = (p: string) => (ro ? p : localizedPath(p, locale));
  const err = error && error in t.errors ? t.errors[error as keyof typeof t.errors] : null;
  const ld = webPageJsonLd({ path: BUNDLE_PATH, title: t.h1, description: t.metaDescription, crumb: t.crumb, locale });
  const graph = ld["@graph"] as Record<string, unknown>[];
  graph.push({
    "@type": "Product", name: t.crumb, description: t.metaDescription,
    // Google cere „image” la Înregistrările comercianților (Search Console, 07.12.2026): pozele reale din pagină.
    image: ["cartonas-pe-masa-de-nunta", "invitatul-scaneaza-codul-qr", "codul-trimis-pe-whatsapp"].map((f) => canonicalUrl(`/pachet-nunta/${f}.webp`)),
    sku: "pachet-nunta", brand: { "@type": "Brand", name: "Cartea Neamului" },
    offers: BUNDLE_SIZES.map((n) => {
      const p = bundlePrice(settings, n, locale);
      return { "@type": "Offer", name: t.codes.replace("{n}", String(n)), price: p.value.toFixed(2), priceCurrency: p.currency.toUpperCase(), availability: "https://schema.org/InStock", url: canonicalUrl(own(BUNDLE_PATH)), ...digitalOfferExtras(p.currency.toUpperCase()) };
    }),
  }, {
    "@type": "FAQPage", mainEntity: t.faq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
  });
  // Partenerii: pe română, formularul din pagina rețelei; în engleză, contactul.
  const partnerHref = (cine: "sala" | "fotograf") => (ro ? `${STUDIO_HUB}?cine=${cine}#formular` : own("/contact"));
  return (
    <section className="stack pn" style={{ maxWidth: 960, margin: "0 auto" }} data-cat-view="serviciu:pachet-nunta">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <div className="card pn-hero">
        {/* Ilustrații făcute de noi (cartonașul real pe masă, scanarea, WhatsApp), ca pagina să arate de la prima privire că e despre nuntă. */}
        <img className="pn-hero-img" src="/pachet-nunta/cartonas-pe-masa-de-nunta.webp" width={1600} height={750} alt={t.pics[0]} fetchPriority="high" />
        <div className="section-label">{t.label}</div>
        <h1>{t.h1}</h1>
        <p style={{ fontSize: 18 }}>{t.lead}</p>
        <p style={{ display: "flex", flexWrap: "wrap", gap: 10, alignItems: "center" }}>
          <a className="btn primary" href="#cumpara">{t.heroCta} →</a>
          <a className="btn" href="#oferta">{t.offer.title}</a>
          <span className="muted">{t.heroNote}</span>
        </p>
      </div>

      <div className="card">
        <h2 style={{ marginTop: 0 }}>{t.howTitle}</h2>
        <ol className="pn-steps">
          {t.how.map(([h, d]) => <li key={h}><b>{h}</b><span>{d}</span></li>)}
        </ol>
        <div className="pn-pics">
          <figure><img src="/pachet-nunta/invitatul-scaneaza-codul-qr.webp" width={1400} height={900} alt={t.pics[1]} loading="lazy" decoding="async" /><figcaption>{t.pics[1]}</figcaption></figure>
          <figure><img src="/pachet-nunta/codul-trimis-pe-whatsapp.webp" width={1400} height={900} alt={t.pics[2]} loading="lazy" decoding="async" /><figcaption>{t.pics[2]}</figcaption></figure>
        </div>
      </div>

      <div className="pn-two">
        <div className="card" style={{ margin: 0 }}>
          <h2 style={{ marginTop: 0 }}>{t.guestTitle}</h2>
          <ul style={{ marginBottom: 0 }}>{t.guestList.map((li) => <li key={li}>{li}</li>)}</ul>
        </div>
        <div className="card" style={{ margin: 0 }}>
          <h2 style={{ marginTop: 0 }}>{t.getTitle}</h2>
          <ul style={{ marginBottom: 0 }}>{t.getList.map((li) => <li key={li}>{li}</li>)}</ul>
        </div>
      </div>

      <DemoCard locale={locale} couple={t.fCouplePh} caption={t.demo} qr={demoQr} />

      <div className="card" id="cumpara">
        <h2 style={{ marginTop: 0 }}>{t.buyTitle}</h2>
        <p className="muted">{t.buyLead}</p>
        {partner && <p className="cc-ok">{t.fPartner.replace("{name}", partner.name)}</p>}
        {err && <p className="err" role="alert">{err}</p>}
        {!open ? <p>{t.fClosed} <Link href={own("/contact")}>→</Link></p> : (
          <form action="/api/pachet-nunta/start" method="post" className="form">
            <input type="hidden" name="locale" value={locale} />
            {partner && <input type="hidden" name="p" value={partner.ref} />}
            <fieldset className="pn-sizes">
              <legend>{t.fSize}</legend>
              {BUNDLE_SIZES.map((n) => {
                const p = bundlePrice(settings, n, locale);
                return (
                  <label key={n} className="pn-size">
                    <input type="radio" name="marime" value={n} defaultChecked={n === 50} required />
                    <span className="pn-size-box">
                      {n === 50 && <small className="pn-badge">{t.popular}</small>}
                      <b>{t.codes.replace("{n}", String(n))}</b>
                      <span className="pn-price">{p.label}</span>
                      <small className="muted">{t.perCode.replace("{price}", p.perCode)}</small>
                    </span>
                  </label>
                );
              })}
            </fieldset>
            <label>{t.fEmail}
              <input type="email" name="email" required maxLength={254} autoComplete="email" />
              <small className="muted">{t.fEmailHint}</small>
            </label>
            <div className="pn-two">
              <label>{t.fCouple}
                <input name="miri" maxLength={80} placeholder={t.fCouplePh} />
              </label>
              <label>{t.fDate}
                <input type="date" name="data" required />
                <small className="muted">{t.fDateHint}</small>
              </label>
            </div>
            <div className="pn-two">
              <label>{t.fLang}
                <select name="limba" defaultValue={ro ? "ro" : ["it", "es", "de", "fr"].includes(locale) ? `ro-${locale}` : "ro-en"}>
                  {CARD_CHOICES.map((c) => <option key={c} value={c}>{cardChoiceLabel(c)}</option>)}
                </select>
              </label>
              <label>{t.fMessage}
                <input name="mesaj" maxLength={160} placeholder={t.fMessagePh} />
              </label>
            </div>
            <label className="check">
              <input type="checkbox" name="acord" required />
              <span>{t.fConsent} <Link href={own("/termeni")}>↗</Link></span>
            </label>
            <div className="actions"><button className="btn primary">{t.fButton}</button></div>
            <p className="muted small" style={{ margin: 0 }}>{t.trust}</p>
          </form>
        )}
      </div>

      <div className="card" id="oferta">
        <h2 style={{ marginTop: 0 }}>{t.offer.title}</h2>
        <p>{t.offer.lead}</p>
        <PachetNuntaOferta t={t.offer} partner={partner?.ref ?? null} />
      </div>

      <div className="card" id="parteneri">
        <h2 style={{ marginTop: 0 }}>{t.partnersTitle}</h2>
        <p>{t.partnersLead}</p>
        <div className="pn-two">
          <div>
            <h3 style={{ marginTop: 0 }}>{t.hallsTitle}</h3>
            <ul>{t.halls.map((li) => <li key={li}>{li}</li>)}</ul>
            {ro && <p><Link href={SALI_PATH}>Colț foto de familie pentru săli de evenimente →</Link></p>}
            <Link className="btn" href={partnerHref("sala")}>{t.partnersCta}</Link>
          </div>
          <div>
            <h3 style={{ marginTop: 0 }}>{t.photoTitle}</h3>
            <ul>{t.photo.map((li) => <li key={li}>{li}</li>)}</ul>
            {ro && <p><Link href={FOTOGRAFI_PATH}>Fotografi de nunți, botezuri și familie →</Link></p>}
            <Link className="btn" href={partnerHref("fotograf")}>{t.partnersCta}</Link>
          </div>
        </div>
        <p><a className="btn primary" href="#oferta">{t.offer.title}</a></p>
        <p className="muted" style={{ marginBottom: 0 }}>{t.partnersHow} {ro && <Link href={own("/contact")}>{t.partnersContact}</Link>}</p>
      </div>

      <div className="card">
        <h2 style={{ marginTop: 0 }}>{t.faqTitle}</h2>
        {t.faq.map(([q, a]) => (
          <div key={q}>
            <h3 style={{ fontSize: 17, marginBottom: 4 }}>{q}</h3>
            <p style={{ marginTop: 0 }}>{a}</p>
          </div>
        ))}
        {ro ? (
          <p style={{ marginBottom: 0 }}>Mai multe idei: <Link href="/ghid/marturii-de-nunta">Mărturii de nuntă: idei de cadouri pentru nuntași</Link> · <Link href="/ghid/cadou-pentru-invitati-la-nunta">Cel mai potrivit cadou pentru invitați</Link> · <Link href="/ghid/marturii-digitale-de-nunta">Mărturii digitale de nuntă</Link> · <Link href="/ghid/cadou-de-nunta-original">Cadou de nuntă original pentru miri</Link> · <Link href="/ghid/calendarul-nuntii">Calendarul nunții</Link> · <Link href="/ghid/lista-de-invitati-pe-familii">Lista de invitați pe familii</Link> · <Link href="/ghid/traditii-de-nunta-pe-regiuni">Tradiții de nuntă pe regiuni</Link> · <Link href="/ghid/nunta-in-romania-cu-invitati-din-diaspora">Nunta în România pentru mirii din diaspora</Link> · <Link href="/ghid/ai-primit-un-cod-la-nunta">Ai primit un cod la nuntă?</Link></p>
        ) : (
          <p style={{ marginBottom: 0 }}>{({ it: "Da leggere", es: "Para leer", de: "Zum Lesen", fr: "À lire" } as Record<string, string>)[locale] ?? "More"}: <Link href="/ghid/romanian-wedding-traditions">Romanian wedding traditions</Link> · <Link href="/ghid/matrimonio-rumeno-tradizioni" lang="it">Matrimonio rumeno</Link> · <Link href="/ghid/boda-rumana-tradiciones" lang="es">Boda rumana</Link> · <Link href="/ghid/rumaenische-hochzeit-traditionen" lang="de">Rumänische Hochzeit</Link> · <Link href="/ghid/mariage-roumain-traditions" lang="fr">Mariage roumain</Link> · <Link href="/ghid/casamento-romeno-tradicoes" lang="pt">Casamento romeno</Link> · <Link href="/ghid/roemeense-bruiloft-tradities" lang="nl">Roemeense bruiloft</Link> · <Link href="/ghid/roman-lakodalom-hagyomanyai" lang="hu">Román lakodalom</Link> · <Link href="/ghid/romaniko-gamos-ethima" lang="el">Ρουμανικός γάμος</Link> · <Link href="/ghid/rumanskt-brollop-traditioner" lang="sv">Rumänskt bröllop</Link> · <Link href="/ghid/rumaensk-bryllup-traditioner" lang="da">Rumænsk bryllup</Link> · <Link href="/ghid/rumensk-bryllup-tradisjoner" lang="nb">Rumensk bryllup</Link> · <Link href="/ghid/rumunske-vesillia-zvychai" lang="uk">Румунське весілля</Link> · <Link href="/ghid/rumunsko-vencanje-obicaji" lang="sr">Rumunsko venčanje</Link> · <Link href="/ghid/rumanska-svatba-obichai" lang="bg">Румънска сватба</Link> · <Link href="/ghid/romen-dugunu-gelenekleri" lang="tr">Romen düğünü</Link> · <Link href="/ghid/chatuna-romanit-minhagim" lang="he">חתונה רומנית</Link></p>
        )}
      </div>
    </section>
  );
}

/** Cartonașul de exemplu din antet: la fel ca cel tipărit, ca mirii să vadă ce primesc invitații înainte să plătească. */
function DemoCard({ locale, couple, caption, qr }: { locale: Locale; couple: string; caption: string; qr?: string }) {
  const lang: CardLang = locale === "ro" || locale === "it" || locale === "es" || locale === "de" || locale === "fr" ? locale : "en";
  const tm = CARD_TEXT[lang];
  return (
    <figure className="pn-demo" aria-label={caption}>
      <article className="pn-card">
        <div className="pn-card-text">
          <small className="pn-card-kicker">{tm.title}</small>
          <div className="pn-card-couple">{couple}</div>
          <p className="pn-card-msg">{tm.message}</p>
          <p className="pn-card-gift">{tm.gift}</p>
          <div className="pn-card-code"><span>{tm.code}</span> <code>NEAM-2027</code></div>
        </div>
        <div className="pn-card-side">
          {qr && <div className="pn-card-qr" aria-hidden="true" dangerouslySetInnerHTML={{ __html: qr }} />}
          <small>{tm.scan}</small>
          <div className="pn-card-brand"><Logo size={14} /><b>Cartea Neamului</b></div>
        </div>
      </article>
      <figcaption className="muted small">{caption}</figcaption>
    </figure>
  );
}
