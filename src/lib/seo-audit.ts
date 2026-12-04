import { GEN_CITIES, GEN_HUB, GEN_MIN_WORDS, cityDesc, cityTitle, genCityPath, genWords } from "@/lib/genealogie-orase";
import { GEN_REGIONS, genRegionPath, regionWords } from "@/lib/genealogie-regiuni";
import { LOCALES_OF as DIASPORA_LOCALES_OF, descriptionOf as diasporaDescription, entries as diasporaEntries, titleOf as diasporaTitle } from "@/lib/diaspora";
import { LANGUAGE_NAMES, LOCALES, localizedPath, splitLocalePath } from "@/i18n/locales";
import { PRIVATE_PREFIXES, PUBLIC_PAGES, TRANSLATED_PAGES, pageLocales } from "./public-pages";
import { loadCollection } from "./continut/colectii";
import { loadNames } from "./continut/nume";
import { NAME_LANGS, intlIndexable, intlNameDescription, namesIn, translationOf } from "./continut/nume-limbi";
import { NAME_UI } from "./continut/nume-limbi-ui";
import { nameDescription, nameQuality, nameTitle } from "./continut/nume-extra";
import { countyPath, isCapital, loadCounties, seatPath } from "./continut/localitati";
import { NAME_MIN_WORDS, nameGate, nameOwnWords, uatGate } from "./continut/prag";
import { loadUats, uatPath } from "./continut/uat";
import { uatDescription, uatTitle } from "./continut/uat-text";
import { INDEX_LIMIT, sitemapGroups } from "./continut/sitemap";
import { clusterOf, type Cluster } from "./seo-clustere";
import { fitTitle } from "./page-metadata";
import { SCHOOL_PAGES } from "./scoala";
import { GIFTS_DESCRIPTION, GIFTS_HUB, GIFTS_TITLE, GIFT_PAGES, giftPath, giftWords } from "./cadouri";
import { AUTHORITY_PAGES } from "./autoritate";
import { KIN_PAGES, TOOLS_HUB, kinPagePath, kinWords } from "./unelte/rudenie-pagini";
import { TOOLS, TOOLS_DESCRIPTION, TOOLS_TITLE, toolPath } from "./unelte/unelte";

/**
 * Admin → SEO (Daniel, 14.11.2026, după modelul din PropManage): inventarul tuturor paginilor publice cunoscute, cu titlul,
 * descrierea, cuvintele și dacă intră sau nu în Google (pragul din src/lib/continut/prag.ts), plus verificările sitemap-ului și
 * alertele calculate din ele. Doar citiri din fișierele din repo, fără bază de date și fără Google.
 */

export type AuditPage = {
  path: string; cluster: Cluster; title: string; description: string | null;
  /** Cuvintele paginii (la ghiduri și glosar) sau cuvintele proprii (la nume), null unde nu le știm fără să deschidem pagina. */
  words: number | null;
  indexable: boolean; gate: string | null; inSitemap: boolean; category: string | null;
  /** Scorul de calitate (src/lib/seo/quality.ts), unde îl calculăm: cuvinte proprii, % fraze comune, scor 0–100. */
  quality?: { own: number; commonPct: number; score: number; meetsTarget: boolean };
};

const SUFFIX = " | Cartea Neamului";

