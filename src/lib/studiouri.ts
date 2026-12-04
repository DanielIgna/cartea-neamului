/**
 * Studiourile partenere (Daniel, 02.12.2026).
 *
 * Etapa 1: pagina studioului Sector 5 din Sânnicolau Mare (decor de navă spațială), cu pozele și videourile lui Daniel.
 * Etapa 2: /studiouri-partenere, rețeaua de studiouri din țară și serviciul de design tematic și implementare, cu formular
 * care ajunge în Admin → CRM (organizație „studio_tematic” + deal „studio_retea” sau „design_tematic” + sarcină în „Azi”).
 *
 * Mesajul (verificat de două ori): totul duce la amintirile familiei păstrate în arbore. Studioul e locul unde familia face
 * poza; Cartea Neamului e locul unde poza rămâne, lângă bunici și străbunici. Designul tematic e prezentat ca felul în care
 * se fac aceste locuri pentru amintiri, nu ca o vânzare separată. Fără limbaj religios (regula de ton din 12.11.2026).
 * Fără prețuri scrise aici: prețurile sunt pe /produse și vin din Admin. Codul cu reducere se dă pe loc, în studio
 * (codul NEAM-XXXX al organizației din Admin → CRM), nu pe pagină.
 */
import { cleanEmail, txt } from "@/lib/crm";

export const STUDIO_HUB = "/studiouri-partenere";
export const SECTOR5_PATH = "/studiouri-partenere/sector-5-sannicolau-mare";
/** Paginile SEO (Daniel, 02.12.2026): zona Timișoara–Arad și designul tematic în toată țara (src/lib/studiouri-articole.ts). */
export const ZONE_PATH = "/studiouri-partenere/studio-foto-tematic-timisoara-arad";
export const DESIGN_PATH_STUDIO = "/studiouri-partenere/design-tematic-spatii-copii";
export const STORY_PATH = "/studiouri-partenere/sector-5-si-cartea-neamului";
/** Paginile pe nișe (Daniel, 02.12.2026: pensiuni, săli de evenimente, fotografi), în src/lib/studiouri-articole.ts. */
export const PENSIUNI_PATH = "/studiouri-partenere/pensiuni-colt-foto-de-familie";
export const SALI_PATH = "/studiouri-partenere/sali-de-evenimente-colt-foto-de-familie";
export const FOTOGRAFI_PATH = "/studiouri-partenere/fotografi-nunti-botezuri-familie";
/** Paginile locale din jurul Sector 5 (Daniel, 04.12.2026: „mai multe pagini bogate legate de Sector 5”), în src/lib/studiouri-articole.ts. */
export const ORAS_PATH = "/studiouri-partenere/sannicolau-mare-cu-copiii";
export const ABSOLVIRE_PATH = "/studiouri-partenere/poze-de-absolvire-si-poza-clasei";
/** Irene's World Interior Design Studio: partenerul care face calea A (design 3D și implementare); tot Daniel, altă identitate. */
export const IRENES_WORLD = { name: "Irene's World Interior Design Studio", url: "https://www.facebook.com/profile.php?id=100047348265209" };

/** Cele 4 feluri de parteneri (Daniel, 02.12.2026), cu un singur fir: locuri și oameni care fac amintiri de familie. */
export const PARTNER_CATEGORIES = {
  studio: { label: "Studiouri foto și spații tematice", line: "Un loc gândit pentru poza de familie, de absolvire sau de grup.", path: SECTOR5_PATH, crm: "studio_tematic" },
  pensiune: { label: "Pensiuni și locuri de vacanță în familie", line: "Vacanța cu copiii și bunicii, într-un colț de care își amintesc toți.", path: PENSIUNI_PATH, crm: "pensiune" },
  sala: { label: "Săli de evenimente", line: "La nuntă și la botez se adună tot neamul; un colț pentru poza de familie îi prinde pe toți.", path: SALI_PATH, crm: "sala_evenimente" },
  fotograf: { label: "Fotografi și videografi de nunți, botezuri și familie", line: "Voi le dați pozele; Cartea Neamului îi ajută să le păstreze pe generații.", path: FOTOGRAFI_PATH, crm: "fotograf" },
} as const;
export type PartnerCategory = keyof typeof PARTNER_CATEGORIES;
export const isPartnerCategory = (v: unknown): v is PartnerCategory => typeof v === "string" && v in PARTNER_CATEGORIES;
const DIR = "/studiouri-partenere/sector-5";

