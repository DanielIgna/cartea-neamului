import type { Region } from "./tipuri";

/**
 * Orașe noi din Italia, Spania și Germania (Daniel, 07.12.2026: „toată diaspora, cât de bine poți”). Doar fapte verificabile:
 * arhivele orașului, unde se cer actele locale și consulatul, fără cifre despre comunitate pe care nu le putem verifica.
 * Fiecare oraș are peste 300 de cuvinte proprii (CITY_MIN_WORDS) și paragrafe proprii (testul interzice paragrafe identice).
 */
type City = Omit<Region, "kind" | "langs" | "where" | "name"> & { name: string; where?: string };
const city = (c: City): Region => ({
  ...c, kind: "city", langs: ["ro"], name: { ro: c.name }, where: { ro: c.where ?? `în ${c.name}` },
  notes: { ...c.notes, ro: [...(c.notes.ro ?? []), ...(EXTRA[c.slug] ?? [])] },
});

const EXTRA: Record<string, string[]> = {
  padova: [
    "Dacă ai nevoie repede de un act din România și nu poți ajunge la consulat, o procură dată unei rude din țară e de obicei calea cea mai simplă: o semnezi la consulat sau la un notar, iar ruda ridică actul de la primăria unde ești înregistrat și ți-l trimite.",
    "Pentru familiile din Veneto venite din aceleași sate din Moldova sau din Maramureș, arborele poate deveni un proiect comun: verii din Padova, unchii din Spania și bunicii de acasă adaugă fiecare ce știu, iar copiii văd pe hartă de unde vin.",
  ],
  verona: [
    "Pentru copiii născuți în provincia Verona din părinți români, transcrierea certificatului de naștere în registrele românești e obligatorie ca să primească pașaport românesc. Ține la un loc certificatul italian, actele părinților și certificatul de căsătorie, ca dosarul să fie complet de la prima programare.",
    "Multe familii din Verona vin din aceleași câteva județe din România. Pe Cartea Neamului, pagina fiecărei localități îți spune de ce comună ține satul azi, ce nume de familie sunt frecvente acolo și unde sunt registrele lui vechi, un bun punct de plecare pentru partea românească a arborelui.",
  ],
  firenze: [
    "Pentru familiile mixte româno-italiene din Toscana, arborele are două jumătăți care se caută diferit: partea italiană în registrele comunelor și pe Antenati, partea românească pornind de la bunici și ajungând la registrele parohiale din arhivele județene. Merită făcute amândouă cât timp trăiesc cei care le țin minte.",
    "Dacă ai nevoie de un certificat de naștere duplicat din România, îl poți cere prin consulat sau prin cineva din țară, cu procură specială. Eliberarea certificatelor de stare civilă e gratuită; costă doar procura, traducerile sau trimiterea prin poștă.",
  ],
  alicante: [
    "Provincia are și mulți pensionari români veniți după ani de muncă în alte regiuni ale Spaniei sau în alte țări. Pentru ei, povestea familiei are multe opriri: un sat din România, poate Castellón sau Madrid, apoi coasta. Notează în arbore fiecare loc, cu anii lui, cât timp cei care le-au trăit le mai pot povesti.",
    "Când ceri din Spania un act vechi din România, dă cât mai multe detalii: numele complet, anul aproximativ, satul și comuna de atunci. Arhivele județene răspund mai repede când știu exact ce caută.",
  ],
  frankfurt: [
    "Dacă bunicii au fost sași sau șvabi din Transilvania sau Banat, o parte din actele familiei pot fi deja în Germania, la rudele plecate înainte de 1990. Întreabă-i pe cei mai în vârstă ce documente au adus cu ei: certificate vechi, cărți de rugăciuni cu date scrise de mână sau scrisori din satul de origine.",
    "Pentru o familie împărțită între Germania și România, un arbore comun e cel mai simplu mod de a ține evidența: fiecare adaugă de pe telefon nașterile, nunțile și pozele din ramura lui, iar arborele rămâne privat, doar pentru rudele invitate.",
  ],
  koln: [
    "Pentru copiii născuți în Renania de Nord-Westfalia din părinți români, certificatul german de naștere se transcrie în registrele românești prin consulatul de la Bonn. Cere de la Standesamt certificatul internațional sau formularul multilingv UE, ca să nu mai ai nevoie de traducere.",
    "Dacă familia ta are rude plecate în Germania în anii '70 sau '80, ele țin adesea minte lucruri pe care cei rămași acasă le-au uitat: cine a plecat primul, cum s-au împărțit pământurile, ce s-a întâmplat cu casa părintească. Întreabă-le și notează răspunsurile în arbore.",
  ],
};

