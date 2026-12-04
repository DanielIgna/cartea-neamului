/**
 * Cele două pagini SEO ale studiourilor partenere (Daniel, 02.12.2026): puține și bogate, nu multe subțiri (motorul de
 * pagini pe localități e oprit până crește indexarea).
 * - zona Timișoara–Arad: familiile, școlile și grădinițele din vestul țării care caută un loc pentru poze tematice;
 * - designul tematic în toată țara: antreprenorii care vor un spațiu pentru copii, un studio foto sau un loc de evenimente.
 * Peste tot „Sector 5 Sânnicolau Mare, jud. Timiș”, ca să nu fie confundat cu Sectorul 5 din București. Fără limbaj religios,
 * fără prețuri scrise de mână.
 */
import { ABSOLVIRE_PATH, ORAS_PATH, FOTOGRAFI_PATH, PENSIUNI_PATH, SALI_PATH, STORY_PATH, DESIGN_PATH_STUDIO, SECTOR5, SECTOR5_IMAGES, SECTOR5_PATH, SECTOR5_VIDEOS, STUDIO_HUB, ZONE_PATH, type StudioImg, type StudioVideo } from "@/lib/studiouri";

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
      links: [{ href: SECTOR5_PATH, label: "Pagina Sector 5 Sânnicolau Mare, cu harta și toate pozele" }, { href: ORAS_PATH, label: "Sânnicolau Mare cu copiii: ce vizitezi într-o zi" }],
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
      paras: ["Familiile care vin la Sector 5 primesc la studio, prin codul QR, o reducere pentru primul an din planul Basic."],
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
    { q: "Ce fac cu pozele după aceea?", a: "Le poți păstra în arborele familiei pe Cartea Neamului, la fiecare persoană din ele. Familiile care vin la Sector 5 primesc la studio un cod de reducere pentru primul an din planul Basic." },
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
        "Familiile care trec pragul Sector 5 primesc la studio un cod de reducere pentru primul an din planul Basic al Cartea Neamului. Codul nu e scris pe site: îl primești pe loc, prin cardul cu QR de la recepție.",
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
      links: [{ href: ZONE_PATH, label: "Studio foto tematic în zona Timișoara–Arad" }, { href: ABSOLVIRE_PATH, label: "Poze de absolvire și poza clasei: idei și organizare" }],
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
    { q: "Unde primesc codul pentru Cartea Neamului?", a: "La Sector 5, pe cardul cu cod QR. Codul dă o reducere pentru primul an din planul Basic și se aplică singur la plată." },
    { q: "Trebuie să plătesc ca să încerc arborele?", a: "Nu. Primele 7 zile pe Cartea Neamului sunt gratuite și nu cer card. Codul de la studio contează abia când alegi un plan." },
  ],
  cta: [
    { href: SECTOR5_PATH, label: "Vezi Sector 5 Sânnicolau Mare" },
    { href: "/intrare?mod=cont-nou", label: "Începe arborele familiei" },
  ],
};

/* ---------- Paginile pe nișe (Daniel, 02.12.2026): pensiuni, săli de evenimente, fotografi ---------- */

const PATHS_LINKS = [
  { href: `${STUDIO_HUB}#cai`, label: "Cele două căi de colaborare: design 3D sau partener în rețea" },
  { href: STORY_PATH, label: "Exemplul Sector 5: cum ajunge poza în arborele familiei" },
];

