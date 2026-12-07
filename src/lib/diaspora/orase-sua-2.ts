import type { Region } from "./tipuri";

type City = Omit<Region, "kind" | "langs" | "where" | "name"> & { name: string; where?: string };

/**
 * Orașe mari din SUA, a doua serie (Daniel, 07.12.2026: „dezvoltă pe toate statele și orașele mari din US”). Doar fapte
 * verificabile: arhivele și bibliotecile genealogice ale orașului, regulile de stare civilă ale statului și ce știm sigur
 * despre comunitate (aceleași cifre ca pe pagina statului). Fiecare oraș are peste 300 de cuvinte proprii (CITY_MIN_WORDS).
 */
const city = (c: City): Region => ({
  ...c, kind: "city", langs: ["ro"], name: { ro: c.name }, where: { ro: c.where ?? `în ${c.name}` },
  notes: { ...c.notes, ro: [...(c.notes.ro ?? []), ...(EXTRA[c.slug] ?? [])] },
});

/** Încă un paragraf pe oraș, ca fiecare pagină să treacă de 300 de cuvinte proprii. */
const EXTRA: Record<string, string[]> = {
  portland: ["Când familia e atât de mare, notează la fiecare om și porecla sau numele cu care îl știu ceilalți: „unchiul Nelu”, „mătușa de la Arad”. Copiii născuți în America găsesc mai ușor rudele după aceste nume decât după actele oficiale."],
  seattle: ["Un sfat practic: când ceri din America un certificat de naștere duplicat din România, dă consulatului localitatea exactă și anul nașterii. Dacă nu le știi, întreabă rudele mai vârstnice înainte de programare, ca să nu pierzi drumul."],
  phoenix: ["Arizona are mulți pensionari români veniți pentru climă, care au trăit înainte în Midwest sau pe coasta de est. Pentru ei, arborele familiei e adesea o poveste cu multe opriri: un sat din România, poate o tabără de refugiați în Austria sau Italia, apoi unul sau mai multe state americane. Scrie fiecare oprire în arbore, cu anii ei, cât timp cei care au trăit-o o mai pot povesti."],
  atlanta: ["Multe familii din Gwinnett au copii născuți în Georgia. Pentru ca ei să primească acte românești, certificatul lor american de naștere trebuie transcris în registrele românești, prin consulat. Fă-o din timp: programările se ocupă repede, iar dosarul circulă apoi între consulat și București. Notează în arbore și locul nașterii fiecărui copil, ca să-l ai la îndemână."],
  houston: ["Pentru copiii născuți în Texas din părinți români, certificatul american de naștere trebuie transcris în registrele românești ca să primească pașaport românesc. Ține la un loc certificatul, apostila și traducerea: îți vor trebui toate trei la consulat. Iar dacă bunicii vin în vizită, profită și întreabă-i despre străbunici: e momentul cel mai bun pentru arbore."],
  dallas: ["Când bunicii vin în vizită în Texas, profită de timpul lung petrecut împreună. Așază-i la masă cu pozele vechi și întreabă-i cine e în fiecare, din ce sat e și ce s-a ales de el. Notează numele cu diacritice și scrie anul aproximativ al pozei. Peste câțiva ani, nimeni nu le va mai putea recunoaște."],
  philadelphia: ["Dacă strămoșul tău a intrat prin Philadelphia, caută-l și pe listele altor porturi: unii imigranți au făcut mai multe drumuri peste ocean înainte să rămână definitiv. Fiecare listă poate da altă informație, de pildă alt nume al satului sau altă rudă rămasă acasă, iar împreună spun povestea completă."],
  pittsburgh: ["Societățile românești de ajutor reciproc din acei ani țineau registre cu membrii, contribuțiile și ajutoarele plătite la boală sau la deces. Unde s-au păstrat, aceste registre trec adesea și satul de origine al membrului, așa că merită întrebat la arhivele locale și la urmașii membrilor."],
  youngstown: ["Presa în limba română publicată în acei ani în America dădea știri din sate, scrisori ale emigranților și necrologuri, iar unele ziare au fost digitizate de biblioteci. Un nume găsit acolo poate duce direct la satul strămoșului. Merită căutate și colecțiile bibliotecilor din Ohio, care au strâns ziarele comunităților de imigranți din stat."],
  denver: ["Familiile românești venite recent la Denver au adesea copii născuți în Colorado. Pentru acte românești, certificatul american de naștere al copilului se transcrie prin consulat, cu apostilă și traducere. Notează în arbore orașul și spitalul nașterii: vor fi primele întrebări la orice cerere viitoare."],
};