export type StudioImg = { src: string; width: number; height: number; alt: string; caption: string };
export type StudioVideo = { src: string; poster: string; width: number; height: number; title: string; caption: string; seconds: number; description: string };

export const SECTOR5 = {
  name: "Sector 5",
  city: "Sânnicolau Mare",
  county: "Timiș",
  street: "Str. Gheorghe Lazăr nr. 18",
  phone: "0773 537 502",
  phoneIntl: "+40773537502",
  site: "https://sector5nava.ro/wp/",
  /** Cine a făcut designul (Daniel, 02.12.2026): credit discret pe pagina studioului, link nofollow. */
  designBy: { name: "Irene's World Interior Design Studio", url: "https://www.facebook.com/profile.php?id=100047348265209" },
  sameAs: ["https://www.facebook.com/profile.php?id=61590441915435", "https://www.instagram.com/sector5nava/", "https://www.tiktok.com/@sector5nava", "https://www.youtube.com/@Sector5nava"],
};

/** 12 poze: rânduri pline în galerie la 2, 3 sau 4 coloane (Daniel, 02.12.2026). */
export const SECTOR5_IMAGES: StudioImg[] = [
  { src: `${DIR}/fatada.webp`, width: 900, height: 1200, alt: "Fațada studioului tematic Sector 5 din Sânnicolau Mare: perete albastru cu literele „Sector 5” și două uși albe în formă de ușă de navă spațială", caption: "Intrarea în Sector 5, Sânnicolau Mare" },
  { src: `${DIR}/sala-usi.webp`, width: 900, height: 1200, alt: "Sala principală a navei: tavan cu cer înstelat, lumini albe și trei uși colorate, albastru, verde și roșu, cu inscripțiile Misiune, Medicină și Armură", caption: "Sala cu cele trei uși: Misiune, Medicină, Armură" },
  { src: `${DIR}/puntea-de-comanda.webp`, width: 1200, height: 900, alt: "Puntea de comandă a navei: pupitru alb cu butoane și o fereastră mare luminată spre planeta Pământ", caption: "Puntea de comandă, cu fereastra spre Pământ" },
  { src: `${DIR}/poarta-pesterii.webp`, width: 900, height: 1200, alt: "Ușă albă de navă spațială încadrată de un perete de stâncă cu mușchi verde și ferigi", caption: "Poarta din stâncă, cu mușchi și ferigi" },
  { src: `${DIR}/fereastra-spre-stele.webp`, width: 900, height: 1200, alt: "Colț al navei cu ușă rotundă luminată, perete de stâncă cu plante și fereastră spre stele", caption: "Fereastra spre stele" },
  { src: `${DIR}/panou-de-comanda.webp`, width: 900, height: 1200, alt: "Panou de comandă cu butoane și comutatoare, cu inscripțiile Start și Engine control panel", caption: "Panoul de comandă: pornim călătoria" },
  { src: `${DIR}/mission-control.webp`, width: 900, height: 1200, alt: "Intrarea Mission Control de lângă Sector 5, cu ușă în formă de ușă de navă și firma albastră", caption: "Mission Control, lângă intrarea în navă" },
  { src: `${DIR}/fatada-copac.webp`, width: 900, height: 1200, alt: "Fațada albastră Sector 5 văzută din stradă, cu un copac în față și cerul cu nori", caption: "Sector 5 văzut din stradă" },
  { src: `${DIR}/peretele-de-stanca.webp`, width: 900, height: 1200, alt: "Perete de stâncă cu mușchi și ferigi lângă o ușă metalică de navă, sub tavanul cu cer înstelat", caption: "Peretele de stâncă de sub cerul înstelat" },
  { src: `${DIR}/usile-misiune-medicina-armura.webp`, width: 900, height: 1200, alt: "Cele trei uși ale navei, albastră, verde și roșie, cu inscripțiile Misiune, Medicina și Armura, sub un tavan cu cer înstelat", caption: "Ușile Misiune, Medicina și Armura" },
  { src: `${DIR}/fatada-noaptea.webp`, width: 900, height: 1200, alt: "Fațada Sector 5 noaptea, cu literele luminate și conturul ușilor de navă în lumină caldă", caption: "Sector 5 noaptea" },
  { src: `${DIR}/hublou-lumina.webp`, width: 675, height: 1200, alt: "Hublou octogonal luminat, cu umbre de frunze, într-un perete alb cu lumini", caption: "Hubloul cu lumină" },
];

