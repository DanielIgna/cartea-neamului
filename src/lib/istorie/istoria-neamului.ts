import { parseBlocks, type Block } from "@/lib/continut/markdown";

/**
 * Pagina pilon „Istoria Neamului — de la începuturile creștine până în prezent” (/istoria-neamului), cerută de Daniel
 * pe 05.12.2026: istoria poporului român pe epoci, cu creștinismul ca fir istoric care leagă epocile (spus ca istorie,
 * cu ton cald, fără predică și fără îndemnuri la citit Biblia; regula de ton din 12.11.2026), unitatea limbii ca
 * bloc central, regiunile istorice și, la fiecare epocă, caseta „Ce înseamnă asta pentru arborele familiei tale”.
 * Textul e în Markdown-ul mic din src/lib/continut/markdown.ts. Marcajul [[regiuni]] arată unde intră
 * exploratorul de regiuni (REGIUNI), iar un ### „Ce înseamnă asta pentru arborele familiei tale” devine casetă.
 */
export const PATH = "/istoria-neamului";
export const UPDATED = "2026-12-05";
export const H1 = "Istoria Neamului: de la începuturile creștine până în prezent";
export const SEO = {
  path: PATH,
  title: "Istoria poporului român pe scurt | Cartea Neamului",
  description: "Istoria românilor pe epoci, de la primii creștini din Dacia până la diaspora de azi: regiunile, limba unită și unde găsești actele strămoșilor.",
};
export const LEAD =
  "O poveste de aproape două mii de ani, spusă pe epoci: cum s-au format poporul și limba română, cum s-au numit și cui au aparținut regiunile, de ce limba nu s-a rupt în bucăți și ce înseamnă toate acestea pentru actele strămoșilor tăi.";

/** Bara de epoci de sus: fiecare duce la capitolul ei (id = slugify(titlul ## din text)). */
export const EPOCI: { id: string; ani: string; nume: string }[] = [
  { id: "1-antichitatea-daco-romana-si-primii-crestini", ani: "sec. I–VI", nume: "Daco-romanii și primii creștini" },
  { id: "2-cum-s-au-nascut-poporul-si-limba-romana", ani: "sec. VII–X", nume: "Nașterea poporului și a limbii" },
  { id: "3-voievodate-tari-si-regiuni-istorice", ani: "sec. XI–XVI", nume: "Voievodate, țări, regiuni" },
  { id: "4-firul-rosu-o-singura-limba-peste-granite", ani: "toate epocile", nume: "O singură limbă peste granițe" },
  { id: "5-sub-imperii-diferite", ani: "sec. XVI–XIX", nume: "Sub imperii diferite" },
  { id: "6-marile-uniri-si-romania-moderna", ani: "1859–1947", nume: "Marile uniri" },
  { id: "7-secolul-xx-si-diaspora-de-azi", ani: "1947–azi", nume: "Secolul XX și diaspora" },
];

export type Regiune = {
  slug: string;
  nume: string;
  /** Numele în alte limbi și cele vechi. */
  alteNume: string;
  /** De unde vine numele. */
  origine: string;
  /** Prima atestare sau momentul în care numele intră în uz. */
  atestare: string;
  /** Cine a stăpânit-o, pe scurt, în ordinea vremii. */
  stapaniri: string[];
  /** În ce limbi și alfabete sunt actele. */
  acte: string;
  /** Pagina noastră despre regiune (/genealogie/regiune/<slug>) și ghidurile cele mai apropiate. */
  pagina: string;
  ghiduri: { href: string; text: string }[];
};