export function auditPages(published: Map<string, Date> = new Map()): AuditPage[] {
  const inSitemap = new Set(sitemapGroups(published).flatMap((g) => g.urls.map((u) => u.path)));
  const out: AuditPage[] = [];
  const push = (p: Omit<AuditPage, "cluster" | "inSitemap">) => out.push({ ...p, title: fitTitle(p.title), cluster: clusterOf(p.path), inSitemap: inSitemap.has(p.path) });

  for (const p of PUBLIC_PAGES) push({ path: p.path, title: p.label, description: null, words: null, indexable: true, gate: null, category: null });
  // Aceleași pagini în celelalte limbi (/it/contact, /en, /he/termeni), cu hreflang; vezi URL_PREFIX în src/i18n/locales.ts.
  for (const l of LOCALES) if (l !== "ro") for (const p of TRANSLATED_PAGES) if (pageLocales(p.path).includes(l)) push({ path: localizedPath(p.path, l), title: `${p.label} (${LANGUAGE_NAMES[l]})`, description: null, words: null, indexable: true, gate: null, category: "limbă" });
  for (const c of ["ghid", "glosar"] as const) {
    push({ path: `/${c}`, title: c === "ghid" ? "Ghiduri de genealogie" : "Glosar de genealogie", description: null, words: null, indexable: true, gate: null, category: "hub" });
    for (const e of loadCollection(c)) push({ path: e.path, title: e.seoTitle, description: e.description, words: e.words, indexable: true, gate: null, category: e.category });
  }
  push({ path: "/nume", title: "Nume de familie", description: null, words: null, indexable: true, gate: null, category: "hub" });
  for (const n of loadNames()) {
    const gate = nameGate(n);
    const q = nameQuality(n);
    push({ path: `/nume/${n.slug}`, title: nameTitle(n), description: nameDescription(n), words: nameOwnWords(n), indexable: !gate, gate, category: null, quality: { own: q.own, commonPct: q.commonPct, score: q.score, meetsTarget: q.meetsTarget } });
  }
  // Numele traduse (/en/nume, /en/nume/popescu…; 04.12.2026).
  for (const l of NAME_LANGS) {
    const list = namesIn(l);
    if (!list.length) continue;
    const loc = l === "en" ? "en-GB" : l;
    push({ path: localizedPath("/nume", loc), title: NAME_UI[l]!.hubTitle, description: NAME_UI[l]!.hubDescription, words: null, indexable: true, gate: null, category: "hub" });
    for (const n of list) {
      const ok = intlIndexable(translationOf(n.slug, l)!);
      push({ path: localizedPath(`/nume/${n.slug}`, loc), title: NAME_UI[l]!.title(n.name), description: intlNameDescription(n, l), words: null, indexable: ok, gate: ok ? null : "traducere prea scurtă", category: null });
    }
  }
  push({ path: "/localitati", title: "Localități", description: null, words: null, indexable: true, gate: null, category: "hub" });
  for (const c of loadCounties()) {
    push({ path: countyPath(c), title: isCapital(c) ? `București: arhive, registre și nume de familie${SUFFIX}` : `Județul ${c.name}: arhive, registre și nume de familie${SUFFIX}`, description: null, words: null, indexable: true, gate: null, category: "județ" });
    const sp = seatPath(c);
    if (sp) push({ path: sp, title: `${c.seat}: unde cauți actele strămoșilor${SUFFIX}`, description: null, words: null, indexable: true, gate: null, category: "oraș" });
    for (const u of loadUats().filter((x) => x.countySlug === c.slug && uatPath(x) !== sp)) {
      const gate = uatGate(u, () => published.has(uatPath(u)));
      push({ path: uatPath(u), title: uatTitle(u, c), description: uatDescription(u, c), words: null, indexable: !gate, gate, category: u.kind === "c" ? "comună" : "oraș" });
    }
  }
  // Pentru școli: /scoala și paginile pe clase.
  for (const p of SCHOOL_PAGES) push({ path: p.path, title: p.title, description: p.description, words: null, indexable: true, gate: null, category: "școli" });
  // Cadouri (src/lib/cadouri.ts).
  push({ path: GIFTS_HUB, title: GIFTS_TITLE, description: GIFTS_DESCRIPTION, words: null, indexable: true, gate: null, category: "cadouri" });
  for (const p of GIFT_PAGES) push({ path: giftPath(p), title: p.title, description: p.description, words: giftWords(p), indexable: true, gate: null, category: "cadouri" });
  // Uneltele gratuite și paginile despre rude (src/lib/unelte).
  push({ path: TOOLS_HUB, title: `${TOOLS_TITLE}${SUFFIX}`, description: TOOLS_DESCRIPTION, words: null, indexable: true, gate: null, category: "unelte" });
  for (const t of TOOLS) push({ path: toolPath(t), title: `${t.title}${SUFFIX}`, description: t.description, words: null, indexable: true, gate: null, category: "unelte" });
  for (const p of KIN_PAGES) push({ path: kinPagePath(p), title: `${p.title}${SUFFIX}`, description: p.description, words: kinWords(p), indexable: true, gate: null, category: "unelte" });
  // Presă și widgetul „Arborele meu” (src/lib/autoritate.ts).
  for (const p of AUTHORITY_PAGES) push({ path: p.path, title: p.title, description: p.description, words: null, indexable: true, gate: null, category: "autoritate" });
  // Genealogie pe orașe mari (src/lib/genealogie-orase.ts).
  push({ path: GEN_HUB, title: "Genealogie în orașele mari din România", description: null, words: null, indexable: true, gate: null, category: "hub" });
  for (const c of GEN_CITIES) {
    const words = genWords(c), gate = words >= GEN_MIN_WORDS ? null : "prea puțin text propriu";
    push({ path: genCityPath(c), title: cityTitle(c), description: cityDesc(c), words, indexable: !gate, gate, category: "oraș" });
  }
  for (const r of GEN_REGIONS) push({ path: genRegionPath(r), title: `${r.title}${SUFFIX}`, description: r.description, words: regionWords(r), indexable: true, gate: null, category: "regiune" });
  // Diaspora: fiecare pagină în fiecare limbă în care e scrisă (src/lib/diaspora); statele fără text propriu rămân noindex.
  for (const e of diasporaEntries()) for (const lang of e.langs) for (const loc of DIASPORA_LOCALES_OF[lang]) {
    const gate = e.indexable ? null : "prea puțin text propriu (stat sau provincie fără informații despre români)";
    push({ path: localizedPath(e.path, loc), title: diasporaTitle(e, lang), description: diasporaDescription(e, lang), words: null, indexable: !gate, gate, category: "diaspora" });
  }
  return out;
}

