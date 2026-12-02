/**
 * Cele două pagini SEO ale studiourilor partenere (Daniel, 02.12.2026): puține și bogate, nu multe subțiri (motorul de
 * pagini pe localități e oprit până crește indexarea).
 * - zona Timișoara–Arad: familiile, școlile și grădinițele din vestul țării care caută un loc pentru poze tematice;
 * - designul tematic în toată țara: antreprenorii care vor un spațiu pentru copii, un studio foto sau un loc de evenimente.
 * Peste tot „Sector 5 Sânnicolau Mare, jud. Timiș”, ca să nu fie confundat cu Sectorul 5 din București. Fără limbaj religios,
 * fără prețuri scrise de mână.
 */
import { STORY_PATH, DESIGN_PATH_STUDIO, SECTOR5, SECTOR5_IMAGES, SECTOR5_PATH, SECTOR5_VIDEOS, STUDIO_HUB, ZONE_PATH, type StudioImg, type StudioVideo } from "@/lib/studiouri";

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
        { href: STORY_PATH, label: "Sector 5 și Cartea Neamului: cum ajunge poza în arborele familiei" },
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

/**
 * Povestea colaborării (Daniel, 02.12.2026: „alt seo pentru cartea neamului în care vorbim de colaborarea cu sector 5”). Alt unghi
 * decât pagina Sector 5 (care descrie locul) și decât Timișoara–Arad (cum ajungi): aici e drumul pozei de familie, din studio în
 * arbore, și cine ce face (Sector 5 primește familiile, Irene's World a făcut designul, Cartea Neamului păstrează amintirile).
 */