export const SECTOR5_VIDEOS: StudioVideo[] = [
  { src: `${DIR}/intrarea.mp4`, poster: `${DIR}/intrarea-poster.webp`, width: 478, height: 850, title: "Intrarea în Sector 5, Sânnicolau Mare", caption: "Fațada și intrarea, de pe stradă (fără sunet)", seconds: 11, description: "Fațada albastră a studioului tematic Sector 5 din Sânnicolau Mare, județul Timiș, cu ușile în formă de uși de navă spațială, filmată de pe stradă." },
  { src: `${DIR}/de-la-concept-la-interior.mp4`, poster: `${DIR}/de-la-concept-la-interior-poster.webp`, width: 478, height: 850, title: "Sector 5 Sânnicolau Mare: de la designul 3D la interior", caption: "Întâi pe ecran, apoi în realitate: interiorul navei (fără sunet)", seconds: 34, description: "Interiorul studioului tematic Sector 5 din Sânnicolau Mare, întâi în desenul 3D de pe laptop, apoi în realitate: sala cu ușile Misiune, Medicina și Armura, puntea de comandă și peretele de stâncă." },
  { src: `${DIR}/de-la-concept-la-fatada.mp4`, poster: `${DIR}/de-la-concept-la-fatada-poster.webp`, width: 478, height: 850, title: "Sector 5 Sânnicolau Mare: fațada, de la 3D la realitate", caption: "Fațada gândită în 3D și fațada de azi (fără sunet)", seconds: 28, description: "Fațada studioului tematic Sector 5 din Sânnicolau Mare, județul Timiș, întâi în desenul 3D, apoi așa cum arată azi pe stradă." },
];

export const SECTOR5_TEXT = {
  metaTitle: "Sector 5 Sânnicolau Mare (Timiș): studio foto tematic",
  metaDescription: "Sector 5, Sânnicolau Mare (Timiș): decor de navă spațială pentru poze de familie, de absolvire și de grup, păstrate apoi în arborele familiei.",
  label: "Studio partener · Sânnicolau Mare, Timiș",
  h1: "Sector 5 Sânnicolau Mare (jud. Timiș): studio tematic pentru poze de familie, de absolvire și de grup",
  intro: [
    "Sector 5 este un spațiu tematic din Sânnicolau Mare, amenajat ca o navă spațială: cer înstelat pe tavan, puntea de comandă cu fereastra spre Pământ, uși de navă și o peșteră cu mușchi și ferigi. Copiii vin aici la activități și jocuri, iar familiile și grupurile vin să-și facă poze împreună.",
    "Atenție la nume: Sector 5 este numele unui spațiu tematic din orașul Sânnicolau Mare, județul Timiș, aproape de Timișoara și Arad. Nu are legătură cu Sectorul 5 al Bucureștiului.",
    "Pentru noi, o poză de familie e o pagină din povestea neamului. De aceea Sector 5 e studio partener Cartea Neamului: poza făcută azi, cu copiii, părinții și bunicii, rămâne în arborele familiei, lângă cei care au fost înainte. O călătorie din trecut spre viitor.",
  ],
  forWhoTitle: "Pentru cine e Sector 5",
  forWho: [
    "familii care vor o poză cu toate generațiile: copii, părinți, bunici;",
    "absolvenți de clasa a IV-a, a VIII-a și a XII-a, pentru poza de grup sau poze individuale la final de an;",
    "grupuri de prieteni, colegi sau clase, la final de an școlar, de 1 Iunie, de Crăciun sau de Paște;",
    "copii care vin la activități recreative și jocuri de echipă, cu un animator;",
    "oricine vrea o poză într-un decor care nu seamănă cu nimic din jur.",
  ],
  journeyTitle: "O călătorie din trecut spre viitor",
  journey: [
    "Nava e un decor despre viitor. Arborele familiei e despre trecut: de unde venim, cine au fost bunicii și străbunicii noștri. Între ele stă poza de azi.",
    "Peste 20 sau 50 de ani, nepoții se vor uita la poza de la Sector 5 și vor vrea să știe cine e fiecare om din ea. Dacă poza stă în Cartea Neamului, la fiecare persoană din arbore, răspunsul e acolo: numele, anul, locul și povestea.",
  ],
  stepsTitle: "Cum ajunge poza în arborele familiei",
  steps: [
    "Faceți pozele la Sector 5, singuri sau cu un fotograf.",
    "Creați arborele familiei pe Cartea Neamului: primele 7 zile sunt gratuite, fără card.",
    "Puneți poza la fiecare persoană din ea, cu data și locul. Adăugați și o amintire scrisă sau înregistrată cu vocea bunicilor, în lada cu amintiri.",
    "Rudele văd poza în arbore, de pe telefonul lor, și pot adăuga ce știu. Mai târziu, pozele intră și în Cartea familiei în PDF.",
  ],
  benefitTitle: "Ce primesc familiile care vin la Sector 5",
  benefit: "Familiile care își fac pozele la Sector 5 primesc pe loc, la studio, un cod de reducere pentru primul an din planul Basic. Codul se pune singur la plată, prin linkul sau codul QR primit la studio.",
  ctaTree: "Creează arborele familiei",
  ctaPlans: "Vezi planurile",
  galleryTitle: "Cum arată Sector 5",
  videosTitle: "Sector 5 în mișcare",
  videosNote: "Videourile pornesc doar când apeși pe ele și sunt fără sunet, ca pagina să se încarce repede.",
  visitTitle: "Unde găsești Sector 5",
  visitNote: "Pentru program, prețuri și rezervări, întreabă direct echipa Sector 5. Cartea Neamului nu face rezervări pentru studio.",
  networkTitle: "Ai un spațiu asemănător în alt oraș?",
  networkText: "Sector 5 este primul studio partener. Dacă ai un studio foto sau un spațiu tematic, sau vrei să faci unul, vezi cum intri în rețeaua de studiouri partenere.",
  networkCta: "Studiouri partenere din țară",
  zoneCta: "Venim din Timișoara sau Arad: cum ajungem",
  designCta: "Design tematic pentru un spațiu ca acesta",
  storyCta: "Cum ajunge poza în arborele familiei",
};