export const PENSIUNI_ARTICLE: StudioArticle = {
  path: PENSIUNI_PATH,
  crumb: "Pensiuni și locuri de vacanță",
  metaTitle: "Colț foto tematic pentru pensiuni de familie",
  metaDescription: "Idei de colț foto și decor tematic pentru pensiuni montane și de familie, plus un cod pentru oaspeți ca pozele din vacanță să rămână în arbore.",
  label: "Parteneri · pensiuni și turism de familie",
  h1: "Colț foto și decor tematic pentru pensiuni montane și de familie",
  lead: [
    "Familiile nu țin minte o vacanță după camera în care au dormit. O țin minte după poza cu bunicul pe prispă, după seara de lângă foc, după colțul în care copiii au stat toți trei în rând. O pensiune care are un astfel de loc rămâne în pozele familiei ani la rând.",
    "Cartea Neamului lucrează cu pensiuni și locuri de vacanță în familie în două feluri: le ajutăm să-și facă un colț tematic pentru poze și le dăm un beneficiu pentru oaspeți, ca pozele din vacanță să ajungă în arborele familiei.",
  ],
  hero: img("fatada-copac"),
  sections: [
    {
      h2: "De ce un colț foto contează pentru o pensiune",
      list: [
        "oaspeții fac poze acolo și le pun pe rețelele lor, cu numele pensiunii;",
        "familiile cu copii și bunici caută locuri unde se pot aduna toți într-un cadru frumos;",
        "un decor cu poveste (o casă bătrânească, o ladă de zestre, un atelier de altădată, o gară mică) îi face pe oaspeți să revină și să recomande locul;",
        "poza nu se pierde: cu codul de la recepție, familia o păstrează în arbore, la fiecare persoană din ea.",
      ],
    },
    {
      h2: "Teme potrivite pentru munte și sat",
      paras: [
        "Cele mai bune teme pentru pensiuni pornesc de la locul în care sunt: tinda casei țărănești cu lăzi pictate, o bucătărie de altădată, un colț de meșteșuguri, un pod cu fân pentru copii, o poartă maramureșeană, un perete cu hărți vechi ale zonei. Nu e nevoie de decor scump, ci de o poveste care se vede în poză.",
        "Pentru cine vrea un loc gândit de la zero, Irene's World Interior Design Studio, partenerul de design din rețea, face tema, desenul 3D și amenajarea, cum a făcut la Sector 5 din Sânnicolau Mare.",
      ],
    },
    {
      h2: "Ce primesc oaspeții tăi",
      paras: [
        "La recepție pui un mic card cu un cod QR. Familiile care îl scanează primesc o reducere la primul an pe Cartea Neamului și pot pune pozele din vacanță în arborele familiei, cu data și locul: numele pensiunii tale rămâne în povestea lor.",
      ],
    },
    {
      h2: "Unde căutăm parteneri",
      paras: [
        `Începem cu zonele de vacanță aflate la câteva ore de Cluj: Brașov, Sibiu, Covasna, Harghita, Suceava, Maramureș, Satu Mare, Bihor, Cluj, Alba, Hunedoara, Bistrița-Năsăud și Timiș, de la Bran-Moieciu și Mărginimea Sibiului până la Apuseni, Maramureș și Bucovina.`,
      ],
      links: PATHS_LINKS,
    },
  ],
  images: ["peretele-de-stanca", "hublou-lumina", "fatada"].map(img),
  videos: [],
  faq: [
    { q: "Trebuie să refac toată pensiunea?", a: "Nu. De cele mai multe ori ajunge un colț bine gândit: un perete, o tindă, o terasă. Pentru proiecte mai mari, Irene's World face desenul 3D înainte de orice lucrare." },
    { q: "Ce câștigă pensiunea din rețea?", a: "O pagină pe carteaneamului.ro, vizibilitate la familiile care caută locuri de vacanță cu copiii și bunicii și un cod pentru oaspeți. Condițiile le stabilim împreună." },
    { q: "Lucrați și în alte zone decât cele de pe listă?", a: "Da. Lista e locul de unde începem; scrie-ne din orice zonă din România." },
  ],
  cta: [
    { href: `${STUDIO_HUB}?cine=pensiune#formular`, label: "Scrie-ne despre pensiunea ta" },
    { href: SECTOR5_PATH, label: "Vezi exemplul Sector 5" },
  ],
};