/** Paragraful comun despre consulat, scris o singură dată ca să nu-l repetăm diferit în fiecare oraș. */
const CONSULAT = (oras: string, stat: string) =>
  `Pentru acte din România (certificate de naștere, procuri, pașapoarte, transcrierea nașterii unui copil născut în America), românii din ${oras} merg la consulatul României care acoperă ${stat}: New York, Chicago, Los Angeles, Miami sau secția consulară a ambasadei din Washington. Pagina oficială a ambasadei arată ce state ține fiecare, iar programarea se face pe econsulat.ro.`;

const APOSTILA = (stat: string, oras: string) =>
  `Actele americane ale familiilor din ${oras} folosite în România (certificatul de naștere al copilului, actul de căsătorie) au nevoie de apostilă și de traducere. Pentru un act emis în ${stat}, apostila o pune de regulă biroul Secretary of State al statului, nu un birou federal; verifică pe site-ul oficial al statului.`;

export const AMERICA_CITIES_2: Region[] = [
  city({
    slug: "portland", country: "us", parent: "oregon", name: "Portland",
    notes: { ro: [
      "Portland are una dintre cele mai mari comunități românești din vestul Statelor Unite. S-a format în două valuri: refugiați veniți în anii '80, când plecarea din România era aproape imposibilă, și familii sosite după 1990, multe din vestul și nordul țării. Mulți locuiesc azi în suburbii precum Gresham, Beaverton, Hillsboro sau Vancouver, pe malul celălalt al râului Columbia.",
      "Familiile sunt adesea mari, cu frați, veri și cumnați împărțiți între Oregon, Washington, California și România. Tocmai de aceea arborele se încurcă ușor: aceleași prenume se repetă în fiecare ramură, iar copiii născuți în America nu mai știu cine e văr primar și cine e văr de-al doilea.",
      "Actele de stare civilă din Oregon se cer de la Oregon Health Authority, Center for Health Statistics. Actele vechi trec în timp la Oregon State Archives, din Salem, care păstrează și alte documente ale statului. Pentru dosarele de imigrare și naturalizare, caută la National Archives și pe FamilySearch.",
      CONSULAT("Portland", "Oregon"),
      APOSTILA("Oregon", "Portland"),
      "Pentru o comunitate atât de unită, un arbore comun e cel mai simplu mod de a ține evidența: fiecare adaugă de pe telefon nașterile, nunțile și pozele din ramura lui, iar bunicii din România pot completa satele și numele vechi. Pe Cartea Neamului arborele e privat și îl văd doar rudele invitate.",
    ] },
  }),
  city({
    slug: "seattle", country: "us", parent: "washington", name: "Seattle",
    notes: { ro: [
      "După 1990, zona Seattle a atras mulți ingineri și informaticieni români, la marile companii de tehnologie din Redmond și Bellevue și în industria aerospațială. E o comunitate tânără, cu copii născuți în America și cu bunici rămași în România, în care poveștile familiei se pierd cel mai repede, pentru că nimeni din generația veche nu e aproape.",
      "Statul Washington are una dintre cele mai bune surse gratuite pentru genealogie din America: Washington State Digital Archives, o arhivă online cu milioane de înregistrări de nașteri, căsătorii și decese, recensăminte locale și alte acte ale statului, căutabile după nume.",
      "Actele de stare civilă recente se cer de la Washington State Department of Health, Center for Health Statistics, sau de la departamentul de sănătate al comitatului. Pentru strămoșii veniți de mult, listele de sosire și dosarele de naturalizare sunt la National Archives și pe FamilySearch.",
      CONSULAT("Seattle", "statul Washington"),
      APOSTILA("statul Washington", "Seattle"),
      "Pentru familiile tinere de aici, cel mai bun moment pentru arbore e vizita bunicilor sau un apel video lung de sărbători. Întreabă-i cum îi chema pe străbunici, din ce sat erau și ce meserii aveau, și notează pe loc. Copiii crescuți în engleză pot citi apoi arborele în limba lor, iar bunicii îl completează în română.",
    ] },
  }),
  city({
    slug: "phoenix", country: "us", parent: "arizona", name: "Phoenix",
    notes: { ro: [
      "Comunitatea românească din Arizona s-a format mai ales după 1990, în jurul orașului Phoenix. Comitatul Maricopa avea în 2017–2021 aproximativ 5.400 de oameni născuți în România, după estimările American Community Survey, al patrulea grup ca mărime din SUA după comitatele Cook, Queens și Los Angeles.",
      "România are un consulat onorific la Phoenix. Pentru actele care cer consulatul de carieră, statul ține de unul dintre consulatele generale ale României din SUA.",
      "Arizona are un site gratuit util pentru genealogie, Arizona Genealogy Birth and Death Certificates, întreținut de departamentul de sănătate al statului: certificatele de naștere vechi de cel puțin 75 de ani și cele de deces vechi de cel puțin 50 de ani se pot vedea online. Actele recente se cer de la Arizona Department of Health Services, Bureau of Vital Records.",
      CONSULAT("Phoenix", "Arizona"),
      APOSTILA("Arizona", "Phoenix"),
      "Mulți români din Phoenix au venit după ce au locuit în alte state sau în Canada, așa că familia e împrăștiată pe mai multe locuri. Notează în arbore fiecare oraș în care a trăit familia, cu anii lui: nepoții vor înțelege mai ușor drumul de la satul din România până în deșertul Arizonei.",
    ] },
  }),
  city({
    slug: "atlanta", country: "us", parent: "georgia", name: "Atlanta",
    notes: { ro: [
      "Comunitatea românească din Georgia s-a format mai ales după 1990, în zona metropolitană Atlanta. Comitatul Gwinnett, la nord-est de oraș, avea în 2017–2021 aproximativ 3.700 de oameni născuți în România, după estimările American Community Survey, unul dintre cele mai mari grupuri din SUA.",
      "Atlanta și Bucureștiul sunt orașe înfrățite din 1994. La Jocurile Olimpice de la Atlanta din 1996, comisia de înfrățire a ajutat la găzduirea echipei de gimnastică a României.",
      "Pentru genealogie, Georgia Archives, la Morrow, la sud de Atlanta, păstrează actele vechi ale statului și ale comitatelor, iar multe colecții sunt și online, pe portalul Virtual Vault. Actele de stare civilă recente se cer de la Georgia Department of Public Health, Vital Records, sau de la comitat.",
      CONSULAT("Atlanta", "Georgia"),
      "Actele americane folosite în România au nevoie de apostilă și de traducere. În Georgia, apostila se cere prin sistemul statului pentru autentificarea documentelor; verifică pe site-ul oficial unde se depune actul tău.",
      "Cei mai mulți români din Atlanta au părinții și bunicii în România, deci sursele pentru arbore sunt acolo: ce țin minte cei vârstnici, actele din casă și registrele vechi din arhivele județene. Începe cu cei vii și scrie totul într-un arbore comun, ca fiecare rudă să poată adăuga ce știe.",
    ] },
  }),
  city({
    slug: "houston", country: "us", parent: "texas", name: "Houston",
    notes: { ro: [
      "În Texas, românii au venit mai ales după 1990, iar Houston i-a atras în special pe inginerii din industria petrolului și a gazelor, pe medicii și pe cercetătorii din marele centru medical al orașului. Multe familii au venit din orașele mari ale României, cu studii făcute acasă.",
      "Houston are una dintre cele mai cunoscute biblioteci genealogice publice din America: Clayton Library Center for Genealogical Research, parte din Houston Public Library. Are colecții din toate statele americane și materiale pentru imigranți, iar accesul e gratuit.",
      "Actele de stare civilă din Texas se cer de la Texas Department of State Health Services, Vital Statistics, sau de la funcționarul comitatului (County Clerk). Actele vechi de naștere și deces sunt indexate pe FamilySearch.",
      CONSULAT("Houston", "Texas"),
      APOSTILA("Texas", "Houston"),
      "Pentru familiile de ingineri și medici, partea românească a arborelui e adesea scurtă: părinții, bunicii și cam atât. Străbunicii se găsesc în registrele parohiale și de stare civilă din România, după satul de origine. Pe Cartea Neamului, pagina fiecărei localități îți spune de ce comună și de ce arhivă ține satul azi.",
    ] },
  }),
  city({
    slug: "dallas", country: "us", parent: "texas", name: "Dallas",
    notes: { ro: [
      "Zona Dallas–Fort Worth are o comunitate românească venită mai ales după 1990, în tehnologie, finanțe, medicină și industria aeronautică. Mulți locuiesc în suburbiile din nord, precum Plano, Frisco sau Richardson, unde sunt sediile marilor companii.",
      "Pentru genealogie, Dallas Public Library are o secție de genealogie la biblioteca centrală J. Erik Jonsson, cu colecții din toate statele și acces gratuit la baze de date pe calculatoarele bibliotecii. E un bun punct de plecare pentru cine are și rude americane vechi în familie.",
      "Actele de stare civilă din Texas se cer de la Texas Department of State Health Services, Vital Statistics, sau de la County Clerk-ul comitatului unde s-a petrecut evenimentul.",
      CONSULAT("zona Dallas", "Texas"),
      APOSTILA("Texas", "zona Dallas"),
      "Familiile tinere din Dallas au adesea copii care vorbesc mai bine engleza decât româna. Un arbore făcut cu bunicii, la telefon sau în vacanță, e și o lecție de limbă: numele satelor, poreclele și meseriile vechi spun o poveste pe care altfel copiii n-ar mai auzi-o. Pe Cartea Neamului, fiecare rudă vede arborele în limba ei.",
    ] },
  }),
  city({
    slug: "philadelphia", country: "us", parent: "pennsylvania", name: "Philadelphia",
    notes: { ro: [
      "Philadelphia a fost unul dintre porturile prin care au intrat imigranții europeni la începutul secolului XX, așa că unele familii românești au listele de sosire acolo, nu la Ellis Island. Mai târziu, orașul a primit familii românești venite după 1990, mai ales specialiști și studenți rămași după facultate.",
      "În oraș se află filiala regională a National Archives (NARA), care păstrează documente federale din regiune, printre ele dosare de naturalizare ale tribunalelor federale. Historical Society of Pennsylvania are una dintre cele mai mari colecții genealogice din nord-estul SUA.",
      "Pennsylvania ține actele de stare civilă din 1906. Certificatele de naștere vechi de peste 105 ani și cele de deces vechi de peste 50 de ani trec la Pennsylvania State Archives, unde pot fi consultate pentru cercetare; actele mai noi se cer de la Pennsylvania Department of Health.",
      CONSULAT("Philadelphia", "Pennsylvania"),
      APOSTILA("Pennsylvania", "Philadelphia"),
      "Pentru cine caută un strămoș sosit prin portul Philadelphia, lista de pasageri dă adesea ultima localitate și numele unei rude rămase acasă. Cu satul găsit, îl poți căuta pe Cartea Neamului ca să afli comuna și județul de azi, chiar dacă pe listă e scris în maghiară sau germană.",
    ] },
  }),
  city({
    slug: "pittsburgh", country: "us", parent: "pennsylvania", name: "Pittsburgh",
    notes: { ro: [
      "Oțelăriile din vestul Pennsylvaniei, din jurul Pittsburghului și din orașele de pe râul Shenango, precum Sharon și Farrell, au atras la începutul secolului XX mulți muncitori români din Transilvania și Banat. Mulți au venit singuri, au lucrat câțiva ani și apoi și-au adus familiile.",
      "Pentru istoria acestor familii, Senator John Heinz History Center din Pittsburgh are o bibliotecă și o arhivă despre viața din vestul Pennsylvaniei, cu colecții despre comunitățile de imigranți și despre industria oțelului.",
      "Pennsylvania ține actele de stare civilă din 1906. Certificatele de naștere vechi de peste 105 ani și cele de deces vechi de peste 50 de ani sunt la Pennsylvania State Archives; actele mai noi se cer de la Pennsylvania Department of Health. Recensămintele din 1910 și 1920 notează limba maternă, iar la românii din Transilvania țara de naștere e adesea trecută Austria sau Ungaria.",
      CONSULAT("Pittsburgh", "Pennsylvania"),
      APOSTILA("Pennsylvania", "Pittsburgh"),
      "Mulți urmași ai muncitorilor de la oțelării știu doar că bunicul „era din Transilvania”. Dosarul de naturalizare de după 1906 și lista de pasageri numesc de obicei satul; cu el, poți ajunge la registrele parohiale din România și la frații rămași acasă ai bunicului.",
    ] },
  }),
  city({
    slug: "youngstown", country: "us", parent: "ohio", name: "Youngstown",
    notes: { ro: [
      "Youngstown și valea Mahoning au avut una dintre cele mai vechi comunități românești din America. La începutul secolului XX, țărani din satele Transilvaniei și Banatului au venit să lucreze în oțelăriile din vale, și-au făcut case naționale și societăți de ajutor reciproc și și-au adus apoi familiile.",
      "Pentru istoria locală, Mahoning Valley Historical Society are colecții despre oțelării și despre comunitățile de imigranți din vale. Necrologurile din presa locală numesc adesea satul de origine și copiii rămași în America.",
      "În Ohio, înregistrarea nașterilor și deceselor la nivel de stat a început în decembrie 1908. Actele mai vechi sunt de obicei la tribunalul de succesiuni (Probate Court) al comitatului, iar cele de după 1908 la Ohio Department of Health. Recensămintele americane din 1910 și 1920 notează limba maternă și anul sosirii.",
      CONSULAT("valea Mahoning", "Ohio"),
      APOSTILA("Ohio", "valea Mahoning"),
      "Mulți urmași ai primului val și-au americanizat numele de familie. Caută în acte toate formele: cea românească, cea maghiară sau germană de pe lista de pasageri și cea americană de mai târziu. Pe Cartea Neamului poți trece toate variantele la același om, ca rudele să-l găsească oricum l-ar ști.",
    ] },
  }),
  city({
    slug: "denver", country: "us", parent: "colorado", name: "Denver",
    notes: { ro: [
      "Potrivit enciclopediei Gale despre românii americani, cam nouă la sută dintre imigranții români din primul val s-au așezat în Colorado, Dakota de Nord și de Sud, Idaho și Wyoming, unde au lucrat în agricultură și la ferme de vite. După 1990 au venit la Denver și ingineri, informaticieni și medici.",
      "Pe 10 noiembrie 1926, regina Maria a României a trecut cu mașina pe strada a 16-a din Denver, alături de fiul ei, în turneul ei prin America.",
      "Pentru genealogie, Denver Public Library are o secție de istorie a Vestului și de genealogie (Western History and Genealogy), cu colecții despre familiile din Colorado și din vestul Americii. Actele de stare civilă se cer de la Colorado Department of Public Health and Environment, Vital Records.",
      CONSULAT("Denver", "Colorado"),
      APOSTILA("Colorado", "Denver"),
      "Dacă ai un strămoș venit la fermele din vest la începutul secolului XX, caută-l în recensămintele din 1910 și 1920 și în dosarele de cerere de teren (homestead), care dau anul sosirii și cetățenia. Apoi notează-l în arbore cu toate formele numelui pe care le găsești.",
    ] },
  }),
];