export const SECTOR5_FAQ: { q: string; a: string }[] = [
  { q: "Unde se află Sector 5?", a: `În Sânnicolau Mare, județul Timiș, pe ${SECTOR5.street}.` },
  { q: "Sector 5 Sânnicolau Mare e același lucru cu Sectorul 5 din București?", a: "Nu. Sector 5 este numele unui studio tematic din orașul Sânnicolau Mare, județul Timiș, în vestul țării. Nu are nicio legătură cu Sectorul 5 al Bucureștiului." },
  { q: "Ce fel de poze se pot face la Sector 5?", a: "Poze de familie cu mai multe generații, poze de absolvire pentru clasa a IV-a, a VIII-a și a XII-a, poze de grup și poze individuale, într-un decor de navă spațială." },
  { q: "Cum ajung pozele în arborele familiei?", a: "Creezi arborele familiei pe Cartea Neamului (7 zile gratuite, fără card) și pui fiecare poză la persoanele din ea, cu data și locul. Rudele o văd de pe telefonul lor." },
  { q: "Primesc o reducere la Cartea Neamului dacă vin la Sector 5?", a: "Primești la studio un cod de reducere pentru primul an din planul Basic. Codul se pune singur la plată, prin linkul sau codul QR primit." },
  { q: "Pot face rezervări pe Cartea Neamului?", a: "Nu încă. Pentru program, prețuri și rezervări vorbești direct cu echipa Sector 5." },
];