export const SALI_ARTICLE: StudioArticle = {
  path: SALI_PATH,
  crumb: "Săli de evenimente",
  metaTitle: "Colț foto de familie pentru săli de nuntă și botez",
  metaDescription: "Colț foto tematic pentru săli de evenimente: la nuntă și la botez se adună tot neamul. Design 3D, implementare și un cod pentru familii.",
  label: "Parteneri · săli de evenimente",
  h1: "Colț foto de familie pentru săli de evenimente: nunți, botezuri, aniversări",
  lead: [
    "La nuntă și la botez se adună tot neamul: străbunica venită de la țară, verii din străinătate, nașii, copiii. De multe ori e singura zi din câțiva ani în care toți sunt în aceeași încăpere. Poza de familie făcută atunci devine, peste ani, poza după care nepoții își recunosc rudele.",
    "Pentru o sală de evenimente, un colț gândit pentru această poză (în foaier, la recepție sau în grădină) e un motiv în plus pentru care familiile o aleg.",
  ],
  hero: img("usile-misiune-medicina-armura"),
  sections: [
    {
      h2: "Ce înseamnă un colț foto de familie",
      list: [
        "un fundal care încape o familie mare, nu doar un cuplu: 15–30 de oameni, cu loc pentru bunici pe scaune;",
        "lumină bună și seara, nu doar la ora de aur;",
        "o temă care se potrivește sălii: arbore al familiei, poartă de lemn, perete cu rame vechi, grădină cu bancă;",
        "un mic panou cu codul QR al Cartea Neamului, ca poza să ajungă în arborele familiei.",
      ],
    },
    {
      h2: "Două feluri de a lucra cu noi",
      paras: [
        "Dacă vrei un colț nou, Irene's World Interior Design Studio face tema, desenul 3D și amenajarea, cum a făcut la Sector 5 din Sânnicolau Mare (jud. Timiș), iar sala intră apoi în rețeaua Cartea Neamului. Dacă ai deja un spațiu frumos, poți intra direct în rețea: primești o pagină pe carteaneamului.ro și un cod pentru familiile care fac evenimentul la tine.",
      ],
      links: PATHS_LINKS,
    },
    {
      h2: "Ce primesc familiile",
      paras: [
        "Mirii, părinții sau nașii primesc codul la sală. Cu el, primul an pe Cartea Neamului e mai ieftin, iar pozele de la nuntă sau de la botez ajung la fiecare persoană din arbore. Rudele din străinătate le văd de pe telefon.",
      ],
    },
    {
      h2: "Pachetul de nuntă: un dar pe care sala îl poate oferi mirilor",
      paras: [
        "Pe lângă colțul foto, sala poate pune în oferta pentru miri Pachetul de nuntă Cartea Neamului: fiecare familie invitată primește un cod cu un an în Cartea Neamului, pe un cartonaș de masă cu numele mirilor și un cod QR, tipărit din PDF, fără stoc. Pachetele comandate prin legătura sălii sunt trecute pe sală, cu comisionul agreat.",
      ],
      links: [{ href: "/pachet-nunta", label: "Mărturii de nuntă: pachetul de cadouri pentru nuntași" }],
    },
    {
      h2: "Unde căutăm parteneri",
      paras: [`Începem cu sălile din Brașov, Sibiu, Covasna, Harghita, Suceava, Maramureș, Satu Mare, Bihor, Cluj, Alba, Hunedoara, Bistrița-Năsăud și Timiș, iar apoi în restul țării.`],
    },
  ],
  images: ["fatada-noaptea", "sala-usi", "panou-de-comanda"].map(img),
  videos: SECTOR5_VIDEOS.filter((v) => v.src.includes("concept-la-interior")),
  faq: [
    { q: "Cât spațiu trebuie pentru un colț foto de familie?", a: "Depinde de sală, dar de obicei un perete de 4–6 metri și puțin loc în față ajung. Desenul 3D arată exact cum încape o familie mare." },
    { q: "Colțul se poate folosi și la evenimente de firmă?", a: "Da, dar îl gândim mai ales pentru familii: nunți, botezuri, aniversări, revederi de neam." },
    { q: "Cât costă?", a: "Depinde de spațiu și de temă. Pentru calea de rețea, condițiile le stabilim după o discuție; pentru design, oferta o face Irene's World." },
  ],
  cta: [
    { href: `${STUDIO_HUB}?cine=sala#formular`, label: "Scrie-ne despre sala ta" },
    { href: `${STUDIO_HUB}?pentru=design&cine=sala#formular`, label: "Cere un desen 3D" },
  ],
};