export const REGIUNI: Regiune[] = [
  {
    slug: "transilvania", nume: "Transilvania (Ardeal)", alteNume: "latină Ultrasilvania / Transsilvania, maghiară Erdély, germană Siebenbürgen",
    origine: "„Țara de dincolo de pădure”, văzută dinspre câmpia Tisei. Erdély vine din maghiarul erdő-elve („dincolo de pădure”), iar din Erdély vine românescul Ardeal. Siebenbürgen înseamnă „șapte cetăți”, după orașele săsești.",
    atestare: "Apare într-un act latin al regatului maghiar din 1075, sub forma „ultra silvam”.",
    stapaniri: ["voievodat în regatul Ungariei (sec. XII–1541)", "principat autonom sub suzeranitate otomană (1541–1690)", "Imperiul Habsburgic (1690/1699–1867)", "Ungaria, în Austro-Ungaria (1867–1918)", "România din 1918 (nordul, sub Ungaria între 1940 și 1944)"],
    acte: "Latină, maghiară, germană; registrele românești, în chirilica românească până pe la 1850–1860, apoi cu litere latine. Stare civilă de stat, în maghiară, din octombrie 1895.",
    pagina: "/genealogie/regiune/transilvania",
    ghiduri: [{ href: "/ghid/conscriptiile-din-transilvania", text: "Conscripțiile din Transilvania" }, { href: "/ghid/registrele-greco-catolice", text: "Registrele greco-catolice" }, { href: "/ghid/sasii-din-transilvania-registre", text: "Sașii și registrele lor" }],
  },
  {
    slug: "banat", nume: "Banat", alteNume: "maghiară Bánság, germană Banat, sârbă Banat",
    origine: "De la „ban”, titlul unui guvernator de ținut de graniță; „banat” = ținutul condus de un ban. Cuvântul e vechi, de origine discutată.",
    atestare: "Banatul de Severin apare în secolul al XIII-lea; numele de Banat (al Timișoarei) se impune după 1718, sub Habsburgi.",
    stapaniri: ["regatul Ungariei (până în 1552)", "Imperiul Otoman, pașalâcul Timișoarei (1552–1716)", "Habsburgii, ca provincie a Coroanei (1718–1778), apoi Ungaria", "împărțit în 1919–1920 între România, Iugoslavia și Ungaria"],
    acte: "Latină, germană, maghiară, sârbă (chirilică); registrele românești ortodoxe în chirilică, apoi cu litere latine.",
    pagina: "/genealogie/regiune/banat",
    ghiduri: [{ href: "/ghid/svabii-banateni-genealogie", text: "Șvabii bănățeni" }, { href: "/ghid/romanii-din-banatul-sarbesc", text: "Românii din Banatul sârbesc" }],
  },
  {
    slug: "crisana", nume: "Crișana", alteNume: "maghiară Körösvidék, partea de vest a „Părților Ungurene” (Partium)",
    origine: "De la cele trei râuri Criș (maghiară Körös): Crișul Alb, Crișul Negru și Crișul Repede.",
    atestare: "Numele de regiune e mai nou (secolul al XIX-lea); ținutul e pomenit însă devreme, inclusiv în cronica lui Anonymus, care vorbește despre voievodul Menumorut.",
    stapaniri: ["regatul Ungariei", "parțial principatul Transilvaniei și Imperiul Otoman (sec. XVI–XVII)", "Habsburgii și Ungaria (până în 1918)", "România din 1918–1920 (nordul, sub Ungaria în 1940–1944)"],
    acte: "Latină, maghiară, apoi română; registre greco-catolice, ortodoxe, reformate și romano-catolice.",
    pagina: "/genealogie/regiune/crisana",
    ghiduri: [{ href: "/ghid/documente-in-maghiara-si-germana", text: "Documente în maghiară și germană" }, { href: "/ghid/prenume-romanesti-in-actele-maghiare", text: "Prenume românești în actele maghiare" }],
  },
  {
    slug: "maramures", nume: "Maramureș", alteNume: "maghiară Máramaros, latină Maramorosium",
    origine: "Originea numelui nu e lămurită; e legat de râul Mara și de vechea țară cu același nume.",
    atestare: "Pomenit în 1199 ca loc de vânătoare al regilor Ungariei; în secolul al XIV-lea are voievozi români proprii.",
    stapaniri: ["voievodat românesc în regatul Ungariei", "principatul Transilvaniei", "Habsburgii și Ungaria (până în 1918)", "împărțit în 1920: sudul Tisei la România, nordul azi în Ucraina"],
    acte: "Latină, maghiară, slavonă și română în chirilică; mai târziu română cu litere latine.",
    pagina: "/genealogie/regiune/maramures",
    ghiduri: [{ href: "/ghid/nemesi-si-boieri-din-transilvania", text: "Nemeși și boieri din Transilvania" }],
  },
  {
    slug: "muntenia", nume: "Țara Românească: Muntenia", alteNume: "Valahia; latină Valachia, maghiară Havasalföld („țara de sub munți”), turcă Eflak",
    origine: "„Țara Românească” e numele dat de locuitorii ei; Muntenia vine de la „munte”, iar Valahia de la „vlah”, numele dat românilor de vecini.",
    atestare: "Statul se întemeiază pe la 1310–1330 (Basarab I, bătălia de la Posada din 1330); numele „Țara Rumânească” apare scris în Scrisoarea lui Neacșu din 1521.",
    stapaniri: ["principat autonom, cu domni proprii", "sub suzeranitate otomană (din sec. XV–XVI)", "domnii fanariote (1716–1821)", "Regulamentul Organic, sub protectorat rus (1831–1856)", "Principatele Unite (1859)"],
    acte: "Slavonă, apoi română în chirilică; litere latine din 1860. Mitricile (registrele parohiale) din 1831–1832, starea civilă din 1865.",
    pagina: "/genealogie/regiune/muntenia",
    ghiduri: [{ href: "/ghid/oltenia-si-muntenia-condici-catagrafii", text: "Condici și catagrafii" }, { href: "/ghid/catagrafiile-din-moldova-si-tara-romaneasca", text: "Catagrafiile" }],
  },
  {
    slug: "oltenia", nume: "Țara Românească: Oltenia", alteNume: "Banatul Craiovei; germană Kleine Walachei („Valahia Mică”)",
    origine: "De la râul Olt, care o desparte de Muntenia.",
    atestare: "Parte a Țării Românești de la început; condusă de „banii Craiovei”, mari boieri cu rang înalt.",
    stapaniri: ["Țara Românească", "Habsburgii (1718–1739)", "din nou Țara Românească, apoi Principatele Unite (1859)"],
    acte: "Ca în Muntenia: slavonă, română în chirilică, apoi cu litere latine; câteva conscripții austriece din 1718–1739.",
    pagina: "/genealogie/regiune/oltenia",
    ghiduri: [{ href: "/ghid/oltenia-si-muntenia-condici-catagrafii", text: "Condici și catagrafii" }, { href: "/ghid/razesi-mosneni-clacasi-iobagi", text: "Moșneni, clăcași, iobagi" }],
  },
  {
    slug: "moldova", nume: "Moldova", alteNume: "latină Moldavia, maghiară Moldva, turcă Boğdan",
    origine: "De la râul Moldova, de lângă care s-a pornit statul.",
    atestare: "„Descălecatul” lui Dragoș, apoi Bogdan I, care face țara de sine stătătoare pe la 1359.",
    stapaniri: ["principat autonom (Ștefan cel Mare, 1457–1504)", "sub suzeranitate otomană (din sec. XVI)", "domnii fanariote (1711–1821)", "pierde Bucovina (1775) și Basarabia (1812)", "Principatele Unite (1859)"],
    acte: "Slavonă, română în chirilică, litere latine din 1862; mitrici din 1831–1832, stare civilă din 1865.",
    pagina: "/genealogie/regiune/moldova",
    ghiduri: [{ href: "/ghid/catagrafiile-din-moldova-si-tara-romaneasca", text: "Catagrafiile" }, { href: "/ghid/scrierea-chirilica-romaneasca", text: "Scrierea chirilică" }],
  },
  {
    slug: "bucovina", nume: "Bucovina", alteNume: "germană Buchenland, ucraineană Bukovyna, poloneză Bukowina",
    origine: "„Țara fagilor”, din slavul buk = fag.",
    atestare: "Numele de provincie intră în uz oficial în 1775, când Habsburgii iau nordul Moldovei (cu Suceava, vechea capitală).",
    stapaniri: ["Moldova (până în 1775)", "Habsburgii, ducat al Coroanei din 1849 (1775–1918)", "România (1918–1940, 1941–1944)", "nordul, în URSS din 1940/1944, azi în Ucraina"],
    acte: "Germană, latină, română (chirilică, apoi latină), ucraineană, poloneză; registrele parohiale țineau loc de stare civilă sub austrieci.",
    pagina: "/genealogie/regiune/bucovina",
    ghiduri: [{ href: "/ghid/bucovina-registre-si-arhive", text: "Bucovina: registre și arhive" }, { href: "/ghid/basarabia-bucovina-1918", text: "Basarabia și Bucovina în 1918" }],
  },
  {
    slug: "basarabia", nume: "Basarabia", alteNume: "rusă Bessarabiia; azi în mare parte Republica Moldova, sudul și nordul în Ucraina",
    origine: "De la dinastia Basarabilor din Țara Românească, care au stăpânit la început sudul ținutului (Bugeacul). În 1812 rușii au întins numele peste tot ținutul dintre Prut și Nistru.",
    atestare: "Ca nume al întregului ținut din 1812, după pacea de la București.",
    stapaniri: ["Moldova (până în 1812; sudul sub otomani din 1484/1538)", "Imperiul Rus (1812–1918)", "România (1918–1940, 1941–1944)", "URSS (1940/1944–1991)", "Republica Moldova și Ucraina din 1991"],
    acte: "Rusă (registre metrice), română în chirilică; în perioada sovietică, „moldovenească” scrisă cu chirilice până în 1989.",
    pagina: "/genealogie/regiune/basarabia",
    ghiduri: [{ href: "/ghid/basarabia-registrele-parohiale", text: "Basarabia: registrele parohiale" }, { href: "/ghid/deportati-in-baragan-si-siberia", text: "Deportați în Bărăgan și Siberia" }],
  },
  {
    slug: "dobrogea", nume: "Dobrogea", alteNume: "latină Scythia Minor (în antichitate), turcă Dobruca, bulgară Dobrudzha",
    origine: "De la Dobrotici, despot al ținutului în secolul al XIV-lea.",
    atestare: "Provincia romană Scythia Minor, cu Tomisul (Constanța); numele de Dobrogea se leagă de Dobrotici, din secolul al XIV-lea.",
    stapaniri: ["Imperiul Roman și Bizantin", "stăpâniri bulgare și locale, Mircea cel Bătrân (la 1400)", "Imperiul Otoman (cca 1420–1878)", "România din 1878; Cadrilaterul, în sud, a fost românesc între 1913 și 1940"],
    acte: "Puține acte otomane pentru oameni simpli; după 1878, stare civilă românească. Comunități de tătari, turci, lipoveni, greci, bulgari, germani, italieni.",
    pagina: "/genealogie/regiune/dobrogea",
    ghiduri: [{ href: "/ghid/dobrogea-genealogie", text: "Dobrogea: genealogie" }],
  },
];