export const HUB_TEXT = {
  metaTitle: "Parteneri Cartea Neamului: locuri pentru amintiri de familie",
  metaDescription: "Studiouri foto, pensiuni, săli de evenimente și fotografi unde familiile își fac amintiri, păstrate apoi în arbore. Design 3D sau partener în rețea.",
  label: "Parteneri pentru amintiri de familie",
  h1: "Locuri și oameni care fac amintiri de familie",
  intro: [
    "Cartea Neamului păstrează amintirile unei familii: arborele, pozele, poveștile și vocile bunicilor. Partenerii noștri sunt locurile și oamenii unde se nasc amintirile noi: un studio tematic, o pensiune unde copiii merg în vacanță cu bunicii, o sală unde se adună tot neamul la nuntă sau la botez, un fotograf care prinde toate fețele într-o poză.",
    "Legătura e simplă: voi faceți poza, Cartea Neamului o păstrează în povestea familiei, pentru nepoți.",
  ],
  howTitle: "Cum se leagă totul",
  how: [
    { t: "Familia vine la voi", d: "La studio, în vacanță, la nuntă, la botez sau la o ședință foto." },
    { t: "Face poze împreună", d: "Copiii, părinții și bunicii, în același cadru, într-un loc de care își vor aminti." },
    { t: "Pozele ajung în arbore", d: "La fiecare persoană din ele, cu data și locul, unde le văd toate rudele." },
  ],
  categoriesTitle: "Cu cine lucrăm",
  pathsTitle: "Două căi de colaborare",
  pathA: {
    title: "A. Design tematic 3D și implementare la cheie",
    who: "Pentru spații care vor un loc nou: o sală, un colț de poze, o cameră tematică.",
    by: "Face Irene's World Interior Design Studio, partenerul de design din rețeaua Cartea Neamului, care a gândit și Sector 5.",
    cta: "Vreau un spațiu tematic",
  },
  pathB: {
    title: "B. Partener în rețea, cu un beneficiu pentru familii",
    who: "Pentru locuri și fotografi care există deja și nu au nevoie de decor nou.",
    list: [
      "o pagină a ta pe carteaneamului.ro, scrisă ca să fii găsit în Google de cei din zona ta;",
      "un cod QR pentru familiile care trec pragul tău: reducere la primul an pe Cartea Neamului;",
      "legătura cu familii, școli și grupuri care caută un loc sau un fotograf pentru amintiri.",
    ],
    cta: "Vreau să intru în rețea",
  },
  whyNote: "Condițiile le stabilim împreună, după o discuție. Nu promitem nimic ce nu putem face.",
  listTitle: "Primul partener: Sector 5",
  designTitle: "Exemplu: Sector 5, de pe ecran în realitate",
  design: [
    "Sector 5 din Sânnicolau Mare (jud. Timiș) a fost gândit de Irene's World Interior Design Studio de la idee până la ultimul detaliu: povestea locului, desenul în 3D și amenajarea. Apoi a intrat în rețeaua Cartea Neamului, cu pagina lui și codul pentru familii.",
  ],
  designStepsTitle: "Cum lucrează Irene's World, pas cu pas",
  designSteps: [
    { t: "Tema și povestea locului", d: "Se pornește de la spațiul tău și de la cine vine la tine: o navă spre viitor, o casă bătrânească, o pădure, un sat de altădată." },
    { t: "Designul în 3D", d: "Vezi locul pe ecran înainte să existe, cu pereții, luminile, ușile și colțurile pentru poze." },
    { t: "Implementarea", d: "Amenajarea e coordonată până la deschidere, ca locul să arate ca în desen." },
    { t: "Intrarea în rețea", d: "Locul primește pagina lui pe Cartea Neamului și codul pentru familii." },
  ],
  designVideoNote: "Mai jos: Sector 5, întâi în desenul 3D de pe ecran, apoi în realitate.",
  formTitle: "Scrie-ne",
  formIntro: "Spune-ne cine ești și ce cale ți se potrivește. Îți răspundem pe email, de obicei în 1–2 zile lucrătoare.",
};

/* ---------- Codul QR din studio ---------- */

/**
 * Legătura fixă din QR-ul pus în studio (carteaneamului.ro/studio/<slug>): la prima scanare se face singură organizația din
 * Admin → CRM și codul ei NEAM-XXXX (90% la Basic, primul an, același cupon ca NEAM90); apoi trimite la /cod/<COD>.
 * Studioul e trecut și în City Partners (Admin → Parteneri, categoria „Studiouri și laboratoare foto”), cu legătura lui de
 * recomandare: cine scanează primește cookie-ul de recomandare, deci conturile aduse se văd la partener, ca la magazine.
 * QR-ul tipărit rămâne bun chiar dacă codul se schimbă în CRM.
 */
export const STUDIO_QR: Record<string, { nume: string; localitate: string; judet: string; judetCod: string; adresa: string; site: string; telefon: string; page: string }> = {
  "sector-5": { nume: SECTOR5.name, localitate: SECTOR5.city, judet: SECTOR5.county, judetCod: "TM", adresa: SECTOR5.street, site: SECTOR5.site, telefon: SECTOR5.phone, page: SECTOR5_PATH },
};
export const studioQrPath = (slug: string) => `/studio/${slug}`;

/* ---------- Formularul (Etapa 2) ---------- */