/* ------------------------------ Sitemap-ul ------------------------------ */

export function sitemapCheck() {
  const groups = sitemapGroups();
  const all = groups.flatMap((g) => g.urls.map((u) => u.path));
  const seen = new Set<string>(), duplicates: string[] = [];
  for (const p of all) { if (seen.has(p)) duplicates.push(p); seen.add(p); }
  const privateIn = all.filter((p) => PRIVATE_PREFIXES.some((x) => p === x.replace(/\/$/, "") || p.startsWith(x.endsWith("/") ? x : `${x}/`)));
  const badSlugs = all.filter((p) => !/^\/([a-z0-9-]+(\/[a-z0-9-]+)*)?$/.test(p));
  return {
    total: all.length, isIndex: all.length > INDEX_LIMIT,
    groups: groups.map((g) => ({ name: g.name, label: g.label, count: g.urls.length, file: all.length > INDEX_LIMIT ? `/sitemaps/${g.name}.xml` : "/sitemap.xml" })),
    duplicates, privateIn, badSlugs, overLimit: groups.filter((g) => g.urls.length > 50_000).map((g) => g.name),
  };
}

/* ------------------------------ Alertele ------------------------------ */

export type Alert = { level: "critic" | "avertisment" | "info"; code: string; title: string; text: string; paths?: string[]; fix?: string };