export const TEXT = `
## Pe scurt

Românii sunt un popor de limbă latină care s-a format la nordul și la sudul Dunării, din urmașii dacilor și ai coloniștilor romani, și care a primit creștinismul încet, din om în om, în latină, cu mult înaintea oricărui stat românesc. Timp de secole, românii au trăit în țări și imperii diferite: Transilvania, Țara Românească, Moldova, apoi sub otomani, Habsburgi și ruși. Cu toate acestea, au rămas un singur popor cu o singură limbă. Două lucruri au ținut neamul laolaltă: **credința creștină**, cu bisericile și cărțile ei, și **limba**, purtată de păstori, negustori și preoți peste munți. Firul roșu al acestei pagini este chiar creștinismul, ca fapt de istorie: de la primele comunități din Dacia până la tiparnițele care au dat tuturor românilor aceeași carte.

> **Știai că** numele site-ului vine din prima frază a Noului Testament? „Cartea neamului lui Isus Hristos, fiul lui David, fiul lui Avraam” (Matei 1:1). O genealogie deschide Evanghelia; povestea ei e în ghidul despre [Nașterea lui Isus în Evanghelii](/ghid/nasterea-lui-isus-in-evanghelii).

## 1. Antichitatea daco-romană și primii creștini

**Pe scurt:** între anii 106 și 271–275, o parte din Dacia a fost provincie romană. Latina vorbită a devenit limba locului, iar creștinismul a ajuns aici prin soldați, negustori și coloniști, încă din primele secole.

### Dacia romană și stratul latin

Înainte de romani, în spațiul dintre Carpați, Dunăre și Marea Neagră trăiau geto-dacii. Cetățile grecești de pe malul mării, Histria, Tomis (Constanța) și Callatis (Mangalia), erau deja vechi de câteva sute de ani. În 101–102 și 105–106, împăratul Traian cucerește regatul lui Decebal, iar o parte din Dacia devine provincie romană. Vin coloniști din tot imperiul, se ridică orașe ca Ulpia Traiana Sarmizegetusa, Apulum (Alba Iulia), Napoca (Cluj) și Porolissum, se fac drumuri și mine. Latina vorbită, cea de pe stradă și din tabără, nu cea din cărți, devine limba comună.

Pe la 271–275, împăratul Aurelian retrage administrația și armata la sud de Dunăre. Nu pleacă însă toată lumea: oamenii de la sate rămân, legați de pământ, iar Dunărea rămâne vreme îndelungată un fluviu circulat, nu un zid. Dobrogea (Scythia Minor) rămâne romană, apoi bizantină, până în secolul al VII-lea.

### Cum a ajuns creștinismul aici

Creștinismul n-a venit la români printr-un singur botez al unui rege, cum s-a întâmplat la bulgari (864) sau la ruși (988). A venit încet, de jos în sus, odată cu oamenii, în limba latină. Tradiția leagă Dobrogea de propovăduirea apostolului Andrei. În Scythia Minor, Tomisul are episcop în secolul al IV-lea, iar în 1971, la Niculițel (județul Tulcea), s-a găsit o criptă cu moaștele unor martiri din vremea persecuțiilor de la începutul secolului al IV-lea. La nordul Dunării, obiecte creștine din secolele IV–VI arată comunități de credincioși și după retragerea romană; cel mai cunoscut este **donariul de la Biertan** (județul Sibiu), cu inscripția latină „Ego Zenovius votum posui” („Eu, Zenovie, am pus acest dar”).

Dovada cea mai puternică stă chiar în limbă. Cuvintele de bază ale credinței sunt latine, nu slave sau grecești: **Dumnezeu** (din Domine Deus), **biserică** (basilica), **creștin** (christianus), **cruce** (crux), **a boteza** (baptizare), **păcat** (peccatum), **înger** (angelus), **rugăciune** (rogatio), **lege** (lex, cu sensul vechi de „credință”), **Paște** (Pascha), **sărbătoare** și **a cumineca**. Ele arată că strămoșii românilor au fost creștini înainte de venirea slavilor.

> **Știai că** felul în care numărăm anii, „după Hristos”, a fost propus pe la anul 525 de Dionisie cel Mic (Dionysius Exiguus), un călugăr născut în Scythia Minor, adică în Dobrogea de azi? Tot din Scythia Minor erau, după cei mai mulți istorici, și Ioan Casian și călugării „sciți” cunoscuți în lumea creștină a secolelor V–VI. Despre axa vremurilor, vezi [Istoria umanității pe o axă](/istoria-umanitatii).

### Ce înseamnă asta pentru arborele familiei tale

- Din această epocă nu există acte de familie: genealogia documentată începe mult mai târziu, de obicei în secolele XVIII–XIX. Ce rămâne din antichitate e moștenirea comună: limba, credința, unele nume de locuri și de râuri (Mureș, Olt, Argeș, Siret, Prut, Dunăre).
- Prenumele creștine vechi (Ioan, Petru, Maria, Ilie, Gheorghe, Toader) se vor regăsi în actele tuturor provinciilor, scrise diferit în fiecare limbă. Vezi [cum citești un registru parohial](/ghid/cum-citesti-un-registru-parohial).
- Dacă vrei să vezi cum se leagă neamurile Scripturii de istoria lumii, pagina [Genealogii vechi](/genealogii-vechi) le pune pe o axă, de la Adam la Hristos.

## 2. Cum s-au născut poporul și limba română

**Pe scurt:** între secolele VII și X, populația romanizată de la nordul și sudul Dunării devine poporul român. Slavii, veniți din secolul al VI-lea, lasă multe cuvinte și o limbă de cult, slavona, dar nu schimbă gramatica latină a limbii.

### Etnogeneza: cum s-a format un popor

Formarea unui popor (etnogeneza) nu are o zi de naștere. Istoricii vorbesc despre un proces lung, între secolele IV și X, în care urmașii daco-romanilor trăiesc alături de valurile de popoare migratoare: goți, huni, gepizi, avari, slavi, apoi bulgari, unguri, pecenegi, cumani. Cei mai mulți au trecut; slavii au rămas mult timp printre localnici și s-au amestecat cu ei.

Românii apar în izvoarele scrise sub numele pe care li l-au dat vecinii: **vlahi** sau **valahi**. Un cronicar bizantin pomenește „vlahi drumeți” în Balcani pe la anul 976. Cronica maghiară a lui Anonymus (pe la 1200) vorbește despre voievozii Gelu, Glad și Menumorut din Transilvania, Banat și Crișana, iar Diploma cavalerilor ioaniți din 1247 pomenește cnezate și voievodate românești în Oltenia și sudul Carpaților, ale lui Ioan, Farcaș, Litovoi și Seneslau. Ei înșiși își spuneau **rumâni** sau **români**, de la romanus.

> **Știai că** „rumân” nu înseamnă „om fără pământ”? „Rumân” și „român” sunt același cuvânt, din latinescul romanus. Cum s-a ajuns de aici la numele **România** (prima dată într-o carte din 1816) și de unde vine mitul, citești în ghidul [Cum a apărut numele România și ce înseamnă „român” și „rumân”](/ghid/de-unde-vine-numele-romania).

### Ce a adus influența slavă

Din contactul cu slavii au rămas în română multe cuvinte de zi cu zi: **a iubi**, **prieten**, **nevastă**, **drag**, **a citi**, **sfânt**, **duh**, **rai**, **iad**, **slavă**, dar și multe nume de locuri (Bistrița, Târnava, Prahova, Ialomița). Mai important pentru genealogie: din secolele X–XI până în secolul al XVII-lea, **slavona** a fost limba bisericii și a cancelariilor domnești din Țara Românească și Moldova, așa cum latina era limba învățaților în Apus. Oamenii vorbeau românește, dar scriau în slavonă, cu litere chirilice.

Totuși, gramatica a rămas latină, iar cuvintele cele mai folosite (om, casă, pâine, apă, mamă, tată, frate, soră, a fi, a avea, unu, doi, trei) sunt latine. De aceea un vorbitor de italiană sau spaniolă recunoaște încă mult din română.

> **Știai că** există patru dialecte istorice ale limbii române? La nord de Dunăre, **dacoromâna**, limba noastră de azi; la sud de Dunăre, **aromâna**, **meglenoromâna** și **istroromâna**. Cele de la sud s-au despărțit de mult și s-au îndepărtat mai mult unele de altele. Cea de la nord, deși vorbită în țări diferite, a rămas una singură. Despre asta e capitolul 4.

### Ce înseamnă asta pentru arborele familiei tale

- Multe nume de familie românești vin din prenume vechi, din meserii sau din porecle; o parte au origine slavă (Novac, Dragomir, Radu) sau latină (Bărbat, Lup, Ursu). Vezi [de unde vine numele tău de familie](/ghid/de-unde-vine-numele-tau-de-familie) și [paginile de nume](/nume).
- Cele mai vechi acte de proprietate (hrisoavele domnești) sunt în slavonă. Dacă familia ta are o tradiție de moșneni sau răzeși, merită citit ghidul despre [răzeși, moșneni, clăcași și iobagi](/ghid/razesi-mosneni-clacasi-iobagi).

## 3. Voievodate, țări și regiuni istorice

**Pe scurt:** între secolele XI și XVI apar statele medievale românești: voievodatul Transilvaniei (în regatul Ungariei), Țara Românească (pe la 1310–1330) și Moldova (pe la 1359). Fiecare regiune istorică are un nume cu o poveste.

### Cum s-au format țările românești

În Transilvania, regatul Ungariei se întinde treptat între secolele XI și XIII. Ținutul are un voievod, iar regii aduc coloniști: **sașii** (germani din zona Rinului și Mosellei, începând cu secolul al XII-lea) și **secuii**. Românii rămân, în mare parte, la sate, cu cnezii și voievozii lor locali, mai ales în Maramureș, Țara Hațegului, Țara Făgărașului și Banat.

La sud și la est de Carpați se nasc două state românești. **Țara Românească** se închegă sub Basarab I, care câștigă bătălia de la Posada în 1330. **Moldova** pornește, după tradiție, cu „descălecatul” lui Dragoș din Maramureș și devine țară de sine stătătoare sub Bogdan I, pe la 1359. Faptul că întemeietorii Moldovei vin din Maramureș este el însuși o dovadă a legăturii vii peste Carpați.

Fiecare țară își are mitropolia ei, recunoscută de Patriarhia de la Constantinopol: Țara Românească în 1359, Moldova în 1401. Biserica a devenit astfel una dintre coloanele statului, iar mănăstirile ridicate de domni (Cozia, Putna, Voroneț, Curtea de Argeș) au fost și școli, și locuri unde s-au copiat cărți. Ștefan cel Mare (1457–1504) și Mihai Viteazul, care în 1600 a ajuns să conducă pentru scurt timp toate cele trei țări, au rămas în memoria tuturor românilor.

### Numele regiunilor istorice, pe rând

Mai jos găsești fiecare regiune: ce înseamnă numele, când apare prima dată, cine a stăpânit-o și în ce limbi sunt actele. Apasă pe o regiune ca s-o deschizi.

[[regiuni]]

> **Știai că** primul text românesc păstrat, scris în limba română, e o scrisoare? În 1521, un boier din Câmpulung, Neacșu, îl avertizează pe judele Brașovului, Hans Benkner, despre mișcările turcilor. Scrisoarea e în română, cu litere chirilice, și e trimisă dintr-o țară în alta, peste munți, între doi oameni care se înțelegeau perfect.

### Ce înseamnă asta pentru arborele familiei tale

- Află întâi **regiunea istorică** din care vine fiecare ramură, nu doar județul de azi: de ea depinde limba actelor și arhiva unde le cauți. Vezi [cum afli satul de origine](/ghid/cum-afli-satul-de-origine) și [paginile pe regiuni](/genealogie).
- Satul are adesea mai multe nume: românesc, maghiar, german sau slav. Caută-l sub toate, în [paginile de localități](/localitati) și pe [hărțile vechi austriece](/ghid/harti-vechi-ridicarile-austriece).
- Familiile de mici nobili (nemeși) și de boieri au acte mai vechi decât restul: [nemeși și boieri din Transilvania](/ghid/nemesi-si-boieri-din-transilvania).

## 4. Firul roșu: o singură limbă peste granițe

**Pe scurt:** secole la rând, românii au trăit în trei țări și în trei sau patru imperii. Limba lor ar fi putut să se rupă în limbi diferite, cum s-a întâmplat în alte părți ale Europei. Nu s-a întâmplat. Un român din Maramureș și unul din Oltenia, din Banat sau din Basarabia s-au înțeles mereu fără tălmaci.

Fenomenul e cu atât mai remarcabil cu cât nu a existat, până în 1859–1918, un stat care să impună o limbă comună. Unitatea s-a ținut de jos, prin viața oamenilor, și prin Biserică. Iată factorii concreți.

### Carpații: punte, nu zid

Păstorii au urcat vara cu turmele la munte și au coborât iarna la câmpie, de multe ori peste granița dintre țări. Mocanii din Săcele (lângă Brașov), din Mărginimea Sibiului sau din zona Bran-Rucăr își iernau oile în Bărăgan, în Dobrogea sau până în Basarabia și Crimeea. Unii s-au așezat acolo, cu femei și copii, și au întemeiat sate întregi de „ungureni”, cum li se spunea în Muntenia celor veniți din Transilvania. Transhumanța a ținut graiurile în contact vreme de sute de ani.

### Târguri, negustori și meșteșugari

Brașovul, Sibiul și Bistrița erau legate prin drumuri de comerț de Târgoviște, Câmpulung, București, Suceava și Iași. Negustorii români din Șcheii Brașovului făceau comerț cu Țara Românească și cu Balcanii; boierii și domnii din sud își cumpărau postav, unelte și arme din târgurile săsești. Ucenicii, căruțașii, preoții și călugării treceau dintr-o țară în alta. La biserica Sfântul Nicolae din Șcheii Brașovului, ctitorită cu ajutorul domnilor munteni, a funcționat una dintre cele mai vechi școli românești.

### Cartea bisericească, aceeași pentru toți

Momentul hotărâtor a fost trecerea de la slavonă la română în biserică, prin tipar. **Diaconul Coresi**, venit din Târgoviște, a tipărit la Brașov, între 1559 și 1583, primele cărți în limba română: un Catehism, Tetraevanghelul (1561), Apostolul, Cazania (1564), Psaltirea (1570). Graiul lor, cel din nordul Munteniei și sudul Transilvaniei, a devenit, prin cărțile care circulau peste tot, baza limbii literare. Au urmat **Palia de la Orăștie** (1582), **Cazania lui Varlaam** (Iași, 1643), adresată în prefață „cătră toată seminția românească, pretutindeni ce se află”, **Noul Testament de la Bălgrad** (Alba Iulia, 1648) și, mai ales, **Biblia de la București** (1688), prima traducere completă a Bibliei în română, făcută cu oameni din mai multe țări românești.

Aceste cărți se citeau la slujbă în fiecare duminică, în biserici din Maramureș până în Dobrogea. Preoții le copiau, le cumpărau și le duceau dintr-o provincie în alta. Pentru un sat în care puțini știau carte, slujba de duminică era locul unde toată lumea auzea aceeași limbă îngrijită. Așa a ajuns Biserica, poate fără să-și propună, păstrătoarea unității limbii. Povestea traducătorilor e pe larg în [Libertatea de a crede](/libertatea-de-a-crede#biblia).

> **Știai că** episodul Rusaliilor, din Faptele Apostolilor 2, în care fiecare îi aude pe apostoli „în limba lui”, era argumentul vechilor cărturari pentru slujba în limba poporului? Tocmai acest gând a dus, în secolele XVI–XVIII, la înlocuirea slavonei cu româna în bisericile românești.

### Fondul latin și culoarea regională

Peste fondul latin comun, fiecare regiune a adăugat cuvinte de la vecinii ei. În Ardeal se zice pită și crumpene (din germanul Grundbirne), în Banat picioci, în Moldova barabule, iar în Muntenia cartofi; toți înțeleg însă despre ce e vorba. Asta e culoare, nu ruptură: gramatica, verbele de bază și cuvintele vieții de familie (mamă, tată, frate, soră, bunic, nepot, cumnat, nuntă, botez) sunt aceleași peste tot. Lingviștii numesc aceste variante **graiuri**, nu limbi diferite.

În secolul al XVIII-lea, cărturarii **Școlii Ardelene** (Samuil Micu, Gheorghe Șincai, Petru Maior), formați în școlile Bisericii greco-catolice de la Blaj și din Roma, au scris despre originea latină a românilor și au cerut scrierea cu litere latine. Ideile lor au trecut munții și au pregătit unirile din secolul următor.

> **Știai că** însuși cuvântul **neam** a intrat în română din maghiară (nem)? Cuvintele vecinilor au devenit ale noastre fără să schimbe limba; azi „neam” e unul dintre cele mai românești cuvinte.

### Ce înseamnă asta pentru arborele familiei tale

- Aceeași familie poate avea ramuri în Transilvania și în Muntenia sau Moldova: păstorii, negustorii și fugarii au trecut munții în ambele sensuri. Dacă în satul tău din Muntenia sau Dobrogea există o „Ungureni” sau „Mocani”, caută strămoșii și în Ardeal.
- Numele de familie se scriu diferit de la o provincie la alta, dar sunt aceleași: Popa / Pap / Popp, Ioan / János / Johann. Vezi [nume schimbate și variante](/ghid/nume-schimbate-si-variante).
- Până pe la 1860, actele românești se scriau cu **chirilica românească**, apoi cu un [alfabet de tranziție](/glosar/alfabetul-de-tranzitie) și cu litere latine. Ghidul [scrierea chirilică românească](/ghid/scrierea-chirilica-romaneasca) te învață să le citești.

## 5. Sub imperii diferite

**Pe scurt:** între secolele XVI și XIX, Țara Românească și Moldova au fost autonome, dar sub suzeranitate otomană, iar Transilvania, Banatul și Bucovina au ajuns sub Habsburgi. Basarabia a intrat în Imperiul Rus în 1812. Fiecare stăpânire a lăsat altă limbă în arhive, alte cuvinte și alte obiceiuri administrative.

### Otomanii și fanarioții

Țara Românească și Moldova n-au fost transformate în provincii turcești: și-au păstrat domnii, boierii, Biserica și legile, dar plăteau tribut și primeau domnii aprobați de Poartă. Dobrogea, Banatul (1552–1716) și Brăila, Giurgiu și Turnu au fost însă stăpânite direct. În Moldova (1711–1821) și Țara Românească (1716–1821), domnii au fost numiți dintre grecii din cartierul Fanar al Constantinopolului, de unde vine numele de **domnii fanariote**. Din această perioadă au rămas în română multe cuvinte turcești (ciorbă, cafea, dulap, papuc, ciorap, chibrit) și grecești, iar în biserici, slujba și cântarea în limba greacă, alături de cea românească.

### Habsburgii și Austro-Ungaria

Transilvania intră sub Habsburgi la sfârșitul secolului al XVII-lea, Banatul în 1718, Bucovina în 1775. Administrația vieneză face recensăminte, hărți și registre amănunțite: conscripțiile, urbariile și ridicările topografice sunt azi aur pentru genealogie. Pe la 1700, o parte din românii ortodocși din Transilvania se unesc cu Roma, păstrând ritul răsăritean: așa se naște **Biserica greco-catolică**, care va da școlile de la Blaj. Din 1867, Transilvania și Banatul sunt conduse de la Budapesta, iar din 1895 starea civilă se ține de stat, în maghiară. Sașii și **șvabii** (germani colonizați în Banat și Satu Mare în secolul al XVIII-lea) își țin registrele în germană și latină.

### Imperiul Rus și Basarabia

În 1812, la pacea de la București, jumătatea de est a Moldovei, dintre Prut și Nistru, trece la Imperiul Rus și primește numele de Basarabia. Registrele parohiale (registrele metrice) se țin în rusă, școlile și administrația trec treptat la rusă, iar româna rămâne limba satelor și, multă vreme, a bisericilor. Totuși, oamenii de pe ambele maluri ale Prutului au continuat să vorbească aceeași limbă.

### Unde se vede fiecare stăpânire

- **Arhitectura:** cetățile și bisericile fortificate săsești, orașele baroce ale Banatului și Transilvaniei, casele cu foișor și culele din Oltenia, conacele boierești, geamiile din Dobrogea.
- **Numele de familie:** în Transilvania, nume românești scrise ungurește (Pap pentru Popa, Ianoș pentru Ioan) și nume luate din maghiară (Sabău, din Szabó, „croitor”); în Basarabia, prenume și patronimice trecute în acte după obiceiul rusesc (Ivan Petrovici); în Muntenia și Moldova, nume grecești ale unor familii boierești.
- **Vocabularul regional:** cuvinte germane în Banat și Ardeal (șpais, șnur, fruștuc), maghiare în Ardeal (oraș, a cheltui, a făgădui), rusești în Basarabia, turcești în sud.

> **Știai că** Biserica Ortodoxă din Transilvania a avut și ea un mare organizator, mitropolitul Andrei Șaguna (1808–1873), care a deschis sute de școli confesionale românești? Multe dintre registrele și școlile în care au învățat bunicii noștri se trag de acolo.

### Ce înseamnă asta pentru arborele familiei tale

- **Transilvania, Banat, Crișana, Maramureș:** registre parohiale în latină, maghiară, română (chirilică, apoi latină); conscripții și urbarii austriece; din 1895, stare civilă în maghiară. Ghiduri: [documente în latină](/ghid/documente-in-latina), [documente în maghiară și germană](/ghid/documente-in-maghiara-si-germana), [strămoși în armata austro-ungară](/ghid/stramosi-in-armata-austro-ungara).
- **Țara Românească și Moldova:** catagrafii și condici în română cu chirilice; mitrici din 1831–1832, după Regulamentele Organice; stare civilă din decembrie 1865. Ghid: [catagrafiile](/ghid/catagrafiile-din-moldova-si-tara-romaneasca).
- **Bucovina și Basarabia:** registre în germană și latină (Bucovina), în rusă (Basarabia). Ghiduri: [Bucovina](/ghid/bucovina-registre-si-arhive) și [Basarabia](/ghid/basarabia-registrele-parohiale).
- Datele din actele vechi pot fi pe **stil vechi** (calendarul iulian): vezi [calendarul iulian și gregorian](/ghid/calendarul-iulian-si-gregorian).
- Confesiunea familiei îți spune ce registre cauți: [confesiunea strămoșilor](/ghid/confesiunea-stramosilor).

## 6. Marile uniri și România modernă

**Pe scurt:** 1859, unirea Moldovei cu Țara Românească; 1877–1878, independența și Dobrogea; 1918, unirea Basarabiei, Bucovinei, Transilvaniei, Banatului, Crișanei și Maramureșului. Pentru prima dată, toți românii de la nord de Dunăre trăiesc, aproape toți, în același stat.

### 1859: Principatele Unite

În ianuarie 1859, Moldova și Țara Românească îl aleg pe același domn, Alexandru Ioan Cuza. Urmează reforme mari: secularizarea averilor mănăstirești (1863), reforma agrară (1864), Codul civil și starea civilă laică (1865), școala primară obligatorie. Din 1860–1862, scrierea oficială trece la alfabetul latin.

### 1877–1878: independența și Dobrogea

Războiul din 1877–1878 aduce independența, recunoscută la Congresul de la Berlin. România primește Dobrogea de Nord, dar cedează Rusiei sudul Basarabiei (județele Cahul, Bolgrad și Ismail). În 1881, țara devine regat. Ortodoxia română își câștigă și ea independența: Patriarhia de la Constantinopol recunoaște autocefalia Bisericii Ortodoxe Române în 1885.

### 1918: Marea Unire

În 1918, după Primul Război Mondial, se unesc cu România Basarabia (27 martie), Bucovina (28 noiembrie) și, prin adunarea de la Alba Iulia din 1 decembrie, Transilvania, Banatul, Crișana și Maramureșul. La Alba Iulia au fost peste o mie de delegați aleși, dar și zeci de mii de oameni veniți din toate satele, cu preoții, învățătorii și steagurile lor. Episcopii ortodox și greco-catolic au fost acolo împreună. Seria noastră despre [Marea Unire din 1918](/ghid/radacini-din-1918-ghid) te ajută să afli dacă un strămoș a fost acolo, iar ghidul despre [delegații de la Alba Iulia](/ghid/delegati-alba-iulia-1918) arată unde găsești listele.

### Ce înseamnă asta pentru arborele familiei tale

- După 1865 (în Vechiul Regat), după 1895 (în Transilvania și Banat) și după 1918 (peste tot), actele de [stare civilă](/ghid/registrele-de-stare-civila) devin principala sursă: le ceri de la primărie sau le găsești la Arhivele Naționale după 100 de ani. Vezi [cum ceri un act de stare civilă](/ghid/cum-ceri-un-act-de-stare-civila).
- Satele și orașele își schimbă numele după 1918: Kolozsvár devine Cluj, Nagyvárad devine Oradea, Temesvár devine Timișoara. Actele vechi vor folosi numele de atunci.
- Bărbații născuți între 1870 și 1900 au luptat, de multe ori, în armate diferite: austro-ungară, română sau rusă. Vezi [registrele militare](/ghid/registrele-militare) și [listele eroilor](/ghid/listele-eroilor-si-monumentele).

## 7. Secolul XX și diaspora de azi

**Pe scurt:** pierderile teritoriale din 1940, războiul, comunismul și apoi libertatea din 1989 au mutat milioane de oameni. Azi, o parte mare a neamului românesc trăiește în afara țării, dar limba și credința moștenite rămân legătura cu acasă.

### Rupturile din 1940 și comunismul

În 1940, România pierde Basarabia și nordul Bucovinei (ocupate de URSS), nordul Transilvaniei (la Ungaria, până în 1944) și Cadrilaterul (la Bulgaria). Urmează al Doilea Război Mondial și, din 1945–1947, regimul comunist. Biserica Greco-Catolică este desființată în 1948, iar mulți preoți și credincioși ai tuturor confesiunilor ajung în închisori. Familiile de țărani sunt obligate să intre în colective (1949–1962), o parte din bănățeni sunt deportați în Bărăgan (1951), iar mulți basarabeni și bucovineni sunt deportați în Siberia. Despre această perioadă vezi [Al Doilea Război Mondial](/istoria-umanitatii/al-doilea-razboi-mondial) și [Libertatea de a crede](/libertatea-de-a-crede).

### Marile valuri de migrație

Românii au plecat în valuri: din Transilvania și Banat spre America, între 1895 și 1914; după 1945, refugiații politici; în anii comunismului, sașii și șvabii plecați în Germania de Vest, care plătea statului român pentru fiecare; după 1990 și mai ales după intrarea în Uniunea Europeană (2007), milioane de oameni la muncă în Italia, Spania, Germania, Marea Britanie, Franța, Belgia, Austria și în multe alte țări. Astăzi, copiii lor cresc vorbind două limbi și vor să știe de unde vin. Paginile noastre pentru [diaspora](/diaspora) și ghidul [copiii din diaspora și bunicii din România](/ghid/copiii-din-diaspora-si-bunicii-din-romania) au fost scrise pentru ei.

### Ce înseamnă asta pentru arborele familiei tale

- Pentru 1940–1989: [registrele agricole și colectivizarea](/ghid/colectivizarea-si-registrele-agricole), [deportații în Bărăgan și Siberia](/ghid/deportati-in-baragan-si-siberia), [Ardealul de Nord 1940–1944](/ghid/ardealul-de-nord-1940-1944) și [dosarul de la Securitate](/ghid/dosarul-de-la-securitate-al-bunicului).
- Pentru cei plecați în America: [valurile de emigrare în America de Nord](/ghid/valurile-de-emigrare-in-america-de-nord). Pentru copiii născuți în străinătate: [transcrierea actelor din străinătate](/ghid/transcrierea-actelor-din-strainatate).
- Cei mai buni „arhivari” sunt încă bunicii. Înainte de orice arhivă, [întreabă-i pe bunici](/ghid/intrebari-pentru-bunici) și [înregistrează-le glasul](/ghid/cum-inregistrezi-glasul-bunicilor).

## Cum folosești această istorie în arborele tău

1. Pornește de la tine, părinți și bunici, cu locurile lor de naștere. [Începe arborele aici](/ghid/cum-incepi-arborele-genealogic).
2. Pune fiecare sat în **regiunea lui istorică** și în **epoca** în care au trăit strămoșii: de acolo știi limba actelor.
3. Află confesiunea familiei: ea îți spune ce registre parohiale cauți. Vezi [registrele parohiale online](/ghid/registre-parohiale-online).
4. Caută în [sursele publice gratuite](/surse-publice) și notează în arbore, la fiecare persoană, de unde ai luat informația.
5. Invită-ți rudele din alte orașe și țări: fiecare ramură știe altă bucată din poveste.

## Întrebări frecvente

### Când a apărut poporul român?

Formarea poporului român a fost un proces lung, nu un moment. Istoricii îl așază, în general, între secolele IV și X, din populația daco-romană rămasă după retragerea aureliană și din contactele cu populațiile migratoare, mai ales cu slavii. Primele mențiuni scrise despre vlahi (români) apar în izvoarele bizantine pe la sfârșitul secolului al X-lea.

### Cum au devenit românii creștini?

Românii au devenit creștini treptat, începând cu secolele II–IV, prin oameni obișnuiți din Imperiul Roman, nu prin botezul unui rege. Dovezile sunt obiectele creștine din secolele IV–VI, episcopia de la Tomis, martirii din Dobrogea și mai ales cuvintele de bază ale credinței, care sunt latine: Dumnezeu, biserică, creștin, cruce, botez, păcat.

### De ce se numește Transilvania așa?

Transilvania înseamnă „țara de dincolo de pădure” (ultra silvam), cum era văzută dinspre câmpia Tisei. Numele apare într-un act latin din 1075. Numele maghiar Erdély are același sens, iar Ardeal vine din Erdély. Numele german, Siebenbürgen, înseamnă „șapte cetăți”.

### De ce limba română nu s-a împărțit în mai multe limbi?

Pentru că oamenii au circulat mereu peste Carpați: păstorii cu turmele, negustorii între târgurile din Brașov, Sibiu, Iași și București, preoții și cărțile bisericești. Tipăriturile lui Coresi, Cazania lui Varlaam și Biblia de la București (1688) s-au citit în toate provinciile și au dat tuturor aceeași limbă îngrijită. Diferențele regionale au rămas la nivel de graiuri.

### În ce limbă sunt actele strămoșilor mei?

Depinde de regiune și de epocă. În Transilvania, Banat, Crișana și Maramureș: latină, maghiară, germană și română (cu chirilice, apoi cu litere latine). În Țara Românească și Moldova: română cu chirilice până pe la 1860, apoi cu litere latine. În Basarabia: rusă și română. În Bucovina: germană, latină, română și ucraineană.

### De unde știu din ce regiune istorică vine familia mea?

Pornește de la satul de naștere al bunicilor sau străbunicilor și caută județul de azi. Apoi verifică dacă satul era, înainte de 1918, în Transilvania, Banat, Bucovina, Basarabia sau în Vechiul Regat. Paginile noastre pe regiuni și pe localități îți spun numele vechi ale satului și unde sunt actele.

### Ce legătură are creștinismul cu istoria românilor?

Creștinismul este unul dintre firele care leagă toată istoria românilor: a venit în latină odată cu romanizarea, a dat mitropoliile țărilor medievale, a păstrat registrele de botez, cununie și înmormântare din care se face azi genealogia și, prin cărțile bisericești tipărite în română, a contribuit la unitatea limbii.

## Surse și lecturi

- Pentru nume de regiuni și atestări: Academia Română, *Istoria românilor*, vol. II–IV (Editura Enciclopedică), și dicționarele etimologice (DEX, Dicționarul limbii române).
- Pentru tipăriturile vechi: Biblioteca Academiei Române și Biblioteca Digitală BCU Cluj (cărți românești vechi, digitizate).
- Pentru registre și arhive: [Arhivele Naționale](/glosar/arhivele-nationale) și [cum sunt organizate arhivele](/ghid/cum-sunt-organizate-arhivele).
`;

export const PRACTIC = "Ce înseamnă asta pentru arborele familiei tale";

export function istoriaBlocks(): { before: Block[]; after: Block[] } {
  const [before, after] = TEXT.split("\n[[regiuni]]\n");
  return { before: parseBlocks(before), after: parseBlocks(after ?? "") };
}

/** Ghidurile și paginile cele mai apropiate, puse la final. */
export const LEGATE: { href: string; text: string }[] = [
  { href: "/istoria-umanitatii", text: "Istoria umanității pe o axă" },
  { href: "/genealogii-vechi", text: "Genealogii vechi, de la Adam la Hristos" },
  { href: "/libertatea-de-a-crede", text: "Libertatea de a crede: istoria Bisericii și a Bibliei în română" },
  { href: "/genealogie", text: "Genealogie pe regiuni, județe și orașe" },
  { href: "/ghid/de-unde-vine-numele-romania", text: "Cum a apărut numele România și ce înseamnă „rumân”" },
  { href: "/ghid/scrierea-chirilica-romaneasca", text: "Cum citești scrierea chirilică românească" },
  { href: "/ghid/registrele-de-stare-civila", text: "Registrele de stare civilă" },
  { href: "/surse-publice", text: "Unde îți cauți strămoșii gratuit" },
];
