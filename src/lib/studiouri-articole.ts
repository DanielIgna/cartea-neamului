/**
 * Cele două pagini SEO ale studiourilor partenere (Daniel, 02.12.2026): puține și bogate, nu multe subțiri (motorul de
 * pagini pe localități e oprit până crește indexarea).
 * - zona Timișoara–Arad: familiile, școlile și grădinițele din vestul țării care caută un loc pentru poze tematice;
 * - designul tematic în toată țara: antreprenorii care vor un spațiu pentru copii, un studio foto sau un loc de evenimente.
 * Peste tot „Sector 5 Sânnicolau Mare, jud. Timiș”, ca să nu fie confundat cu Sectorul 5 din București. Fără limbaj religios,
 * fără prețuri scrise de mână.
 */
import { DESIGN_PATH_STUDIO, SECTOR5, SECTOR5_IMAGES, SECTOR5_PATH, SECTOR5_VIDEOS, STUDIO_HUB, ZONE_PATH, type StudioImg, type StudioVideo } from "@/lib/studiouri";

export type ArticleSection = { h2: string; paras?: string[]; list?: string[]; links?: { href: string; label: string }[] };
export type StudioArticle = {
  path: string; crumb: string; metaTitle: string; metaDescription: string; label: string; h1: string; lead: string[];
  hero: StudioImg; sections: ArticleSection[]; images: StudioImg[]; videos: StudioVideo[]; faq: { q: string; a: string }[];
  cta: { href: string; label: string }[];
};

const img = (name: string) => SECTOR5_IMAGES.find((i) => i.src.endsWith(`/${name}.webp`))!;