export const STUDIO_KINDS = {
  retea: "B. Partener în rețea: am deja un loc sau lucrez ca fotograf",
  design: "A. Design tematic 3D și implementare la cheie (Irene's World)",
} as const;
export type StudioKind = keyof typeof STUDIO_KINDS;
export const isStudioKind = (v: unknown): v is StudioKind => typeof v === "string" && v in STUDIO_KINDS;

export const STUDIO_DESIGN_CONSENT = "Vreau să fiu contactat și de Irene's World Interior Design Studio pentru proiecte de design tematic (opțional).";
export const STUDIO_CONSENT = "Sunt de acord ca datele de mai sus să fie folosite doar ca să primesc un răspuns despre colaborare.";

export type StudioForm = { tip: StudioKind; categorie: PartnerCategory; acordDesign: boolean; nume: string; localitate: string; judet: string | null; rol: string | null; email: string; telefon: string | null; site: string | null; mesaj: string | null };

export function checkStudioForm(f: Record<string, unknown>): { ok: StudioForm } | { error: string } {
  const tip = isStudioKind(f.tip) ? f.tip : null;
  if (!tip) return { error: "Alege calea: design tematic (A) sau partener în rețea (B)." };
  const categorie: PartnerCategory = isPartnerCategory(f.categorie) ? f.categorie : "studio";
  const nume = txt(f.nume, 200);
  if (!nume) return { error: "Scrie numele locului, al firmei sau numele tău de fotograf." };
  const localitate = txt(f.localitate, 120);
  if (!localitate) return { error: "Scrie orașul sau localitatea." };
  const email = cleanEmail(f.email);
  if (!email) return { error: "Adresa de email nu pare bună." };
  if (f.consent !== "on" && f.consent !== true) return { error: "Bifează acordul ca să-ți putem răspunde." };
  return { ok: { tip, categorie, acordDesign: f.acordDesign === "on" || f.acordDesign === true, nume, localitate, judet: txt(f.judet, 60), rol: txt(f.rol, 120), email, telefon: txt(f.telefon, 40), site: txt(f.site, 200), mesaj: txt(f.mesaj, 2000) } };
}

/* ---------- Datele structurate ---------- */

export function sector5JsonLd(siteUrl: string) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "LocalBusiness",
        "@id": `${siteUrl}${SECTOR5_PATH}#studio`,
        name: `${SECTOR5.name} ${SECTOR5.city}`,
        alternateName: ["Sector 5 Sânnicolau Mare", "Sector 5 Timiș", "Sector 5 nava"],
        disambiguatingDescription: "Studio tematic din orașul Sânnicolau Mare, județul Timiș; nu are legătură cu Sectorul 5 din București.",
        hasMap: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${SECTOR5.street}, ${SECTOR5.city}, ${SECTOR5.county}`)}`,
        areaServed: ["Sânnicolau Mare", "Timișoara", "Arad", "Jimbolia", "Cenad", "Lovrin", "Periam", "Pecica", "Nădlac", "județul Timiș", "județul Arad"].map((name) => ({ "@type": "Place", name })),
        description: "Spațiu tematic amenajat ca o navă spațială, pentru activități ale copiilor și poze de familie, de absolvire și de grup.",
        url: SECTOR5.site,
        telephone: SECTOR5.phoneIntl,
        image: SECTOR5_IMAGES.slice(0, 3).map((i) => `${siteUrl}${i.src}`),
        address: { "@type": "PostalAddress", streetAddress: SECTOR5.street, addressLocality: SECTOR5.city, addressRegion: SECTOR5.county, addressCountry: "RO" },
        sameAs: SECTOR5.sameAs,
      },
      ...SECTOR5_VIDEOS.map((v) => videoLd(siteUrl, v)),
      {
        "@type": "FAQPage",
        mainEntity: SECTOR5_FAQ.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
      },
    ],
  };
}

/** VideoObject pentru Google Video (pagina de vizionare e pagina studioului). */
export function videoLd(siteUrl: string, v: StudioVideo) {
  return {
    "@type": "VideoObject", name: v.title, description: v.description, thumbnailUrl: [`${siteUrl}${v.poster}`], contentUrl: `${siteUrl}${v.src}`,
    uploadDate: "2026-12-02T12:00:00+02:00", duration: `PT${v.seconds}S`, inLanguage: "ro",
    contentLocation: { "@type": "Place", name: `${SECTOR5.name}, ${SECTOR5.city}, județul ${SECTOR5.county}` },
  };
}