export const FOTOGRAFI_ARTICLE: StudioArticle = {
  path: FOTOGRAFI_PATH,
  crumb: "Fotografi și videografi",
  metaTitle: "Fotografi de nuntă și familie: partener Cartea Neamului",
  metaDescription: "Pentru fotografi și videografi de nunți, botezuri și familie: oferă-le clienților un loc unde pozele rămân pe generații, în arborele familiei.",
  label: "Parteneri · fotografi și videografi",
  h1: "Fotografi de nunți, botezuri și familie: pozele tale, păstrate pe generații",
  lead: [
    "Livrezi familiilor sute de poze frumoase. Peste câțiva ani, multe ajung într-un telefon schimbat sau într-un link expirat. Peste 30 de ani, nepoții nu mai știu cine e omul de lângă bunica.",
    "Cartea Neamului e locul unde pozele de familie rămân la fiecare persoană din arbore, cu numele, data și locul. Ca partener, le poți oferi clienților tăi acest loc, ca parte din serviciul tău.",
  ],
  hero: img("mission-control"),
  sections: [
    {
      h2: "Ce primești ca fotograf partener",
      list: [
        "un cod pentru clienții tăi, cu reducere la primul an pe Cartea Neamului, pe care îl dai odată cu pozele;",
        "o pagină a ta pe carteaneamului.ro, cu legătura spre portofoliu, ca să te găsească familiile din zona ta;",
        "un argument în plus la ofertă: „pozele voastre rămân și pentru nepoți”;",
        "acces la locurile tematice din rețea, cum e Sector 5, pentru ședințe de familie, absolvire sau botez.",
      ],
    },
    {
      h2: "Cum o explici clienților",
      paras: [
        "Simplu: „Pe lângă galerie, vă dau un cod pentru Cartea Neamului. Acolo puneți pozele la fiecare om din familie, iar bunicii și rudele din străinătate le văd de pe telefon.” Familia alege singură ce poze păstrează și cine le vede.",
      ],
    },
    {
      h2: "Pentru studiouri foto-video",
      paras: [
        "Dacă ai un studio și vrei un decor tematic permanent, Irene's World Interior Design Studio face tema, desenul 3D și amenajarea, ca la Sector 5 din Sânnicolau Mare (jud. Timiș). Studioul intră apoi în rețea, cu pagina lui și codul pentru familii.",
      ],
      links: PATHS_LINKS,
    },
    {
      h2: "Pachetul de nuntă, la predarea pozelor",
      paras: [
        "Îl poți include în pachetul foto-video: mirii primesc coduri pentru familiile invitate, cu un an în Cartea Neamului, pe cartonașe cu QR sau pe WhatsApp. Pozele nunții ajung apoi în arborele familiei mirilor și al rudelor. Pachetele comandate prin legătura ta sunt trecute pe tine, cu comisionul agreat.",
      ],
      links: [{ href: "/pachet-nunta", label: "Mărturii de nuntă: pachetul de cadouri pentru nuntași" }],
    },
    {
      h2: "Unde căutăm fotografi",
      paras: [`Începem cu fotografii și videografii din Brașov, Sibiu, Covasna, Harghita, Suceava, Maramureș, Satu Mare, Bihor, Cluj, Alba, Hunedoara, Bistrița-Năsăud și Timiș, apoi din toată țara.`],
    },
  ],
  images: ["puntea-de-comanda", "fereastra-spre-stele", "fatada-copac"].map(img),
  videos: [],
  faq: [
    { q: "Trebuie să urc eu pozele în Cartea Neamului?", a: "Nu. Le dai clienților codul, iar ei își pun pozele în arbore. Dacă vrei, îi poți ajuta la prima poză." },
    { q: "Pozele rămân ale mele?", a: "Drepturile de autor rămân ale tale, ca până acum. Familia păstrează în arbore pozele primite de la tine, pentru uz personal." },
    { q: "Costă ceva să fiu partener?", a: "Condițiile le stabilim împreună, după o discuție. Nu promitem nimic ce nu putem face." },
  ],
  cta: [
    { href: `${STUDIO_HUB}?cine=fotograf#formular`, label: "Devino fotograf partener" },
    { href: STORY_PATH, label: "Vezi exemplul Sector 5" },
  ],
};