export function auditAlerts(pages: AuditPage[], o: { gscState?: string; gscError?: { title: string; fix: string } | null; gscPages?: Map<string, { impressions: number; clicks: number; position: number }> } = {}): Alert[] {
  const out: Alert[] = [];
  const sm = sitemapCheck();
  if (sm.duplicates.length) out.push({ level: "critic", code: "SITEMAP_DUPLICAT", title: "Adrese de două ori în sitemap", text: `${sm.duplicates.length} adrese apar de mai multe ori.`, paths: sm.duplicates });
  if (sm.privateIn.length) out.push({ level: "critic", code: "SITEMAP_PRIVAT", title: "Pagini private în sitemap", text: "Sitemap-ul trimite Google spre pagini oprite în robots.txt.", paths: sm.privateIn });
  if (sm.badSlugs.length) out.push({ level: "avertisment", code: "ADRESA_CIUDATA", title: "Adrese cu litere mari, diacritice sau semne", text: "Adresele bune au doar litere mici fără diacritice, cifre și liniuțe.", paths: sm.badSlugs });

  if (o.gscState === "eroare" && o.gscError) out.push({ level: "critic", code: "GSC_EROARE", title: o.gscError.title, text: "Ultima întrebare la Search Console n-a mers, deci cuvintele cheie și indexarea nu se văd.", fix: o.gscError.fix });
  else if (o.gscState === "fara-cheie") out.push({ level: "avertisment", code: "GSC_NELEGAT", title: "Search Console nu e legat la panou", text: "Sitemap-ul e deja în Google, dar cuvintele căutate, afișările și starea indexării apar aici doar după legare.", fix: "Urmează pașii din fila Setări (o singură dată, cam 15 minute)." });
  else if (o.gscState === "fara-acces") out.push({ level: "critic", code: "GSC_FARA_ACCES", title: "Cheia nu are acces la carteaneamului.ro", text: "Contul de serviciu nu e adăugat ca utilizator la proprietate.", fix: "Search Console → Setări → Utilizatori și permisiuni → adaugă adresa contului de serviciu cu permisiunea Complet." });

  const queued = pages.filter((p) => p.gate?.startsWith("în coada"));
  if (queued.length) out.push({ level: "info", code: "IN_COADA", title: "Pagini care așteaptă să intre în Google", text: `${queued.length} pagini de comune sunt deja în site, dar intră în Google pe rând, prin motorul de publicare, ca să nu apară dintr-odată mii de pagini noi.`, paths: queued.map((p) => p.path) });
  const gated = pages.filter((p) => p.gate && !p.gate.startsWith("în coada"));
  if (gated.length) out.push({ level: "info", code: "SUBTIRE_EXCLUS", title: "Pagini subțiri ținute în afara Google (corect)", text: `${gated.length} pagini au prea puțin conținut propriu (nume cu sub ${NAME_MIN_WORDS} cuvinte proprii, adică fără frazele comune cu alte pagini de nume; comune mici cu un singur sat): rămân în site, dar cu „noindex” și fără sitemap. Când primesc text propriu, intră singure.`, paths: gated.map((p) => p.path) });

  const titles = new Map<string, string[]>();
  for (const p of pages.filter((x) => x.indexable)) titles.set(p.title, [...(titles.get(p.title) ?? []), p.path]);
  // Aceeași pagină în engleza britanică și cea americană (/en/… și /en-us/…) are voie să aibă același titlu: sunt legate prin
  // hreflang, iar Google arată fiecăruia varianta lui. Numărăm doar titlurile folosite de pagini cu adevărat diferite.
  const dupTitles = [...titles.values()].filter((v) => new Set(v.map((x) => splitLocalePath(x).path)).size > 1);
  if (dupTitles.length) out.push({ level: "avertisment", code: "TITLU_DUPLICAT", title: "Titluri la fel pe pagini diferite", text: `${dupTitles.length} titluri sunt folosite de mai multe pagini.`, paths: dupTitles.flat() });

  const longTitle = pages.filter((p) => p.indexable && p.title.length > 60 && p.category !== "hub");
  if (longTitle.length) out.push({ level: "info", code: "TITLU_LUNG", title: "Titluri lungi (peste 60 de semne)", text: "Google le taie în rezultate. Nu e o greșeală, dar cuvântul important trebuie să fie la început.", paths: longTitle.map((p) => p.path) });

  const badDesc = pages.filter((p) => p.indexable && p.description != null && (p.description.length < 70 || p.description.length > 165));
  if (badDesc.length) out.push({ level: "avertisment", code: "DESCRIERE", title: "Descrieri prea scurte sau prea lungi", text: "Descrierea bună are 70–160 de semne.", paths: badDesc.map((p) => p.path) });

  const thinGuides = pages.filter((p) => p.cluster.key === "ghid" && p.words != null && p.words < 300);
  if (thinGuides.length) out.push({ level: "avertisment", code: "GHID_SCURT", title: "Ghiduri scurte (sub 300 de cuvinte)", text: "Un ghid scurt se clasează greu. Merită completat.", paths: thinGuides.map((p) => p.path) });

  if (o.gscPages) {
    const near = pages.filter((p) => { const g = o.gscPages!.get(p.path); return g && g.position > 8 && g.position <= 20 && g.impressions >= 20; });
    if (near.length) out.push({ level: "info", code: "APROAPE_PAGINA_1", title: "Pagini aproape de prima pagină Google (locul 8–20)", text: "Cu puțin text în plus și câteva legături din alte pagini, pot urca pe prima pagină.", paths: near.map((p) => p.path) });
    const lowCtr = pages.filter((p) => { const g = o.gscPages!.get(p.path); return g && g.impressions >= 100 && g.clicks / g.impressions < 0.01; });
    if (lowCtr.length) out.push({ level: "avertisment", code: "CTR_MIC", title: "Văzute des în Google, dar apăsate rar", text: "Sub 1% din afișări devin clicuri: titlul și descrierea pot fi mai clare.", paths: lowCtr.map((p) => p.path) });
  }
  const order = { critic: 0, avertisment: 1, info: 2 };
  return out.sort((a, b) => order[a.level] - order[b.level]);
}