export const ZONE_ARTICLE: StudioArticle = {
  path: ZONE_PATH,
  crumb: "Studio foto tematic Timișoara–Arad",
  metaTitle: "Studio foto tematic lângă Timișoara și Arad: Sector 5",
  metaDescription: "Poze de familie, de absolvire și de grup într-un decor de navă spațială, la Sector 5 Sânnicolau Mare (Timiș), la o oră de Timișoara și Arad.",
  label: "Banat · Timiș și Arad",
  h1: "Studio foto tematic în zona Timișoara–Arad: Sector 5 Sânnicolau Mare, jud. Timiș",
  lead: [
    "Dacă locuiești în Timișoara, Arad sau într-un oraș ori sat din jur și cauți un loc deosebit pentru poze de familie, pentru poza clasei la final de an sau pentru o zi cu copiii, cel mai apropiat studio partener Cartea Neamului este Sector 5, în Sânnicolau Mare, județul Timiș.",
    "Sector 5 este amenajat ca o navă spațială: tavan cu cer înstelat, uși de navă cu inscripțiile Misiune, Medicina și Armura, o punte de comandă cu fereastră spre Pământ și un perete de stâncă cu mușchi și ferigi. Numele vine de la nava din poveste, nu de la Sectorul 5 din București: studioul e în vestul țării, aproape de granița cu Ungaria.",
  ],
  hero: img("usile-misiune-medicina-armura"),
  sections: [
    {
      h2: "Pentru cine merită drumul",
      list: [
        "familii din Timișoara, Arad și împrejurimi care vor o poză cu copiii, părinții și bunicii, într-un decor care nu seamănă cu un studio obișnuit;",
        "clase care termină a IV-a, a VIII-a sau a XII-a și vor o poză de grup altfel decât în sala de clasă;",
        "grădinițe și școli care caută o activitate tematică pentru o zi de 1 Iunie, de Crăciun sau de final de an;",
        "fotografi din Banat care au nevoie de un decor gata făcut pentru ședințe cu copii sau cu familii;",
        "grupuri de prieteni sau colegi care vor o amintire comună.",
      ],
    },
    {
      h2: "Cât de departe e Sânnicolau Mare",
      paras: [
        "Sânnicolau Mare este cel mai vestic oraș al României, în nord-vestul județului Timiș. Din Timișoara și din Arad se ajunge cu mașina în aproximativ o oră; din Jimbolia, Lovrin, Periam, Cenad sau Pecica, în mai puțin.",
        `Studioul e pe ${SECTOR5.street}, în Sânnicolau Mare. Pe pagina studioului găsești harta, telefonul și site-ul Sector 5, unde întrebi direct de program și de rezervări.`,
      ],
      links: [{ href: SECTOR5_PATH, label: "Pagina Sector 5 Sânnicolau Mare, cu harta și toate pozele" }],
    },
    {
      h2: "Localitățile din jur",
      paras: [
        "Pe lângă Timișoara și Arad, Sector 5 e aproape pentru familiile și școlile din Jimbolia, Cenad, Dudeștii Vechi, Tomnatic, Lovrin, Periam, Saravale, Teremia Mare, Comloșu Mare, Biled și Variaș, în județul Timiș, și din Pecica, Nădlac și Sânpetru German, în județul Arad.",
        "Pentru o clasă sau o grădiniță din aceste localități, drumul până la Sânnicolau Mare e scurt, iar ziua poate fi legată de o activitate pentru copii și de poza de grup, în același loc.",
      ],
    },
    {
      h2: "De ce un decor despre viitor, pentru amintiri de familie",
      paras: [
        "Nava e un decor despre viitor, iar arborele familiei e despre trecut: de unde venim, cine au fost bunicii și străbunicii noștri. Între ele stă poza de azi, cu copiii care vor duce povestea mai departe.",
        "De aceea Sector 5 e studio partener Cartea Neamului. Poza făcută acolo nu rămâne doar în telefon: o puneți în arborele familiei, la fiecare persoană din ea, cu data și locul, iar peste ani nepoții știu cine e fiecare.",
      ],
    },
    {
      h2: "Cum păstrezi pozele după ședința foto",
      list: [
        "creezi arborele familiei pe Cartea Neamului (primele 7 zile sunt gratuite, fără card);",
        "pui fiecare poză la persoanele din ea, cu data și locul;",
        "adaugi o amintire scrisă sau vocea bunicilor, în lada cu amintiri;",
        "rudele văd poza de pe telefonul lor și pot adăuga ce știu.",
      ],
      paras: ["Familiile care vin la Sector 5 primesc la studio, prin codul QR, o reducere de 90% pentru primul an din planul Basic."],
    },
    {
      h2: "Ai un spațiu în Timișoara, Arad sau în alt oraș?",
      paras: [
        "Rețeaua studiourilor partenere abia începe. Dacă ai un studio foto, un loc de joacă sau un spațiu de evenimente în Timișoara, Arad, Oradea sau în orice alt oraș din România, poți intra în rețea. Dacă vrei să faci unul nou, Irene's World Interior Design Studio, care a gândit Sector 5, poate face tema, designul și amenajarea.",
      ],
      links: [
        { href: STUDIO_HUB, label: "Studiouri partenere: cum intri în rețea" },
        { href: DESIGN_PATH_STUDIO, label: "Design tematic pentru spații pentru copii și studiouri foto" },
      ],
    },
  ],
  images: ["sala-usi", "puntea-de-comanda", "fatada-noaptea"].map(img),
  videos: SECTOR5_VIDEOS.filter((v) => v.src.endsWith("/intrarea.mp4")),
  faq: [
    { q: "Unde e cel mai apropiat studio foto tematic de Timișoara?", a: "Studioul partener Cartea Neamului cel mai apropiat este Sector 5, în Sânnicolau Mare, județul Timiș, la aproximativ o oră cu mașina de Timișoara." },
    { q: "Sector 5 din Sânnicolau Mare are legătură cu Sectorul 5 din București?", a: "Nu. Sector 5 este numele unui studio tematic din orașul Sânnicolau Mare, județul Timiș. Nu are legătură cu Sectorul 5 al Bucureștiului." },
    { q: "Pot veni cu o clasă din Arad pentru poza de final de an?", a: "Da. Sector 5 face ședințe foto de grup pentru clase. Pentru program și rezervări vorbești direct cu echipa Sector 5; datele de contact sunt pe pagina studioului." },
    { q: "Ce fac cu pozele după aceea?", a: "Le poți păstra în arborele familiei pe Cartea Neamului, la fiecare persoană din ele. Familiile care vin la Sector 5 primesc la studio un cod de 90% reducere pentru primul an din planul Basic." },
  ],
  cta: [
    { href: SECTOR5_PATH, label: "Vezi Sector 5 Sânnicolau Mare" },
    { href: "/intrare?mod=cont-nou&src=sector-5", label: "Creează arborele familiei" },
  ],
};