export const STORY_ARTICLE: StudioArticle = {
  path: STORY_PATH,
  crumb: "Sector 5 și Cartea Neamului",
  metaTitle: "Sector 5 și Cartea Neamului: poza de familie, în arbore",
  metaDescription: "Cum ajunge poza făcută la Sector 5 Sânnicolau Mare (Timiș) în arborele familiei pe Cartea Neamului: colaborarea, codul pentru familii și pașii.",
  label: "Parteneriat · Sânnicolau Mare, jud. Timiș",
  h1: "Sector 5 și Cartea Neamului: cum ajunge poza de familie din studio în arborele familiei",
  lead: [
    "Cele mai multe poze de familie se pierd fără zgomot. Rămân într-un telefon schimbat, într-un cont uitat sau într-un dosar fără nume. Peste 30 de ani, nepoții găsesc o poză frumoasă și nu mai știu cine e omul de lângă bunica.",
    "De aici a pornit colaborarea dintre Cartea Neamului și Sector 5 din Sânnicolau Mare, județul Timiș: un loc unde familiile își fac poze împreună și o platformă unde aceste poze rămân, cu numele fiecărui om, anul și locul. Nu e vorba de Sectorul 5 din București, ci de un spațiu tematic din Banat, aproape de Timișoara și Arad.",
  ],
  hero: img("fatada-copac"),
  sections: [
    {
      h2: "Cine ce face în această colaborare",
      list: [
        "Sector 5 primește familiile, copiii, grupele de grădiniță și clasele, într-un decor de navă spațială: punte de comandă, hublouri luminate, o peșteră cu perete de stâncă și o fațadă cu un copac.",
        "Irene's World Interior Design Studio a gândit locul, de la poveste și desenul 3D până la amenajare.",
        "Cartea Neamului păstrează ce rămâne după vizită: pozele, numele, datele și poveștile, în arborele familiei, unde le văd toate rudele.",
      ],
      paras: ["Fiecare face ce știe mai bine. Familia nu trebuie să aleagă între o zi frumoasă și o amintire păstrată: le are pe amândouă."],
    },
    {
      h2: "De ce un studio partener pentru o platformă de arbore genealogic",
      paras: [
        "Un arbore genealogic nu e doar o listă de nume. E făcut din fețe, din locuri și din întâmplări. Pentru bunici și străbunici, de multe ori avem una sau două poze, dacă avem. Pentru copiii de azi avem mii, dar împrăștiate peste tot.",
        "O zi petrecută împreună, cu copiii, părinții și bunicii în aceeași poză, este exact genul de amintire pe care Cartea Neamului vrea să o păstreze. Sector 5 a fost primul loc care a spus da acestei idei: o călătorie din trecut spre viitor, în care poza de azi devine o pagină din povestea neamului.",
      ],
    },
    {
      h2: "Drumul pozei, pas cu pas",
      list: [
        "Familia vine la Sector 5 și își face pozele, singură sau cu un fotograf.",
        "La studio primește un cod QR. Scanat cu telefonul, codul deschide Cartea Neamului și aplică reducerea pentru primul an din planul Basic.",
        "Creează arborele familiei (primele 7 zile sunt gratuite, fără card) și adaugă persoanele din poză: copiii, părinții, bunicii.",
        "Pune poza la fiecare persoană din ea, cu data și locul: „Sector 5, Sânnicolau Mare”.",
        "Invită rudele. Bunicii văd poza de pe telefonul lor, iar verii din străinătate o găsesc la persoana potrivită din arbore.",
        "Dacă vrea, adaugă și o amintire în lada cu amintiri: ce a spus bunicul la ieșire, ce a ales copilul să fie pe navă, cine a condus „misiunea”.",
      ],
    },
    {
      h2: "Ce primesc familiile",
      paras: [
        "Familiile care trec pragul Sector 5 primesc la studio un cod de reducere de 90% pentru primul an din planul Basic al Cartea Neamului. Codul nu e scris pe site: îl primești pe loc, prin cardul cu QR de la recepție.",
        "Pentru program, prețuri și rezervări la studio vorbești direct cu echipa Sector 5. Cartea Neamului nu face rezervări pentru studio.",
      ],
      links: [{ href: SECTOR5_PATH, label: "Pagina Sector 5 Sânnicolau Mare: poze, videouri, adresă" }],
    },
    {
      h2: "Pentru grădinițe, școli și grupuri din Timiș și Arad",
      paras: [
        "O grupă de grădiniță sau o clasă care vine la Sector 5 pleacă cu o poză de final de an diferită de cea de pe holul școlii. Iar dacă părinții o pun în Cartea Neamului, poza nu se pierde odată cu grupul de mesagerie al clasei.",
        "Sânnicolau Mare este la aproximativ o oră de Timișoara și de Arad. Am scris separat cum se ajunge și ce se poate face acolo.",
      ],
      links: [{ href: ZONE_PATH, label: "Studio foto tematic în zona Timișoara–Arad" }],
    },
    {
      h2: "Primul dintr-o rețea",
      paras: [
        "Sector 5 este primul studio partener Cartea Neamului. Căutăm și alte locuri din țară unde familiile se adună pentru o poză: studiouri foto, locuri de joacă, spații de evenimente. Fiecare primește pagina lui pe carteaneamului.ro și un cod pentru familiile care vin la el.",
        "Pentru cine vrea un spațiu nou, gândit de la zero, Irene's World Interior Design Studio face tema, designul 3D și amenajarea, cum a făcut la Sector 5.",
      ],
      links: [
        { href: STUDIO_HUB, label: "Studiouri partenere: cum intri în rețea" },
        { href: DESIGN_PATH_STUDIO, label: "Design tematic și amenajare pentru spații" },
      ],
    },
  ],
  images: ["mission-control", "hublou-lumina", "fatada-noaptea"].map(img),
  videos: SECTOR5_VIDEOS.filter((v) => v.src.includes("intrarea")),
  faq: [
    { q: "Ce legătură are Cartea Neamului cu Sector 5?", a: "Sector 5 din Sânnicolau Mare (Timiș) este primul studio partener Cartea Neamului. Familiile își fac pozele acolo și le păstrează apoi în arborele familiei pe Cartea Neamului, cu un cod de reducere primit la studio." },
    { q: "Este Sector 5 din București?", a: "Nu. Sector 5 este numele unui spațiu tematic din orașul Sânnicolau Mare, județul Timiș. Nu are legătură cu Sectorul 5 al Bucureștiului." },
    { q: "Cine a făcut designul Sector 5?", a: "Irene's World Interior Design Studio, partenerul de design din rețeaua Cartea Neamului: povestea locului, desenul 3D și amenajarea." },
    { q: "Unde primesc codul pentru Cartea Neamului?", a: "La Sector 5, pe cardul cu cod QR. Codul dă 90% reducere pentru primul an din planul Basic și se aplică singur la plată." },
    { q: "Trebuie să plătesc ca să încerc arborele?", a: "Nu. Primele 7 zile pe Cartea Neamului sunt gratuite și nu cer card. Codul de la studio contează abia când alegi un plan." },
  ],
  cta: [
    { href: SECTOR5_PATH, label: "Vezi Sector 5 Sânnicolau Mare" },
    { href: "/intrare?mod=cont-nou", label: "Începe arborele familiei" },
  ],
};

export const STUDIO_ARTICLES = [ZONE_ARTICLE, DESIGN_ARTICLE, STORY_ARTICLE];

/** Pozele și videourile paginilor studiourilor, pentru sitemap (image:image și video:video). */
export function studioSitemapMedia(path: string): { images?: string[]; videos?: { thumb: string; title: string; description: string; content: string; seconds: number }[] } {
  const vids = (list: StudioVideo[]) => list.map((v) => ({ thumb: v.poster, title: v.title, description: v.description, content: v.src, seconds: v.seconds }));
  if (path === SECTOR5_PATH) return { images: SECTOR5_IMAGES.map((i) => i.src), videos: vids(SECTOR5_VIDEOS) };
  if (path === STUDIO_HUB) return { images: [SECTOR5_IMAGES[0].src], videos: vids(SECTOR5_VIDEOS.filter((v) => v.src.includes("concept"))) };
  const a = STUDIO_ARTICLES.find((x) => x.path === path);
  return a ? { images: [a.hero, ...a.images].map((i) => i.src), videos: vids(a.videos) } : {};
}