export const EUROPE_CITIES_3: Region[] = [
  // ------------------------------------------------------------------ Italia
  city({
    slug: "padova", country: "it", name: "Padova",
    notes: { ro: [
      "Padova și Veneto au o comunitate românească mare, formată mai ales după 2002, când mulți români au venit să lucreze în construcții, în fabricile din zona industrială a orașului, în agricultură și în îngrijirea vârstnicilor. Multe familii locuiesc în comunele din jur, de la Cadoneghe și Vigonza până la Abano Terme sau Selvazzano Dentro.",
      "Orașul are una dintre cele mai vechi universități din lume, fondată în 1222, unde învață azi și mulți tineri născuți în Italia din părinți români. Pentru ei, întrebarea „de unde vine familia mea?” vine des la școală sau la facultate, când trebuie să-și prezinte originile.",
      "Pentru actele românești (certificate de naștere, procuri, pașapoarte, transcrierea nașterii copiilor), românii din Veneto merg la consulatul României care acoperă regiunea; lista oficială e pe site-ul ambasadei de la Roma, iar programarea se face pe econsulat.ro. Între Italia și România, actele de stare civilă circulă fără apostilă dacă ceri de la comune formularul standard multilingv al Uniunii Europene.",
      "Actele italiene ale familiei (nașteri, căsătorii, certificate de rezidență) se cer de la anagrafe și stato civile ale comunei unde locuiești sau unde s-a petrecut evenimentul, nu neapărat de la Padova. Archivio di Stato di Padova păstrează documente vechi ale provinciei, iar portalul Antenati are multe registre de stare civilă italiene, utile familiilor mixte româno-italiene.",
      "Un sfat pentru familiile din Veneto: notează în arbore și comuna italiană în care s-a născut fiecare copil, alături de satul din România al bunicilor. La orice transcriere sau cerere de act vei avea nevoie de ambele, iar copiii vor înțelege mai ușor drumul familiei între cele două țări.",
    ] },
  }),
  city({
    slug: "verona", country: "it", name: "Verona",
    notes: { ro: [
      "Verona și provincia ei au atras după 2002 mulți români în agricultură, în podgoriile din Valpolicella și din jurul lacului Garda, în turism, în logistică și în îngrijirea vârstnicilor. Comunitatea e împrăștiată între oraș și comunele din câmpie, unde multe familii și-au cumpărat case și și-au crescut copiii.",
      "Pentru actele din România, românii din provincia Verona merg la consulatul României care acoperă Veneto; verifică pe site-ul ambasadei de la Roma ce consulat îți corespunde și fă programarea pe econsulat.ro. Pentru nașterea unui copil în Italia, cere de la comune certificatul cu formularul multilingv UE: așa nu mai ai nevoie de apostilă și traducere la transcriere.",
      "Archivio di Stato di Verona păstrează documente vechi ale orașului și ale provinciei, iar actele recente se cer de la ufficio di stato civile al comunei. Dacă ai rude italiene în familie, registrele parohiale și cele de stare civilă de pe Antenati pot duce câteva generații înapoi.",
      "Mulți români din Verona lucrează sezonier sau au rude care fac drumul între Italia și România de mai multe ori pe an. Pentru familiile astea, arborele e un loc comun: fiecare adaugă de pe telefon ce știe, iar bunicii din țară pot completa numele vechi, poreclele și satele.",
      "Când bunicii vin în vizită la Verona, roagă-i să se uite cu tine prin pozele vechi. Scrie sub fiecare poză cine e în ea, anul și locul. Peste câțiva ani, nimeni nu le va mai putea recunoaște, iar pozele fără nume își pierd povestea.",
    ] },
  }),
  city({
    slug: "firenze", country: "it", name: "Firenze",
    notes: { ro: [
      "Firenze și Toscana au o comunitate românească formată mai ales după 2002, în construcții, în turism și restaurante, în îngrijirea vârstnicilor și în atelierele de pielărie și textile din jurul orașului, de la Prato până la Empoli. Mulți tineri născuți aici din părinți români merg azi la liceele și la universitatea din Florența.",
      "Pentru actele românești, românii din Toscana merg la consulatul României care acoperă regiunea; lista oficială e pe site-ul ambasadei de la Roma, iar programarea se face pe econsulat.ro. Copiii născuți în Toscana din părinți români trebuie trecuți și în registrele românești, prin transcrierea certificatului de naștere.",
      "Archivio di Stato di Firenze e una dintre cele mai mari arhive de stat din Italia, cu documente ale orașului din Evul Mediu până azi. Actele italiene recente se cer de la anagrafe și stato civile ale comunei, iar pentru rudele italiene vechi registrele de pe Antenati sunt un bun punct de plecare.",
      "În școlile toscane, copiii primesc des ca temă arborele familiei. Pentru un copil cu bunici în România, tema e un bun prilej să-i sune și să afle cum îi chema pe străbunici, din ce sat erau și ce meserii aveau. Un arbore făcut împreună rămâne apoi al întregii familii, nu doar al temei.",
      "Pe Cartea Neamului, arborele e privat și îl văd doar rudele invitate, fiecare în limba lui: bunicii scriu în română, nepoții citesc în italiană. Așa, partea românească și cea italiană a familiei stau în același loc.",
    ] },
  }),
  // ------------------------------------------------------------------ Spania
  city({
    slug: "alicante", country: "es", name: "Alicante", mission: ["Valencia"],
    notes: { ro: [
      "Provincia Alicante are o comunitate românească mare, venită mai ales după 2000, în construcții, agricultură, turism și servicii, de la Alicante și Elche până la Benidorm, Torrevieja și Orihuela. Multe familii au copii născuți și crescuți în Spania, care vorbesc spaniola și valenciana la școală și româna acasă.",
      "Fiind în Comunitatea Valenciană, Alicante ține de regulă de consulatul general al României de la Valencia; zona exactă se verifică pe site-ul oficial al consulatului, iar programarea se face pe econsulat.ro. Între Spania și România, actele de stare civilă circulă fără apostilă dacă ceri de la Registro Civil certificatul plurilingv sau formularul standard multilingv al Uniunii Europene.",
      "Actele spaniole de stare civilă (naștere, căsătorie, deces) se cer de la Registro Civil al localității unde s-a petrecut evenimentul; multe cereri se pot face și online, prin sede electrónica a Ministerului Justiției. Archivo Histórico Provincial de Alicante păstrează documente vechi ale provinciei, utile familiilor mixte româno-spaniole.",
      "Pentru copiii născuți în Spania din părinți români, certificatul spaniol de naștere se transcrie în registrele românești ca să primească pașaport românesc. Fă-o din timp, pentru că programările la consulat se ocupă repede, și notează în arbore localitatea spaniolă a nașterii fiecărui copil.",
      "Multe familii din Alicante au rude împărțite între Spania, România și alte țări. Un arbore comun, completat de fiecare de pe telefon, adună la un loc ce știe fiecare: numele bunicilor, satele de origine și poveștile despre plecare.",
    ] },
  }),
  // ------------------------------------------------------------------ Germania
  city({
    slug: "frankfurt", country: "de", name: "Frankfurt am Main",
    notes: { ro: [
      "Frankfurt și regiunea Rin–Main au o comunitate românească în creștere, venită mai ales după 2007 și apoi după 2014, când românii au putut lucra liber în Germania: ingineri, informaticieni, medici și asistenți, oameni din finanțe, logistică și construcții. Mulți locuiesc în orașele din jur, de la Offenbach și Hanau până la Wiesbaden, Mainz sau Darmstadt.",
      "Pentru actele din România, românii din Hessen merg la consulatul României care acoperă landul; pagina oficială a ambasadei de la Berlin arată ce consulat ține fiecare land, iar programarea se face pe econsulat.ro. Între Germania și România, actele de stare civilă circulă fără apostilă dacă se folosește formularul standard multilingv al Uniunii Europene.",
      "Actele germane de stare civilă se cer de la Standesamt-ul orașului unde s-a petrecut evenimentul. Arhiva orașului, Institut für Stadtgeschichte, păstrează documente vechi ale Frankfurtului, utile pentru familiile mixte cu rădăcini germane.",
      "Pentru copiii născuți în Germania din părinți români, certificatul german de naștere trebuie transcris în registrele românești ca să primească acte românești. Cere de la Standesamt și certificatul internațional (mehrsprachig) sau formularul UE, ca să eviți traducerile.",
      "Familiile tinere din Frankfurt au adesea bunicii departe, în România. Cel mai bun moment pentru arbore e o vizită lungă sau un apel video de sărbători: întreabă cum îi chema pe străbunici, din ce sat erau și ce meserii aveau, și notează totul pe loc, cât încă îți poate spune cineva.",
    ] },
  }),
  city({
    slug: "koln", country: "de", name: "Köln", mission: ["Bonn"],
    notes: { ro: [
      "Köln și regiunea Rin–Ruhr, cel mai populat spațiu urban al Germaniei, au o comunitate românească venită în mai multe valuri: sași și șvabi stabiliți aici înainte de 1990 și români veniți după 2007, mai ales în industrie, logistică, sănătate și construcții. Multe familii locuiesc în orașele din jur, de la Bonn și Leverkusen până la Düsseldorf.",
      "Renania de Nord-Westfalia ține de consulatul general al României de la Bonn, aflat pe Legionsweg 14, după lista oficială a Ministerului de Externe german. Programarea pentru certificate, procuri, pașapoarte și transcrieri se face pe econsulat.ro.",
      "Arhiva istorică a orașului Köln s-a prăbușit în martie 2009, în timpul lucrărilor la metrou, iar o mare parte din documente au fost scoase de sub dărâmături și sunt restaurate de atunci. Actele germane recente de stare civilă se cer de la Standesamt-ul orașului unde s-a petrecut evenimentul.",
      "Pentru familiile de sași sau șvabi, același sat are adesea un nume german, unul maghiar și unul românesc. Când îl cauți pe Cartea Neamului, folosește numele românesc de azi; în arbore poți nota toate formele, ca să le găsească și rudele care le știu doar pe cele vechi.",
      "Mulți copii crescuți în Köln vorbesc germana mai bine decât româna. Un arbore făcut cu bunicii e și o lecție de limbă: numele satelor, poreclele și meseriile vechi spun o poveste pe care altfel n-ar mai auzi-o. Pe Cartea Neamului fiecare rudă vede arborele în limba ei.",
    ] },
  }),
];