export const DESIGN_ARTICLE: StudioArticle = {
  path: DESIGN_PATH_STUDIO,
  crumb: "Design tematic pentru spații",
  metaTitle: "Design tematic pentru spații de joacă și studiouri foto",
  metaDescription: "Concept, design 3D și amenajare pentru locuri de joacă, studiouri foto și spații de evenimente din România, gândite pentru amintiri de familie.",
  label: "Studiouri partenere · toată țara",
  h1: "Design tematic și amenajare pentru spații de joacă, studiouri foto și locuri de evenimente din România",
  lead: [
    "Un spațiu tematic bun nu e doar frumos. E un loc în care copiii vor să revină, iar părinții și bunicii vor să-și facă o poză împreună. Pentru Cartea Neamului, asta înseamnă un loc unde se fac amintiri de familie.",
    "Sector 5 din Sânnicolau Mare, județul Timiș, a fost gândit de Irene's World Interior Design Studio, partenerul de design din rețeaua Cartea Neamului, de la idee până la ultimul detaliu: povestea locului, desenul în 3D și amenajarea. Același drum îl poate face pentru un spațiu din orașul tău, oriunde în România.",
  ],
  hero: img("sala-usi"),
  sections: [
    {
      h2: "Pentru cine e",
      list: [
        "antreprenori care deschid un loc de joacă, un spațiu de activități pentru copii sau un loc pentru petreceri;",
        "fotografi și studiouri foto care vor un decor tematic permanent, pentru familii, absolvenți și grupuri;",
        "școli private, grădinițe și centre de după-școală care vor o sală tematică;",
        "cafenele, librării sau spații comunitare care vor un colț de poveste pentru copii și familii.",
      ],
    },
    {
      h2: "Cum lucrează Irene's World, pas cu pas",
      list: [
        "Tema și povestea locului: se pornește de la spațiul tău, de la oamenii care vin la tine și de la ce vrei să simtă când intră.",
        "Designul 3D: vezi locul pe ecran înainte să existe, cu pereții, luminile, ușile și colțurile pentru poze.",
        "Amenajarea: lucrarea e coordonată până la deschidere, ca locul să arate ca în desen.",
        "Intrarea în rețea: locul primește pagina lui pe Cartea Neamului și codul pentru familii.",
      ],
      paras: ["Videourile de mai jos arată exact acest drum la Sector 5: întâi desenul de pe ecran, apoi locul adevărat."],
    },
    {
      h2: "Teme care leagă trecutul de viitor",
      paras: [
        "Tema se alege împreună cu tine; cele mai potrivite sunt temele care spun o poveste despre familie și timp: o navă spre viitor, ca la Sector 5; o casă bătrânească, cu tindă și ladă de zestre; un sat de altădată; o pădure; un atelier de meșteșuguri; o gară veche din care pleacă trenul copilăriei.",
        "Fiecare temă are colțuri gândite pentru poze: un loc pentru toată familia, unul pentru grupuri mari, unul pentru copii singuri. Pozele făcute acolo ajung apoi în arborele familiei.",
      ],
    },
    {
      h2: "Unde lucrăm",
      paras: [
        "Primul spațiu, Sector 5, este în Banat, la Sânnicolau Mare, aproape de Timișoara și Arad. Căutăm parteneri în toată țara: în Banat și Crișana (Timișoara, Arad, Oradea), în Transilvania (Cluj-Napoca, Brașov, Sibiu, Târgu Mureș, Alba Iulia), în Moldova (Iași, Suceava, Bacău), în Muntenia și București, în Oltenia (Craiova, Râmnicu Vâlcea) și în Dobrogea (Constanța).",
        "Contează mai mult spațiul și omul care îl va ține deschis decât orașul. Scrie-ne și vedem împreună dacă se potrivește.",
      ],
    },
    {
      h2: "De ce prin Cartea Neamului",
      paras: [
        "Cartea Neamului e o platformă pentru arborele familiei, unde se păstrează poze, povești și vocile bunicilor. Un spațiu partener e locul unde familiile fac amintirile noi; arborele e locul unde ele rămân. Pentru tine, asta înseamnă o pagină pe carteaneamului.ro și un cod pentru familiile care vin la tine; pentru familii, un motiv în plus să păstreze poza.",
      ],
      links: [
        { href: STUDIO_HUB, label: "Studiouri partenere: cum intri în rețea" },
        { href: ZONE_PATH, label: "Studio foto tematic în zona Timișoara–Arad" },
      ],
    },
  ],
  images: ["fatada", "puntea-de-comanda", "peretele-de-stanca"].map(img),
  videos: SECTOR5_VIDEOS.filter((v) => v.src.includes("concept")),
  faq: [
    { q: "Lucrați și în alte orașe decât Timișoara?", a: "Da. Primul spațiu este Sector 5 din Sânnicolau Mare, județul Timiș, dar căutăm parteneri în toată România." },
    { q: "Ce primesc dacă spațiul meu intră în rețea?", a: "O pagină a spațiului pe carteaneamului.ro, cu poze și videouri, și un cod de reducere pentru familiile care vin la tine. Condițiile le stabilim împreună, după o discuție." },
    { q: "Pot vedea designul înainte de amenajare?", a: "Da. Irene's World Interior Design Studio lucrează cu un desen 3D în care vezi pereții, luminile și colțurile pentru poze înainte să înceapă lucrarea." },
    { q: "Cât costă?", a: "Depinde de mărimea spațiului și de temă; oferta o face Irene's World Interior Design Studio. Scrie-ne în formularul de pe pagina studiourilor partenere și îți răspundem pe email." },
  ],
  cta: [
    { href: `${STUDIO_HUB}?pentru=design#formular`, label: "Cere design tematic" },
    { href: SECTOR5_PATH, label: "Vezi Sector 5 Sânnicolau Mare" },
  ],
};

export const STUDIO_ARTICLES = [ZONE_ARTICLE, DESIGN_ARTICLE];

/** Pozele și videourile paginilor studiourilor, pentru sitemap (image:image și video:video). */
export function studioSitemapMedia(path: string): { images?: string[]; videos?: { thumb: string; title: string; description: string; content: string; seconds: number }[] } {
  const vids = (list: StudioVideo[]) => list.map((v) => ({ thumb: v.poster, title: v.title, description: v.description, content: v.src, seconds: v.seconds }));
  if (path === SECTOR5_PATH) return { images: SECTOR5_IMAGES.map((i) => i.src), videos: vids(SECTOR5_VIDEOS) };
  if (path === STUDIO_HUB) return { images: [SECTOR5_IMAGES[0].src], videos: vids(SECTOR5_VIDEOS.filter((v) => v.src.includes("concept"))) };
  const a = STUDIO_ARTICLES.find((x) => x.path === path);
  return a ? { images: [a.hero, ...a.images].map((i) => i.src), videos: vids(a.videos) } : {};
}
