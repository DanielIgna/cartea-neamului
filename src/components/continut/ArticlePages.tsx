import { localizedPath, type Locale } from "@/i18n/locales";
import { HUB_PATH, hubNav } from "@/lib/seo/ghid-comparatie-nav";
import Link from "next/link";
import SiteSearch from "@/components/continut/SiteSearch";
import { BYLINE, ORG, pageCardUrl } from "@/lib/seo/organizatie";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import { faqItems, images } from "@/lib/continut/markdown";
import Breadcrumbs from "@/components/continut/Breadcrumbs";
import CtaArbore from "@/components/continut/CtaArbore";
import LegaturiCluster from "@/components/continut/LegaturiCluster";
import HubSearch from "@/components/continut/HubSearch";
import Pager from "@/components/continut/Pager";
import Prose from "@/components/continut/Prose";
import { backlinks, getEntry, loadCollection, type Collection, type Entry, type GuideLang } from "@/lib/continut/colectii";
import { paginate, pageHref } from "@/lib/continut/paginare";
import { canonicalUrl, publicPageMetadata } from "@/lib/page-metadata";
import { GUIDE_FEED_PATH } from "@/lib/continut/rss";
import { SITE_URL } from "@/lib/site-url";
import ZonaSugestii from "@/components/ZonaSugestii";

/**
 * Paginile ghidurilor (/ghid) și ale glosarului (/glosar): hubul cu listă, căutare și paginare, și pagina fiecărui ghid sau
 * termen. Aceleași componente le folosesc și paginile gata făcute pentru vizitatori (app/(public)/pub/[v]/…).
 */
const HUB = {
  ghid: {
    path: "/ghid", name: "Ghiduri",
    title: "Ghiduri de genealogie: cum îți cauți strămoșii | Cartea Neamului",
    h1: "Ghiduri de genealogie",
    description: "Ghiduri pas cu pas: registre parohiale, acte de stare civilă, recensăminte, conscripții, poze vechi, GEDCOM și interviul cu bunicii.",
    intro: "Ghiduri scrise pe înțelesul tuturor, pentru cine își caută strămoșii în România: de unde începi, ce acte ceri și de unde, cum citești registrele vechi și cum păstrezi ce găsești. Fiecare ghid trimite la termenii din glosar și la alte ghiduri înrudite.",
    search: "Caută un ghid",
  },
  glosar: {
    path: "/glosar", name: "Glosar",
    title: "Glosar de genealogie și arhivă: termeni explicați | Cartea Neamului",
    h1: "Glosar de genealogie și arhivă",
    description: "Ce înseamnă conscripție, matricolă, protopopiat, urbariu, catagrafie, naș sau spiță: termenii din registre și arhive, explicați simplu.",
    intro: "Cuvintele pe care le întâlnești în registrele vechi, în arhive și în actele de familie, explicate pe scurt. De la fiecare termen ajungi la ghidurile în care apare și la termenii apropiați.",
    search: "Caută un termen",
  },
} as const;