/* ---------- Paginile locale din jurul Sector 5 (Daniel, 04.12.2026: „câteva pagini bogate și bine făcute”) ---------- */

export const ORAS_ARTICLE: StudioArticle = {
  path: ORAS_PATH,
  crumb: "Sânnicolau Mare cu copiii",
  metaTitle: "Sânnicolau Mare cu copiii: ce vizitezi într-o zi",
  metaDescription: "O zi în Sânnicolau Mare (Timiș) cu familia: Castelul Nákó și Béla Bartók, povestea tezaurului de aur, Cenadul de lângă și poza de familie la Sector 5.",
  label: "Banat · Sânnicolau Mare, jud. Timiș",
  h1: "Sânnicolau Mare cu copiii: ce vizitezi într-o zi și unde faci poza de familie",
  lead: [
    "Sânnicolau Mare este cel mai vestic oraș al României, în nord-vestul județului Timiș, aproape de granița cu Ungaria și cu Serbia. E un oraș mic, dar cu o istorie mare pentru dimensiunea lui: aici s-a născut compozitorul Béla Bartók, aici a fost găsit unul dintre cele mai cunoscute tezaure de aur din Europa, iar în centru stă un castel din secolul al XIX-lea.",
    "Mai jos găsești ce poți vedea într-o zi cu copiii, câteva povești de spus pe drum și locul unde puteți face o poză de familie altfel decât de obicei: Sector 5, un spațiu tematic amenajat ca o navă spațială. Nu e Sectorul 5 din București, ci un loc din Sânnicolau Mare.",
  ],
  hero: img("fatada"),
  sections: [
    {
      h2: "Castelul Nákó, în centrul orașului",
      paras: [
        "Castelul Nákó a fost ridicat în 1864 pentru contele Kálmán Nákó, după planurile arhitectului Miklós Ybl, cel care a proiectat și Opera din Budapesta. Familia Nákó a avut mult pământ în jurul orașului și a lăsat în urmă clădirea care e azi cea mai cunoscută din Sânnicolau Mare.",
        "Astăzi castelul este centru cultural și muzeu, cu o expoziție dedicată lui Béla Bartók. Pentru copii, e un bun prilej să vadă cum arăta o casă boierească din Banat și să afle că un compozitor ascultat în toată lumea s-a născut chiar în orașul acesta.",
      ],
    },
    {
      h2: "Béla Bartók, copilul din Sânnicolau Mare",
      paras: [
        "Béla Bartók s-a născut la Sânnicolau Mare pe 25 martie 1881, pe vremea când orașul se numea Nagyszentmiklós și făcea parte din Austro-Ungaria. A devenit unul dintre cei mai importanți compozitori ai secolului XX și a strâns mii de cântece populare, multe dintre ele românești, din satele Transilvaniei și Banatului.",
        "Copiii pot asculta înainte de drum câteva dintre Dansurile populare românești ale lui Bartók: sunt scurte, vesele și pornesc chiar de la melodii culese din sate. E un fel simplu de a le arăta că muzica bunicilor a ajuns în sălile de concert din lume.",
      ],
    },
    {
      h2: "Povestea tezaurului de aur",
      paras: [
        "În 1799, la Sânnicolau Mare a fost găsit un tezaur de 23 de vase de aur, cunoscut în lume după numele maghiar al orașului, tezaurul de la Nagyszentmiklós. Vasele sunt foarte vechi, din primul mileniu, iar originalul se află astăzi la Viena.",
        "Povestea e bună pentru copii: un om care lucra pământul a dat peste o comoară. Pentru adulți, e un semn că locurile acestea au fost locuite de foarte mult timp, de oameni și popoare care au venit și au plecat.",
      ],
    },
    {
      h2: "Cenad, satul de lângă",
      paras: [
        "Foarte aproape de Sânnicolau Mare, spre graniță, este Cenad, una dintre cele mai vechi așezări din Banat. În Evul Mediu, locul era cunoscut ca Morisena și a fost un centru important al regiunii. Pentru familiile cu copii mai mari, e o oprire scurtă care leagă ziua de istoria Banatului.",
      ],
    },
    {
      h2: "Un oraș cu multe neamuri",
      paras: [
        "Ca tot Banatul, Sânnicolau Mare a fost locuit împreună de români, maghiari, germani (șvabi), sârbi și alte neamuri. Asta se vede în numele de familie din acte, în registrele vechi scrise în mai multe limbi și în poveștile bunicilor.",
        "Dacă familia ta are rădăcini aici, merită să cauți în registrele parohiale și de stare civilă ale orașului și ale satelor din jur. Pentru familiile de șvabi bănățeni am scris un ghid separat.",
      ],
      links: [
        { href: "/localitati/timis/sannicolau-mare", label: "Sânnicolau Mare: date despre oraș și satele lui" },
        { href: "/ghid/svabii-banateni-genealogie", label: "Șvabii bănățeni: cum le cauți rădăcinile" },
      ],
    },
    {
      h2: "Poza de familie la Sector 5",
      paras: [
        `La Sector 5, pe ${SECTOR5.street}, copiii intră într-o navă spațială: un tavan cu cer înstelat, trei uși cu inscripțiile Misiune, Medicina și Armura, o punte de comandă cu fereastră spre Pământ și un perete de stâncă cu mușchi și ferigi. E un decor bun pentru o poză cu toată familia, inclusiv cu bunicii.`,
        "Locul a fost gândit de Irene's World Interior Design Studio. Pentru program și rezervări vorbești direct cu echipa Sector 5; datele lor sunt pe pagina studioului.",
      ],
      links: [
        { href: SECTOR5_PATH, label: "Sector 5 Sânnicolau Mare: poze, videouri, adresă și hartă" },
        { href: STORY_PATH, label: "Cum ajunge poza de la Sector 5 în arborele familiei" },
      ],
    },
    {
      h2: "O zi bine împărțită",
      list: [
        "dimineața: Castelul Nákó și expoziția despre Béla Bartók;",
        "la prânz: o plimbare prin centrul orașului și povestea tezaurului de aur, spusă pe drum;",
        "după-amiaza: poza de familie la Sector 5;",
        "seara, acasă: puneți pozele în arborele familiei, la fiecare persoană din ele, cu data și locul.",
      ],
    },
  ],
  images: ["fatada-copac", "puntea-de-comanda", "sala-usi"].map(img),
  videos: SECTOR5_VIDEOS.filter((v) => v.src.includes("intrarea")),
  faq: [
    { q: "Ce poți vizita în Sânnicolau Mare?", a: "Castelul Nákó, cu expoziția despre Béla Bartók, centrul orașului și, foarte aproape, satul Cenad. Pentru o poză de familie într-un decor neobișnuit, Sector 5, amenajat ca o navă spațială." },
    { q: "Unde s-a născut Béla Bartók?", a: "La Sânnicolau Mare, în județul Timiș, pe 25 martie 1881, când orașul se numea Nagyszentmiklós." },
    { q: "Unde este tezaurul de la Sânnicolau Mare?", a: "Cele 23 de vase de aur găsite în 1799 se află astăzi la Viena." },
    { q: "Sector 5 este în București?", a: "Nu. Sector 5 este un spațiu tematic din Sânnicolau Mare, județul Timiș, fără legătură cu Sectorul 5 al Bucureștiului." },
    { q: "Cât durează drumul din Timișoara sau Arad?", a: "Cu mașina, aproximativ o oră din fiecare." },
  ],
  cta: [
    { href: SECTOR5_PATH, label: "Vezi Sector 5 Sânnicolau Mare" },
    { href: ZONE_PATH, label: "Studio foto tematic în zona Timișoara–Arad" },
  ],
};