const DAY = (d: Date, lang: GuideLang = "ro") => d.toLocaleDateString({ ro: "ro-RO", en: "en-US", it: "it-IT", es: "es-ES", de: "de-DE", fr: "fr-FR", he: "he-IL", pt: "pt-PT", nl: "nl-NL", hu: "hu-HU", el: "el-GR", sv: "sv-SE", da: "da-DK", nb: "nb-NO", uk: "uk-UA", sr: "sr-Latn-RS", bg: "bg-BG", tr: "tr-TR" }[lang], { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

/** Etichetele paginii unui ghid în engleză (ghidurile pentru SUA și Canada, 19.11.2026); restul ghidurilor sunt în română. */
const EN = {
  label: (cat: string) => `Guide · ${cat === "Diaspora" ? "Romanian heritage" : cat}`,
  byline: (d: string, m: number) => `By the Cartea Neamului team · updated ${d} · about ${m} ${m === 1 ? "minute" : "minutes"} to read`,
  toc: "Contents", terms: "Romanian terms in this guide", related: "Related guides", all: "← All guides",
  ctaTitle: "Start your family tree", ctaText: "The first 7 days are free, no credit card required. Add your parents and grandparents, and relatives on both sides of the ocean can fill in what they know.",
};
/** Etichetele ghidurilor în italiană și spaniolă (Daniel, 27.11.2026: articole pentru copiii românilor din Italia și Spania). */
const IT: typeof EN = {
  label: (cat: string) => `Guida · ${cat === "Diaspora" ? "Radici romene" : cat}`,
  byline: (d: string, m: number) => `Della squadra di Cartea Neamului · aggiornato il ${d} · circa ${m} ${m === 1 ? "minuto" : "minuti"} di lettura`,
  toc: "Indice", terms: "Termini romeni in questa guida", related: "Guide correlate", all: "← Tutte le guide",
  ctaTitle: "Inizia l'albero della tua famiglia", ctaText: "I primi 7 giorni sono gratuiti, senza carta. Aggiungi genitori e nonni: i parenti in Italia e in Romania possono completare quello che sanno.",
};
const ES: typeof EN = {
  label: (cat: string) => `Guía · ${cat === "Diaspora" ? "Raíces rumanas" : cat}`,
  byline: (d: string, m: number) => `Del equipo de Cartea Neamului · actualizado el ${d} · unos ${m} ${m === 1 ? "minuto" : "minutos"} de lectura`,
  toc: "Índice", terms: "Términos rumanos en esta guía", related: "Guías relacionadas", all: "← Todas las guías",
  ctaTitle: "Empieza el árbol de tu familia", ctaText: "Los primeros 7 días son gratis, sin tarjeta. Añade a tus padres y abuelos: los parientes en España y en Rumanía pueden completar lo que saben.",
};
/** Germană, franceză și ebraică (Daniel, 27.11.2026: „da fa-le”): familiile de români din Germania, Franța, Belgia, Elveția și Israel. */
const DE: typeof EN = {
  label: (cat: string) => `Ratgeber · ${cat === "Diaspora" ? "Rumänische Wurzeln" : cat}`,
  byline: (d: string, m: number) => `Vom Team von Cartea Neamului · aktualisiert am ${d} · etwa ${m} ${m === 1 ? "Minute" : "Minuten"} Lesezeit`,
  toc: "Inhalt", terms: "Rumänische Begriffe in diesem Ratgeber", related: "Verwandte Ratgeber", all: "← Alle Ratgeber",
  ctaTitle: "Beginne den Stammbaum deiner Familie", ctaText: "Die ersten 7 Tage sind kostenlos, ohne Karte. Füge Eltern und Großeltern hinzu: Verwandte in Deutschland und in Rumänien ergänzen, was sie wissen.",
};
const FR: typeof EN = {
  label: (cat: string) => `Guide · ${cat === "Diaspora" ? "Racines roumaines" : cat}`,
  byline: (d: string, m: number) => `Par l'équipe de Cartea Neamului · mis à jour le ${d} · environ ${m} ${m === 1 ? "minute" : "minutes"} de lecture`,
  toc: "Sommaire", terms: "Termes roumains de ce guide", related: "Guides liés", all: "← Tous les guides",
  ctaTitle: "Commencez l'arbre de votre famille", ctaText: "Les 7 premiers jours sont gratuits, sans carte. Ajoutez vos parents et grands-parents : la famille en France et en Roumanie complète ce qu'elle sait.",
};
const HE: typeof EN = {
  label: (cat: string) => `מדריך · ${cat === "Diaspora" ? "שורשים ברומניה" : cat}`,
  byline: (d: string, m: number) => `מאת צוות Cartea Neamului · עודכן ב-${d} · כ-${m} דקות קריאה`,
  toc: "תוכן העניינים", terms: "מונחים ברומנית במדריך", related: "מדריכים נוספים", all: "→ כל המדריכים",
  ctaTitle: "התחילו את אילן היוחסין של המשפחה", ctaText: "7 הימים הראשונים בחינם, בלי כרטיס אשראי. הוסיפו הורים, סבים וסבתות, והמשפחה בישראל וברומניה תשלים את מה שהיא יודעת.",
};
/** Portugheză, neerlandeză și maghiară (03.12.2026, ghidurile de nuntă pentru diaspora din Portugalia, Țările de Jos, Belgia și Ungaria). */
const PT: typeof EN = {
  label: (cat: string) => `Guia · ${cat === "Diaspora" ? "Raízes romenas" : cat}`,
  byline: (d: string, m: number) => `Pela equipa da Cartea Neamului · atualizado a ${d} · cerca de ${m} ${m === 1 ? "minuto" : "minutos"} de leitura`,
  toc: "Índice", terms: "Termos romenos neste guia", related: "Guias relacionados", all: "← Todos os guias",
  ctaTitle: "Comece a árvore da sua família", ctaText: "Os primeiros 7 dias são gratuitos, sem cartão. Acrescente pais e avós: os familiares em Portugal e na Roménia completam o que sabem.",
};
const NL: typeof EN = {
  label: (cat: string) => `Gids · ${cat === "Diaspora" ? "Roemeense roots" : cat}`,
  byline: (d: string, m: number) => `Door het team van Cartea Neamului · bijgewerkt op ${d} · ongeveer ${m} ${m === 1 ? "minuut" : "minuten"} lezen`,
  toc: "Inhoud", terms: "Roemeense begrippen in deze gids", related: "Verwante gidsen", all: "← Alle gidsen",
  ctaTitle: "Begin de stamboom van je familie", ctaText: "De eerste 7 dagen zijn gratis, zonder kaart. Voeg ouders en grootouders toe: familie in Nederland, België en Roemenië vult aan wat ze weten.",
};
const HU: typeof EN = {
  label: (cat: string) => `Útmutató · ${cat === "Diaspora" ? "Romániai gyökerek" : cat}`,
  byline: (d: string, m: number) => `A Cartea Neamului csapatától · frissítve: ${d} · kb. ${m} perc olvasás`,
  toc: "Tartalom", terms: "Román kifejezések ebben az útmutatóban", related: "Kapcsolódó útmutatók", all: "← Összes útmutató",
  ctaTitle: "Kezdje el a családfáját", ctaText: "Az első 7 nap ingyenes, bankkártya nélkül. Adja hozzá a szüleit és nagyszüleit: a rokonok Magyarországon és Romániában kiegészítik, amit tudnak.",
};
/** Celelalte limbi ale site-ului (Daniel, 03.12.2026: „fă-le în toate limbile”), pentru ghidurile de nuntă. */
const EL: typeof EN = {
  label: (cat: string) => `Οδηγός · ${cat === "Diaspora" ? "Ρουμανικές ρίζες" : cat}`,
  byline: (d: string, m: number) => `Από την ομάδα του Cartea Neamului · ενημέρωση ${d} · περίπου ${m} λεπτά ανάγνωσης`,
  toc: "Περιεχόμενα", terms: "Ρουμανικοί όροι σε αυτόν τον οδηγό", related: "Σχετικοί οδηγοί", all: "← Όλοι οι οδηγοί",
  ctaTitle: "Ξεκινήστε το οικογενειακό σας δέντρο", ctaText: "Οι πρώτες 7 ημέρες είναι δωρεάν, χωρίς κάρτα. Προσθέστε γονείς και παππούδες: οι συγγενείς στην Ελλάδα και στη Ρουμανία συμπληρώνουν ό,τι ξέρουν.",
};
const SV: typeof EN = {
  label: (cat: string) => `Guide · ${cat === "Diaspora" ? "Rumänska rötter" : cat}`,
  byline: (d: string, m: number) => `Av teamet bakom Cartea Neamului · uppdaterad ${d} · cirka ${m} min läsning`,
  toc: "Innehåll", terms: "Rumänska begrepp i guiden", related: "Relaterade guider", all: "← Alla guider",
  ctaTitle: "Börja släktträdet för din familj", ctaText: "De första 7 dagarna är gratis, utan kort. Lägg till föräldrar och mor- och farföräldrar: släkten i Sverige och Rumänien fyller i det de vet.",
};
const DA: typeof EN = {
  label: (cat: string) => `Guide · ${cat === "Diaspora" ? "Rumænske rødder" : cat}`,
  byline: (d: string, m: number) => `Af holdet bag Cartea Neamului · opdateret ${d} · cirka ${m} min. læsning`,
  toc: "Indhold", terms: "Rumænske begreber i guiden", related: "Relaterede guider", all: "← Alle guider",
  ctaTitle: "Begynd din families stamtræ", ctaText: "De første 7 dage er gratis, uden kort. Tilføj forældre og bedsteforældre: familien i Danmark og Rumænien udfylder det, de ved.",
};
const NB: typeof EN = {
  label: (cat: string) => `Guide · ${cat === "Diaspora" ? "Rumenske røtter" : cat}`,
  byline: (d: string, m: number) => `Fra teamet bak Cartea Neamului · oppdatert ${d} · cirka ${m} min lesing`,
  toc: "Innhold", terms: "Rumenske begreper i guiden", related: "Relaterte guider", all: "← Alle guider",
  ctaTitle: "Start slektstreet til familien din", ctaText: "De første 7 dagene er gratis, uten kort. Legg til foreldre og besteforeldre: familien i Norge og Romania fyller ut det de vet.",
};
const UK: typeof EN = {
  label: (cat: string) => `Посібник · ${cat === "Diaspora" ? "Румунське коріння" : cat}`,
  byline: (d: string, m: number) => `Від команди Cartea Neamului · оновлено ${d} · приблизно ${m} хв читання`,
  toc: "Зміст", terms: "Румунські терміни в цьому посібнику", related: "Схожі посібники", all: "← Усі посібники",
  ctaTitle: "Почніть родовід своєї родини", ctaText: "Перші 7 днів безкоштовні, без картки. Додайте батьків і дідусів та бабусь: родичі в Україні та Румунії доповнять те, що знають.",
};
const SR: typeof EN = {
  label: (cat: string) => `Vodič · ${cat === "Diaspora" ? "Rumunski koreni" : cat}`,
  byline: (d: string, m: number) => `Od tima Cartea Neamului · ažurirano ${d} · oko ${m} min čitanja`,
  toc: "Sadržaj", terms: "Rumunski pojmovi u ovom vodiču", related: "Srodni vodiči", all: "← Svi vodiči",
  ctaTitle: "Započnite porodično stablo", ctaText: "Prvih 7 dana je besplatno, bez kartice. Dodajte roditelje, babe i dede: rodbina u Srbiji i Rumuniji dopunjuje ono što zna.",
};
const BG: typeof EN = {
  label: (cat: string) => `Наръчник · ${cat === "Diaspora" ? "Румънски корени" : cat}`,
  byline: (d: string, m: number) => `От екипа на Cartea Neamului · обновено ${d} · около ${m} мин четене`,
  toc: "Съдържание", terms: "Румънски термини в този наръчник", related: "Свързани наръчници", all: "← Всички наръчници",
  ctaTitle: "Започнете родословното дърво на семейството", ctaText: "Първите 7 дни са безплатни, без карта. Добавете родители, баби и дядовци: роднините в България и Румъния допълват каквото знаят.",
};
const TR: typeof EN = {
  label: (cat: string) => `Rehber · ${cat === "Diaspora" ? "Romen kökleri" : cat}`,
  byline: (d: string, m: number) => `Cartea Neamului ekibinden · ${d} tarihinde güncellendi · yaklaşık ${m} dakikalık okuma`,
  toc: "İçindekiler", terms: "Bu rehberdeki Romence terimler", related: "İlgili rehberler", all: "← Tüm rehberler",
  ctaTitle: "Ailenizin soy ağacını başlatın", ctaText: "İlk 7 gün ücretsiz, kart gerekmez. Anne baba ve büyükanne büyükbabaları ekleyin: Türkiye ve Romanya’daki akrabalar bildiklerini tamamlar.",
};
const LABELS: Record<Exclude<GuideLang, "ro">, typeof EN> = { en: EN, it: IT, es: ES, de: DE, fr: FR, he: HE, pt: PT, nl: NL, hu: HU, el: EL, sv: SV, da: DA, nb: NB, uk: UK, sr: SR, bg: BG, tr: TR };
const HTML_LANG: Record<GuideLang, string> = { ro: "ro", en: "en-US", it: "it", es: "es", de: "de", fr: "fr", he: "he", pt: "pt", nl: "nl", hu: "hu", el: "el", sv: "sv", da: "da", nb: "nb", uk: "uk", sr: "sr-Latn", bg: "bg", tr: "tr" };
const OG: Record<Exclude<GuideLang, "ro">, string> = { en: "en_US", it: "it_IT", es: "es_ES", de: "de_DE", fr: "fr_FR", he: "he_IL", pt: "pt_PT", nl: "nl_NL", hu: "hu_HU", el: "el_GR", sv: "sv_SE", da: "da_DK", nb: "nb_NO", uk: "uk_UA", sr: "sr_RS", bg: "bg_BG", tr: "tr_TR" };
const ZONE_LOCALE: Record<GuideLang, Locale> = { ro: "ro", en: "en-US", it: "it", es: "es", de: "de", fr: "fr", he: "he", pt: "pt", nl: "nl", hu: "hu", el: "el", sv: "sv", da: "da", nb: "nb", uk: "uk", sr: "sr", bg: "bg", tr: "tr" };

const PUBLISHER = ORG;
/** Coada legăturii spre „Ghid și comparație”, în limba ghidului. */
const HUB_TAIL: Record<GuideLang, string> = {
  ro: "pași, comparație și prețuri", en: "steps, comparison and prices", it: "passi, confronto e prezzi", es: "pasos, comparación y precios",
  de: "Schritte, Vergleich und Preise", fr: "étapes, comparaison et prix", he: "שלבים, השוואה ומחירים", pt: "passos, comparação e preços",
  nl: "stappen, vergelijking en prijzen", hu: "lépések, összehasonlítás és árak", el: "βήματα, σύγκριση και τιμές", sv: "steg, jämförelse och priser",
  da: "trin, sammenligning og priser", nb: "steg, sammenligning og priser", uk: "кроки, порівняння і ціни", sr: "koraci, poređenje i cene",
  bg: "стъпки, сравнение и цени", tr: "adımlar, karşılaştırma ve fiyatlar",
};

export function hubMetadata(c: Collection, page: number): Metadata {
  const h = HUB[c];
  const pages = paginate(loadCollection(c), page).pages;
  // O pagină de listă care nu există dă 404 încă de aici, ca răspunsul să aibă codul corect (nu 200 cu „nu există”).
  if (page > pages) notFound();
  const base = page <= 1
    ? publicPageMetadata({ path: h.path, title: h.title, description: h.description })
    : publicPageMetadata({ path: pageHref(h.path, page), title: h.title.replace(" | ", ` – pagina ${page} | `), description: `${h.description} Pagina ${page} din ${pages}.` });
  // Ghidurile au flux RSS (/ghid/feed.xml), anunțat în <head> ca cititoarele de știri să-l găsească singure.
  if (c !== "ghid") return base;
  return { ...base, alternates: { ...base.alternates, types: { "application/rss+xml": [{ url: GUIDE_FEED_PATH, title: "Ghiduri de genealogie – Cartea Neamului" }] } } };
}

export function HubPage({ c, page }: { c: Collection; page: number }) {
  const h = HUB[c];
  const all = loadCollection(c);
  const p = paginate(all, page);
  if (p.outOfRange) notFound();
  const groups = c === "ghid" ? [...new Set(p.items.map((e) => e.category))] : [null];
  const jsonLd = {
    "@context": "https://schema.org", "@type": c === "glosar" ? "DefinedTermSet" : "CollectionPage",
    name: h.h1, description: h.description, url: canonicalUrl(pageHref(h.path, p.page)), inLanguage: "ro",
    isPartOf: { "@type": "WebSite", name: "Cartea Neamului", url: SITE_URL },
    ...(c === "glosar"
      ? { hasDefinedTerm: p.items.map((e) => ({ "@type": "DefinedTerm", name: e.title, url: canonicalUrl(e.path) })) }
      : { mainEntity: { "@type": "ItemList", numberOfItems: all.length, itemListElement: p.items.map((e, i) => ({ "@type": "ListItem", position: (p.page - 1) * 60 + i + 1, url: canonicalUrl(e.path), name: e.title })) } }),
  };
  return (
    <section className="stack content-page" lang="ro">
      <JsonLd data={jsonLd} />
      <Breadcrumbs items={[{ name: h.name, path: h.path }]} />
      <div className="card">
        <h1 style={{ marginTop: 0 }}>{h.h1}</h1>
        <p>{h.intro}</p>
        <p className="muted" style={{ marginBottom: 0 }}>{all.length} {c === "ghid" ? "ghiduri" : "termeni"} · vezi și {c === "ghid" ? <Link href="/glosar">glosarul</Link> : <Link href="/ghid">ghidurile</Link>}, <Link href="/resurse-genealogie">resursele gratuite</Link></p>
        <SiteSearch />
      </div>
      <HubSearch items={all.map((e) => ({ href: e.path, title: e.title, text: c === "glosar" ? e.alt.join(", ") : undefined }))} label={h.search} placeholder={`${h.search}…`}>
        {groups.map((g) => (
          <div className="card" key={g ?? "toate"}>
            {g && <h2 style={{ marginTop: 0 }}>{g}</h2>}
            <ul className={c === "glosar" ? "hub-list hub-cols" : "hub-list"}>
              {p.items.filter((e) => !g || e.category === g).map((e) => (
                <li key={e.slug} lang={e.lang !== "ro" ? e.lang : undefined}><Link href={e.path}>{e.title}</Link>{c === "ghid" && <span className="muted"> {e.description}</span>}</li>
              ))}
            </ul>
          </div>
        ))}
        <Pager base={h.path} page={p.page} pages={p.pages} />
      </HubSearch>
      <CtaArbore src={c} />
    </section>
  );
}

export function entryMetadata(c: Collection, slug: string): Metadata {
  const e = getEntry(c, slug);
  if (!e) notFound();
  const base = publicPageMetadata({ path: e.path, title: e.seoTitle, description: e.description });
  // Ghidurile sunt articole: og:type=article, cu data publicării și a ultimei actualizări (ca în datele Article).
  const m = c === "ghid" ? { ...base, openGraph: { ...base.openGraph, type: "article" as const, publishedTime: e.published.toISOString(), modifiedTime: e.updated.toISOString() } } : base;
  // Ghidurile în engleză: previzualizarea linkului spune engleza americană (pentru SUA și Canada).
  return e.lang !== "ro" ? { ...m, openGraph: { ...m.openGraph, locale: OG[e.lang] } } : m;
}

function entryJsonLd(e: Entry) {
  const url = canonicalUrl(e.path);
  if (e.collection === "glosar") {
    return {
      "@context": "https://schema.org", "@type": "DefinedTerm", name: e.title, description: e.description, url, inLanguage: "ro",
      ...(e.alt.length ? { alternateName: e.alt } : {}),
      inDefinedTermSet: { "@type": "DefinedTermSet", name: HUB.glosar.h1, url: canonicalUrl(HUB.glosar.path) },
    };
  }
  return {
    "@context": "https://schema.org", "@type": "Article", headline: e.title, description: e.description, url, inLanguage: HTML_LANG[e.lang],
    mainEntityOfPage: url, datePublished: e.published.toISOString().slice(0, 10), dateModified: e.updated.toISOString().slice(0, 10),
    wordCount: e.words, image: [`${SITE_URL}${pageCardUrl(e.path) ?? "/opengraph-image.png"}`, ...images(e.blocks).map((x) => `${SITE_URL}${x.src}`)], author: PUBLISHER, publisher: PUBLISHER,
    isPartOf: { "@type": "CollectionPage", name: HUB.ghid.h1, url: canonicalUrl(HUB.ghid.path) },
  };
}

export function EntryPage({ c, slug }: { c: Collection; slug: string }) {
  const e = getEntry(c, slug);
  if (!e) notFound();
  const h = HUB[c];
  const guides = loadCollection("ghid");
  const terms = loadCollection("glosar");
  const back = backlinks(e.path);
  // Ghidurile înrudite: cele alese în fișier, apoi cele care trimit aici, apoi din aceeași grupă (cel mult 6).
  const relGuides = [...new Map([
    ...e.related.map((s) => guides.find((g) => g.slug === s)),
    ...back.filter((b) => b.collection === "ghid"),
    ...(c === "ghid" ? guides.filter((g) => g.category === e.category) : []),
  ].filter((g): g is Entry => !!g && g.path !== e.path).map((g) => [g.path, g])).values()].slice(0, 6);
  const relTerms = [...new Map([
    ...e.terms.map((s) => terms.find((t) => t.slug === s)),
    ...back.filter((b) => b.collection === "glosar"),
  ].filter((t): t is Entry => !!t && t.path !== e.path).map((t) => [t.path, t])).values()].slice(0, 12);
  const toc = e.blocks.filter((b) => b.t === "h2");
  const minutes = Math.max(1, Math.round(e.words / 200));
  const L = e.lang === "ro" ? null : LABELS[e.lang];
  const faq = faqItems(e.blocks);
  return (
    <section className="stack content-page" lang={HTML_LANG[e.lang]} dir={e.lang === "he" ? "rtl" : undefined}>
      <JsonLd data={entryJsonLd(e)} />
      {faq.length >= 2 && <JsonLd data={{ "@context": "https://schema.org", "@type": "FAQPage", inLanguage: HTML_LANG[e.lang], mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) }} />}
      <Breadcrumbs items={[{ name: h.name, path: h.path }, { name: e.title, path: e.path }]} />
      <article className="card prose">
        <div className="section-label" style={{ marginTop: 0 }}>{c === "ghid" ? (L ? L.label(e.category) : `Ghid · ${e.category}`) : "Glosar"}</div>
        <h1>{e.title}</h1>
        {c === "glosar" && e.alt.length > 0 && <p className="muted">Se mai spune: {e.alt.join(", ")}</p>}
        <p className="lead">{e.description}</p>
        {c === "ghid" && <p className="muted small">{L ? L.byline(DAY(e.updated, e.lang), minutes) : <>De {BYLINE} · actualizat la {DAY(e.updated)} · cam {minutes} {minutes === 1 ? "minut" : "minute"} de citit</>}</p>}
        {c === "ghid" && toc.length >= 3 && (
          <nav className="toc" aria-label={L ? L.toc : "Cuprins"}>
            <b>{L ? L.toc : "Cuprins"}</b>
            <ol>{toc.map((b) => "id" in b && <li key={b.id}><a href={`#${b.id}`}>{b.v}</a></li>)}</ol>
          </nav>
        )}
        <Prose blocks={e.blocks} />
      </article>
      {relTerms.length > 0 && (
        <div className="card">
          <h2 style={{ marginTop: 0 }}>{c === "ghid" ? (L ? L.terms : "Termeni din acest ghid") : "Termeni apropiați"}</h2>
          <div className="chips">{relTerms.map((t) => <Link key={t.path} className="chip" href={t.path}>{t.title}</Link>)}</div>
        </div>
      )}
      {relGuides.length > 0 && (
        <div className="card">
          <h2 style={{ marginTop: 0 }}>{c === "ghid" ? (L ? L.related : "Ghiduri înrudite") : "Ghiduri în care apare"}</h2>
          <ul className="hub-list">{relGuides.map((g) => <li key={g.path}><Link href={g.path}>{g.title}</Link> <span className="muted">{g.description}</span></li>)}</ul>
        </div>
      )}
      {/* AEO (09.12.2026): fiecare ghid trimite la comparația „arbore online vs. desenat de mână”, în limba ghidului. */}
      {c === "ghid" && e.slug !== "arbore-genealogic-online" && (
        <p className="card aeo-link"><Link href={localizedPath(HUB_PATH, e.lang === "en" ? "en-GB" : ZONE_LOCALE[e.lang])}>{hubNav(e.lang === "en" ? "en-GB" : ZONE_LOCALE[e.lang])}: {HUB_TAIL[e.lang]} →</Link></p>
      )}
      {/* Glosarul (09.12.2026): legături spre un ghid de început, o unealtă și comparația cu prețurile. */}
      {c === "glosar" && e.lang === "ro" && <LegaturiCluster kind="glosar" self={e.path} />}
      {/* Pentru cine citește din SUA sau Canada (și, curând, din Europa): pagina zonei lui și ghiduri potrivite. */}
      {c === "ghid" && <ZonaSugestii locale={ZONE_LOCALE[e.lang]} />}
      {e.cta ? (
        <div className="card cta-card">
          <h2 style={{ marginTop: 0 }}>{e.cta.title}</h2>
          {e.cta.text && <p>{e.cta.text}</p>}
          <p className="prose-btns" style={{ marginBottom: 0 }}>{e.cta.buttons.map((b, j) => <Link key={b.href} className={j === 0 ? "btn primary" : "btn"} href={b.href}>{b.v}{j === 0 ? " →" : ""}</Link>)}</p>
        </div>
      ) : L ? <CtaArbore src={`${c}-${e.slug}`} title={L.ctaTitle} text={L.ctaText} /> : <CtaArbore src={`${c}-${e.slug}`} />}
      <p className="muted small" style={{ textAlign: "center" }}><Link href={h.path}>{L ? L.all : `← Toate ${c === "ghid" ? "ghidurile" : "termenii din glosar"}`}</Link></p>
    </section>
  );
}