export const ABSOLVIRE_ARTICLE: StudioArticle = {
  path: ABSOLVIRE_PATH,
  crumb: "Poze de absolvire și poza clasei",
  metaTitle: "Poze de absolvire și poza clasei: idei și organizare",
  metaDescription: "Idei pentru poza de absolvire la grădiniță, clasa a IV-a, a VIII-a și a XII-a: decor, organizare, acordul părinților și cum nu se pierde poza peste ani.",
  label: "Școli și grădinițe · Timiș, Arad și toată țara",
  h1: "Poze de absolvire și poza clasei: idei pentru grădiniță, clasa a IV-a, a VIII-a și a XII-a",
  lead: [
    "Poza clasei e una dintre puținele fotografii pe care le păstrează aproape fiecare familie. O găsești în albumele bunicilor, cu băncile de lemn și uniformele de atunci, și o vei găsi și peste 40 de ani în arborele familiei, dacă e bine păstrată.",
    "Mai jos găsești idei pentru poza de absolvire la fiecare etapă, sfaturi de organizare pentru educatoare, învățători și părinți și un exemplu de decor tematic din vestul țării: Sector 5 din Sânnicolau Mare, județul Timiș, amenajat ca o navă spațială.",
  ],
  hero: img("usile-misiune-medicina-armura"),
  sections: [
    {
      h2: "Idei pe etape",
      list: [
        "grădinița: copiii mici stau greu locului, așa că un decor care îi face curioși (o navă, o pădure, un castel) ajută mai mult decât orice pozare; pozele „în joacă” ies de obicei cele mai frumoase;",
        "clasa a IV-a: sfârșitul ciclului primar și despărțirea de învățătoare; o poză de grup cu ea în mijloc și una în care fiecare copil ține un cartonaș cu ce vrea să devină;",
        "clasa a VIII-a: copiii sunt deja adolescenți și vor ceva care să nu pară „de copii mici”; un decor cu poveste (spațiu, viitor, misiune) le dă un motiv să se joace fără să se simtă ridicoli;",
        "clasa a XII-a: tabloul de absolvire rămâne, dar poza de grup făcută într-un loc ales de ei spune mai mult despre generația lor.",
      ],
    },
    {
      h2: "Cum o organizezi fără stres",
      list: [
        "alegeți data din timp, de preferat înainte de serbare, ca să nu se suprapună cu examenele;",
        "cereți acordul scris al părinților pentru poze, mai ales dacă pozele vor fi puse pe rețele sau pe site-ul școlii;",
        "faceți o listă cu numele copiilor în ordinea în care stau în poză: peste ani, lista asta valorează cât poza;",
        "pregătiți două variante: o poză de grup „cuminte” și una liberă, în joacă;",
        "stabiliți dinainte cum ajung pozele la părinți, ca să nu rămână doar în telefonul cuiva.",
      ],
    },
    {
      h2: "Un decor tematic: exemplul Sector 5",
      paras: [
        "La Sector 5, în Sânnicolau Mare, o clasă sau o grupă de grădiniță intră într-o navă spațială: trei uși cu inscripțiile Misiune, Medicina și Armura, o punte de comandă cu fereastră spre Pământ, hublouri luminate și un perete de stâncă cu mușchi și ferigi. Pentru copii, ziua devine o misiune; pentru părinți, rămâne o poză pe care nu o mai are nimeni.",
        "Locul e la aproximativ o oră de Timișoara și de Arad și aproape de Jimbolia, Lovrin, Periam, Cenad și Pecica. Pentru program și rezervări pentru grupuri vorbiți direct cu echipa Sector 5.",
      ],
      links: [
        { href: SECTOR5_PATH, label: "Sector 5 Sânnicolau Mare: poze, videouri și adresă" },
        { href: ZONE_PATH, label: "Studio foto tematic în zona Timișoara–Arad" },
      ],
    },
    {
      h2: "Ca poza clasei să nu se piardă",
      paras: [
        "Grupul de mesagerie al clasei se închide, telefoanele se schimbă, iar peste 20 de ani nimeni nu mai știe unde e poza. Ajută să o puneți într-un loc în care rămâne lângă oamenii din ea.",
        "Pe Cartea Neamului, părinții pot pune poza în arborele familiei, la copilul lor, cu data, școala și numele învățătoarei. Iar dacă bunicii au și ei poza lor de clasă, de acum 50 sau 60 de ani, o pot pune alături: copiii văd cum arăta școala atunci.",
      ],
      links: [
        { href: "/scoala/clasa-4", label: "Arborele genealogic pentru clasa a IV-a: model și pași" },
        { href: "/ghid/cum-datezi-o-fotografie-veche", label: "Cum datezi o fotografie veche de clasă" },
      ],
    },
    {
      h2: "Pentru educatoare și învățători",
      paras: [
        "Poza de final de an se poate lega ușor de o temă de la clasă: copiii fac acasă un mic arbore al familiei, cu părinții și bunicii, iar la final se pozează împreună cu arborii lor. Așa poza de grup are și o poveste a fiecărui copil.",
      ],
    },
  ],
  images: ["sala-usi", "panou-de-comanda", "peretele-de-stanca"].map(img),
  videos: SECTOR5_VIDEOS.filter((v) => v.src.includes("de-la-concept-la-interior")),
  faq: [
    { q: "Când e bine să faci poza de absolvire?", a: "Cu două-trei săptămâni înainte de serbare sau de festivitate, ca pozele să fie gata pentru ziua aceea și să nu se suprapună cu examenele." },
    { q: "E nevoie de acordul părinților pentru poza clasei?", a: "Da, e bine să existe acordul scris al părinților, mai ales dacă pozele ajung pe rețele sau pe site-ul școlii." },
    { q: "Unde găsim un decor tematic pentru poza clasei în Timiș sau Arad?", a: "Un exemplu este Sector 5 din Sânnicolau Mare, județul Timiș, amenajat ca o navă spațială, la aproximativ o oră de Timișoara și de Arad." },
    { q: "Cum păstrăm poza clasei peste ani?", a: "Puneți-o într-un loc unde stă lângă numele copiilor: de exemplu în arborele familiei pe Cartea Neamului, cu data, școala și lista celor din poză." },
  ],
  cta: [
    { href: SECTOR5_PATH, label: "Vezi Sector 5 Sânnicolau Mare" },
    { href: "/intrare?mod=cont-nou", label: "Începe arborele familiei" },
  ],
};

export const STUDIO_ARTICLES = [ZONE_ARTICLE, DESIGN_ARTICLE, STORY_ARTICLE, PENSIUNI_ARTICLE, SALI_ARTICLE, FOTOGRAFI_ARTICLE, ORAS_ARTICLE, ABSOLVIRE_ARTICLE];

/** Pozele și videourile paginilor studiourilor, pentru sitemap (image:image și video:video). */
export function studioSitemapMedia(path: string): { images?: string[]; videos?: { thumb: string; title: string; description: string; content: string; seconds: number }[] } {
  const vids = (list: StudioVideo[]) => list.map((v) => ({ thumb: v.poster, title: v.title, description: v.description, content: v.src, seconds: v.seconds }));
  if (path === SECTOR5_PATH) return { images: SECTOR5_IMAGES.map((i) => i.src), videos: vids(SECTOR5_VIDEOS) };
  if (path === STUDIO_HUB) return { images: [SECTOR5_IMAGES[0].src], videos: vids(SECTOR5_VIDEOS.filter((v) => v.src.includes("concept"))) };
  const a = STUDIO_ARTICLES.find((x) => x.path === path);
  return a ? { images: [a.hero, ...a.images].map((i) => i.src), videos: vids(a.videos) } : {};
}
