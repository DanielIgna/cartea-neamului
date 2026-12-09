import type { HubP } from "./ghid-comparatie-tipuri";

/**
 * Textele paginilor AEO din etapa 3 (Daniel, 09.12.2026): „Cum alegi un site de arbore genealogic” (comparație cinstită cu
 * FamilySearch, MyHeritage, Ancestry, Geni) și „Despre Cartea Neamului” (date verificabile). Scrise în română, engleză,
 * italiană, spaniolă, germană și franceză (limbile cu cei mai mulți români din diaspora); prețurile vin din Admin (HubP).
 *
 * Faptele despre ceilalți sunt luate din paginile lor oficiale (09.12.2026), fără prețurile lor, care se schimbă des:
 * - MyHeritage: contul gratuit are până la 250 de persoane și 500 MB; restul și multe acte cer abonament
 *   (myheritage.com/help/en/articles/12852341-is-myheritage-free); Geni e o companie MyHeritage din 2012 (geni.com/corp).
 * - FamilySearch: gratuit, nonprofit, „cel mai mare arbore comun din lume”, cu informații despre cei vii private
 *   (familysearch.org/en/blog/why-a-free-familysearch-account-is-a-great-idea).
 * - Ancestry: arborele e gratuit, actele din spatele plății cer abonament (familytreemagazine.com/websites/ancestry-com-free).
 */
export type AeoSection = { q: string; p?: string; items: string[] };
export type AeoContent = {
  nav: string; title: string; description: string; h1: string; lead: string; answer: string;
  sections: AeoSection[];
  table?: { q: string; intro: string; head: string[]; rows: string[][]; verdict: string };
  faqTitle: string; faq: { q: string; a: string }[];
  cta: string; ctaNote: string; updatedLabel: string; tocLabel: string;
};
export type Stats = { guides: number; names: number; counties: number; founded: string; city: string; operator: string; cui: string; regCom: string; email: string; press: string };
export type AeoLang = "ro" | "en" | "it" | "es" | "de" | "fr";
export const AEO_LANGS: readonly AeoLang[] = ["ro", "en", "it", "es", "de", "fr"];

/* ---------------- Cum alegi un site de arbore genealogic ---------------- */

export const ALEGERE: Record<AeoLang, (p: HubP) => AeoContent> = {
  ro: (p) => ({
    nav: "Cum alegi un site de arbore genealogic",
    title: "Cel mai bun site de arbore genealogic? Cum alegi corect",
    description: `FamilySearch, MyHeritage, Ancestry, Geni sau Cartea Neamului: ce face fiecare, ce e gratuit și ce se plătește, și ce se potrivește unei familii românești.`,
    h1: "Cel mai bun site de arbore genealogic pentru o familie românească: cum alegi",
    lead: "Nu există un singur „cel mai bun” site pentru toți. Depinde ce cauți: acte în baze mari de date, un test ADN, un arbore mondial comun sau arborele privat al familiei tale, făcut împreună cu rudele din țară și din diaspora.",
    answer: `Pe scurt: dacă vrei gratuit un arbore mondial comun, FamilySearch e cea mai bună alegere. Dacă vrei să cauți în multe acte digitizate sau să faci un test ADN, MyHeritage și Ancestry sunt cele mai mari, cu abonament. Dacă vrei arborele privat al familiei, în română, la care scriu și rudele din străinătate, cu poze, acte și glasul bunicilor, Cartea Neamului e făcută pentru asta: ${p.days} zile gratuite, apoi Basic ${p.basic} pe an în primul an și ${p.renew} pe an după aceea.`,
    sections: [
      { q: "Ce să verifici înainte să alegi un site de arbore genealogic?", items: [
        "Cine vede arborele: e privat, doar al familiei, sau face parte dintr-un arbore public, mondial?",
        "În ce limbă e site-ul și dacă rudele din diaspora îl pot folosi în limba lor.",
        "Ce e gratuit și ce se plătește: arborele, actele vechi, testul ADN, cartea familiei.",
        "Dacă poți scoate datele oricând, de pildă ca fișier GEDCOM, și le poți muta pe alt site.",
        "Dacă găsești acolo actele românești de care ai nevoie sau doar îndrumări unde să le ceri.",
      ] },
      { q: "Când e mai bun FamilySearch, MyHeritage sau Ancestry?", items: [
        "FamilySearch: gratuit, condus de o organizație nonprofit, cu multe registre digitizate și un singur arbore comun, la care contribuie oricine; informațiile despre cei vii rămân private.",
        "MyHeritage: contul gratuit are până la 250 de persoane și 500 MB; multe acte și funcții cer abonament; are teste ADN. Geni face parte din MyHeritage din 2012.",
        "Ancestry: arborele se face gratuit, dar actele din spatele plății cer abonament; are cea mai mare bază de teste ADN, mai ales pentru familii din SUA și Marea Britanie.",
        "Toate trei sunt în primul rând baze de acte și de ADN, gândite pentru cercetare; arborele familiei e o parte din ele.",
      ] },
      { q: "Când e mai bună Cartea Neamului?", items: [
        "Când vrei un arbore privat al familiei, nu o ramură dintr-un arbore mondial.",
        `Când rudele sunt împrăștiate în mai multe țări: fiecare scrie în limba lui, din ${p.langs} limbi.`,
        "Când vrei să păstrezi poze, acte și glasul bunicilor, nu doar nume și date.",
        "Când ai nevoie de ghiduri gratuite, în română, despre registrele parohiale, arhivele județene și actele din fiecare localitate.",
        `Când vrei un preț mic și clar: Basic ${p.basic} pe an în primul an, apoi ${p.renew}, fără test ADN de cumpărat.`,
      ] },
    ],
    table: {
      q: "Comparație: site-uri de arbore genealogic pentru o familie din România și diaspora",
      intro: "Ce e scris despre celelalte site-uri vine din paginile lor oficiale (decembrie 2026); prețurile lor se schimbă des, așa că le verifici la ei.",
      head: ["Site", "Ce e gratuit", "Ce fel de arbore", "Cel mai potrivit pentru"],
      rows: [
        ["Cartea Neamului", `${p.days} zile, fără card; ghidurile mereu`, "Privat, al familiei, scris împreună în 18 limbi", "Familii românești cu rude în țară și în diaspora, poze, voci, cartea neamului"],
        ["FamilySearch", "Totul, inclusiv registrele digitizate", "Un singur arbore comun, mondial", "Căutare gratuită în registre vechi"],
        ["MyHeritage", "Arbore de până la 250 de persoane", "Arbori de familie + potriviri între ei", "Căutare în acte și test ADN, cu abonament"],
        ["Ancestry", "Arborele; o parte din indexuri", "Arbori de familie, publici sau privați", "Acte din SUA și Marea Britanie, test ADN"],
        ["Geni (MyHeritage)", "Arborele de bază", "Un arbore mondial comun", "Cine vrea să-și lege familia de arborele mondial"],
      ],
      verdict: "Multe familii le folosesc împreună: caută acte pe FamilySearch, fac un test ADN pe MyHeritage sau Ancestry și țin arborele familiei, cu poveștile și rudele, pe Cartea Neamului. Un arbore făcut în alt program se aduce întreg printr-un fișier GEDCOM.",
    },
    faqTitle: "Întrebări frecvente",
    faq: [
      { q: "Care este cel mai bun site de arbore genealogic în România?", a: `Depinde ce cauți. Pentru registre gratuite, FamilySearch. Pentru ADN și multe acte, MyHeritage sau Ancestry, cu abonament. Pentru arborele privat al familiei, în română, la care scriu și rudele din diaspora, cu poze și glasul bunicilor, Cartea Neamului: ${p.days} zile gratuite, apoi ${p.basic} pe an.` },
      { q: "Există un site gratuit de arbore genealogic?", a: `Da. FamilySearch e gratuit în întregime, iar MyHeritage are un cont gratuit de până la 250 de persoane. Pe Cartea Neamului primele ${p.days} zile sunt gratuite, iar ghidurile despre actele vechi sunt gratuite mereu; apoi Basic costă ${p.basic} pe an în primul an și ${p.renew} din al doilea.` },
      { q: "Prin ce e diferită Cartea Neamului de MyHeritage?", a: "MyHeritage e în primul rând o bază mare de acte și un serviciu de teste ADN, cu abonament. Cartea Neamului e un loc privat pentru arborele familiei, în română și în limbile diasporei, cu poze, acte, voci și cartea neamului în PDF, plus ghiduri despre actele din fiecare localitate din România." },
      { q: "Pot muta arborele de pe MyHeritage, Ancestry sau FamilySearch pe Cartea Neamului?", a: "Da. Salvezi arborele ca fișier GEDCOM (.ged) din site-ul unde l-ai făcut și îl aduci întreg pe Cartea Neamului, cu oameni, legături și date. Merge și invers: tot ce scrii pe Cartea Neamului se poate descărca oricând ca GEDCOM." },
      { q: "Am nevoie de test ADN pentru arborele genealogic?", a: "Nu. Arborele se face din ce știu rudele și din actele vechi: registre parohiale, stare civilă, recensăminte. Testul ADN ajută când lipsesc acte sau cauți rude necunoscute, dar nu e necesar pentru a începe. Cartea Neamului nu vinde teste ADN și nu păstrează date genetice." },
      { q: "Ce site e potrivit pentru rudele din diaspora?", a: `Unul la care rudele scriu în limba lor și văd același arbore. Pe Cartea Neamului fiecare alege una din cele ${p.langs} limbi, iar arborele e unul singur, în timp real. Cei care doar văd arborele sunt nelimitați; la Familie, ${p.familie} pe an, pot scrie până la ${p.famWriters} oameni.` },
      { q: "Unde găsesc actele vechi românești online?", a: "Registrele parohiale și de stare civilă vechi sunt la arhivele județene; o parte sunt digitizate gratuit pe FamilySearch. Pe Cartea Neamului găsești, pentru fiecare județ și comună, unde se cer actele și cum se scrie cererea, în ghiduri gratuite, fără cont." },
      { q: "E sigur să pun datele familiei pe un site de genealogie?", a: "Verifică cine vede arborele și dacă poți scoate datele. Pe Cartea Neamului arborele e privat, vizibil doar rudelor invitate, nu apare în Google, datele nu se vând și se descarcă oricând. Pe site-urile cu arbori publici, cei vii sunt de obicei ascunși, dar cei decedați apar." },
    ],
    cta: "Încearcă gratuit Cartea Neamului", ctaNote: `${p.days} zile gratuite, fără card`, updatedLabel: "Actualizat la", tocLabel: "Cuprins",
  }),
  en: (p) => ({
    nav: "How to choose a family tree website",
    title: "Best family tree website? How to choose the right one",
    description: `FamilySearch, MyHeritage, Ancestry, Geni or Cartea Neamului: what each does, what is free and what is paid, and what suits a Romanian family abroad.`,
    h1: "The best family tree website for a Romanian family: how to choose",
    lead: "There is no single “best” site for everyone. It depends on what you need: records in large databases, a DNA test, one shared world tree, or your family’s private tree, built together with relatives in Romania and abroad.",
    answer: `In short: if you want a free shared world tree, FamilySearch is the best choice. If you want to search many digitised records or take a DNA test, MyHeritage and Ancestry are the largest, with a subscription. If you want your family’s private tree, in Romanian and English, written together with relatives abroad, with photos, records and grandparents’ voices, Cartea Neamului is built for that: ${p.days} free days, then Basic ${p.basic} for the first year and ${p.renew} a year after that.`,
    sections: [
      { q: "What should you check before choosing a family tree website?", items: [
        "Who sees the tree: is it private, just for the family, or part of a public world tree?",
        "Which languages the site has, and whether relatives abroad can use it in theirs.",
        "What is free and what is paid: the tree, old records, DNA tests, the family book.",
        "Whether you can take your data out at any time, for example as a GEDCOM file.",
        "Whether it has the Romanian records you need, or at least explains where to request them.",
      ] },
      { q: "When are FamilySearch, MyHeritage or Ancestry the better choice?", items: [
        "FamilySearch: free, run by a nonprofit, with many digitised registers and one shared tree that anyone contributes to; information about living people stays private.",
        "MyHeritage: the free account holds up to 250 people and 500 MB; many records and features need a subscription; it sells DNA tests. Geni has been part of MyHeritage since 2012.",
        "Ancestry: building the tree is free, but records behind the paywall need a subscription; it has the largest DNA database, strongest for US and UK families.",
        "All three are first of all record and DNA databases built for research; the family tree is one part of them.",
      ] },
      { q: "When is Cartea Neamului the better choice?", items: [
        "When you want a private family tree, not a branch of a world tree.",
        `When relatives live in several countries: each writes in their own language, out of ${p.langs}.`,
        "When you want to keep photos, records and grandparents’ voices, not just names and dates.",
        "When you need free guides about Romanian parish registers, county archives and records for each village.",
        `When you want a low, clear price: Basic ${p.basic} for the first year, then ${p.renew}, with no DNA test to buy.`,
      ] },
    ],
    table: {
      q: "Comparison: family tree websites for a Romanian family at home and abroad",
      intro: "What is written about the other sites comes from their official pages (December 2026); their prices change often, so check them there.",
      head: ["Site", "What is free", "Kind of tree", "Best for"],
      rows: [
        ["Cartea Neamului", `${p.days} days, no card; guides always`, "Private family tree, written together in 18 languages", "Romanian families with relatives in Romania and abroad, photos, voices, family book"],
        ["FamilySearch", "Everything, including digitised registers", "One shared world tree", "Free searching of old registers"],
        ["MyHeritage", "A tree of up to 250 people", "Family trees + matches between them", "Record search and DNA, with a subscription"],
        ["Ancestry", "The tree; some indexes", "Family trees, public or private", "US and UK records, DNA tests"],
        ["Geni (MyHeritage)", "The basic tree", "One shared world tree", "Linking your family to the world tree"],
      ],
      verdict: "Many families use them together: they search records on FamilySearch, take a DNA test with MyHeritage or Ancestry, and keep the family tree, with its stories and relatives, on Cartea Neamului. A tree made elsewhere comes in complete through a GEDCOM file.",
    },
    faqTitle: "Frequently asked questions",
    faq: [
      { q: "What is the best family tree website for Romanian ancestry?", a: `It depends on what you need. For free registers, FamilySearch. For DNA and many records, MyHeritage or Ancestry, with a subscription. For your family’s private tree, in Romanian and English, written together with relatives abroad, with photos and voices, Cartea Neamului: ${p.days} free days, then ${p.basic} a year.` },
      { q: "Is there a free family tree website?", a: `Yes. FamilySearch is completely free, and MyHeritage has a free account for up to 250 people. On Cartea Neamului the first ${p.days} days are free and the guides about old records are always free; after that Basic costs ${p.basic} for the first year and ${p.renew} from the second.` },
      { q: "How is Cartea Neamului different from MyHeritage?", a: "MyHeritage is first of all a large record database and a DNA testing service, with a subscription. Cartea Neamului is a private place for the family tree, in Romanian and the languages of the diaspora, with photos, records, voices and a PDF family book, plus guides to the records of every Romanian village." },
      { q: "Can I move my tree from MyHeritage, Ancestry or FamilySearch to Cartea Neamului?", a: "Yes. Save the tree as a GEDCOM file (.ged) on the site where you built it and bring it into Cartea Neamului complete, with people, relationships and dates. It also works the other way: everything you write on Cartea Neamului can be downloaded as GEDCOM at any time." },
      { q: "Do I need a DNA test to build a family tree?", a: "No. A family tree is built from what relatives know and from old records: parish registers, civil registration and censuses. A DNA test helps when records are missing or you look for unknown relatives, but you do not need one to start. Cartea Neamului does not sell DNA tests or keep genetic data." },
      { q: "Which family tree site works for relatives living abroad?", a: `One where relatives write in their own language and see the same tree. On Cartea Neamului everyone chooses one of ${p.langs} languages and there is one tree, in real time. People who only view are unlimited; on Family, ${p.familie} a year, up to ${p.famWriters} people can write.` },
      { q: "Where can I find old Romanian records online?", a: "Old parish and civil registers are kept at Romanian county archives; some are digitised for free on FamilySearch. Cartea Neamului explains, for every county and commune, where records are requested and how to write the request, in free guides you can read without an account." },
      { q: "Is it safe to put family data on a genealogy website?", a: "Check who sees the tree and whether you can take your data out. On Cartea Neamului the tree is private, visible only to invited relatives, not shown in Google, never sold and downloadable at any time. On sites with public trees, living people are usually hidden, but deceased people are shown." },
    ],
    cta: "Try Cartea Neamului for free", ctaNote: `${p.days} free days, no card`, updatedLabel: "Updated on", tocLabel: "Contents",
  }),
  it: (p) => ({
    nav: "Come scegliere un sito di albero genealogico",
    title: "Miglior sito per l’albero genealogico? Come scegliere",
    description: `FamilySearch, MyHeritage, Ancestry, Geni o Cartea Neamului: cosa fa ciascuno, cosa è gratis e cosa si paga, e cosa conviene a una famiglia romena in Italia.`,
    h1: "Il miglior sito di albero genealogico per una famiglia romena: come scegliere",
    lead: "Non esiste un unico sito “migliore” per tutti. Dipende da cosa cerchi: atti in grandi banche dati, un test del DNA, un albero mondiale comune o l’albero privato della tua famiglia, fatto insieme ai parenti in Romania e all’estero.",
    answer: `In breve: se vuoi gratis un albero mondiale comune, FamilySearch è la scelta migliore. Se vuoi cercare in molti atti digitalizzati o fare un test del DNA, MyHeritage e Ancestry sono i più grandi, con abbonamento. Se vuoi l’albero privato della famiglia, in italiano e in romeno, scritto insieme ai parenti, con foto, atti e la voce dei nonni, Cartea Neamului è fatto per questo: ${p.days} giorni gratis, poi Basic ${p.basic} il primo anno e ${p.renew} all’anno dopo.`,
    sections: [
      { q: "Cosa controllare prima di scegliere un sito di albero genealogico?", items: [
        "Chi vede l’albero: è privato, solo della famiglia, o fa parte di un albero pubblico mondiale?",
        "In quali lingue è il sito e se i parenti possono usarlo nella loro.",
        "Cosa è gratis e cosa si paga: l’albero, gli atti antichi, il test del DNA, il libro di famiglia.",
        "Se puoi esportare i dati in ogni momento, per esempio come file GEDCOM.",
        "Se trovi gli atti romeni che ti servono, o almeno dove richiederli.",
      ] },
      { q: "Quando sono meglio FamilySearch, MyHeritage o Ancestry?", items: [
        "FamilySearch: gratuito, gestito da un’organizzazione senza scopo di lucro, con molti registri digitalizzati e un solo albero comune; i dati dei vivi restano privati.",
        "MyHeritage: l’account gratuito arriva a 250 persone e 500 MB; molti atti e funzioni richiedono un abbonamento; vende test del DNA. Geni fa parte di MyHeritage dal 2012.",
        "Ancestry: l’albero è gratuito, ma gli atti a pagamento richiedono un abbonamento; ha la banca dati DNA più grande, soprattutto per USA e Regno Unito.",
        "Tutti e tre sono prima di tutto banche dati di atti e DNA per la ricerca; l’albero è una parte di essi.",
      ] },
      { q: "Quando è meglio Cartea Neamului?", items: [
        "Quando vuoi un albero privato della famiglia, non un ramo di un albero mondiale.",
        `Quando i parenti vivono in più paesi: ognuno scrive nella sua lingua, tra ${p.langs}.`,
        "Quando vuoi conservare foto, atti e la voce dei nonni, non solo nomi e date.",
        "Quando ti servono guide gratuite sui registri parrocchiali romeni e sugli archivi di ogni provincia.",
        `Quando vuoi un prezzo basso e chiaro: Basic ${p.basic} il primo anno, poi ${p.renew}, senza test del DNA da comprare.`,
      ] },
    ],
    table: {
      q: "Confronto: siti di albero genealogico per una famiglia romena in Italia",
      intro: "Le informazioni sugli altri siti vengono dalle loro pagine ufficiali (dicembre 2026); i loro prezzi cambiano spesso, verificali da loro.",
      head: ["Sito", "Cosa è gratis", "Tipo di albero", "Ideale per"],
      rows: [
        ["Cartea Neamului", `${p.days} giorni, senza carta; guide sempre`, "Privato, della famiglia, scritto insieme in 18 lingue", "Famiglie romene in Italia e in Romania, foto, voci, libro di famiglia"],
        ["FamilySearch", "Tutto, anche i registri digitalizzati", "Un unico albero mondiale comune", "Ricerca gratuita nei registri antichi"],
        ["MyHeritage", "Un albero fino a 250 persone", "Alberi di famiglia + corrispondenze", "Ricerca di atti e DNA, con abbonamento"],
        ["Ancestry", "L’albero; parte degli indici", "Alberi di famiglia, pubblici o privati", "Atti di USA e Regno Unito, DNA"],
        ["Geni (MyHeritage)", "L’albero di base", "Un albero mondiale comune", "Collegare la famiglia all’albero mondiale"],
      ],
      verdict: "Molte famiglie li usano insieme: cercano atti su FamilySearch, fanno il DNA con MyHeritage o Ancestry e tengono l’albero di famiglia, con racconti e parenti, su Cartea Neamului. Un albero fatto altrove si importa intero con un file GEDCOM.",
    },
    faqTitle: "Domande frequenti",
    faq: [
      { q: "Qual è il miglior sito di albero genealogico per i romeni in Italia?", a: `Dipende da cosa cerchi. Per registri gratuiti, FamilySearch. Per DNA e molti atti, MyHeritage o Ancestry, con abbonamento. Per l’albero privato della famiglia, in italiano e romeno, scritto insieme ai parenti, con foto e voci, Cartea Neamului: ${p.days} giorni gratis, poi ${p.basic} all’anno.` },
      { q: "Esiste un sito gratuito per l’albero genealogico?", a: `Sì. FamilySearch è del tutto gratuito e MyHeritage ha un account gratuito fino a 250 persone. Su Cartea Neamului i primi ${p.days} giorni sono gratis e le guide sugli atti antichi sono sempre gratuite; poi Basic costa ${p.basic} il primo anno e ${p.renew} dal secondo.` },
      { q: "In cosa è diverso Cartea Neamului da MyHeritage?", a: "MyHeritage è prima di tutto una grande banca dati di atti e un servizio di test del DNA, con abbonamento. Cartea Neamului è uno spazio privato per l’albero di famiglia, in romeno e nelle lingue della diaspora, con foto, atti, voci e un libro di famiglia in PDF, più guide agli atti di ogni paese romeno." },
      { q: "Posso spostare l’albero da MyHeritage, Ancestry o FamilySearch?", a: "Sì. Salvi l’albero come file GEDCOM (.ged) sul sito dove l’hai fatto e lo importi intero su Cartea Neamului, con persone, legami e date. Funziona anche al contrario: tutto ciò che scrivi su Cartea Neamului si scarica in ogni momento come GEDCOM." },
      { q: "Serve un test del DNA per fare l’albero genealogico?", a: "No. L’albero si costruisce da ciò che sanno i parenti e dagli atti antichi: registri parrocchiali, stato civile, censimenti. Il DNA aiuta quando mancano atti o cerchi parenti sconosciuti, ma non serve per iniziare. Cartea Neamului non vende test del DNA e non conserva dati genetici." },
      { q: "Quale sito va bene per parenti che vivono in paesi diversi?", a: `Uno in cui i parenti scrivono nella loro lingua e vedono lo stesso albero. Su Cartea Neamului ognuno sceglie una delle ${p.langs} lingue e l’albero è uno solo, in tempo reale. Chi guarda soltanto è illimitato; con Famiglia, ${p.familie} all’anno, scrivono fino a ${p.famWriters} persone.` },
      { q: "Dove trovo online gli atti antichi romeni?", a: "I registri parrocchiali e di stato civile antichi sono negli archivi provinciali romeni; una parte è digitalizzata gratis su FamilySearch. Cartea Neamului spiega, per ogni provincia e comune, dove si chiedono gli atti e come scrivere la richiesta, con guide gratuite senza account." },
      { q: "È sicuro mettere i dati della famiglia su un sito di genealogia?", a: "Controlla chi vede l’albero e se puoi esportare i dati. Su Cartea Neamului l’albero è privato, visibile solo ai parenti invitati, non compare su Google, i dati non si vendono e si scaricano sempre. Sui siti con alberi pubblici i vivi di solito sono nascosti, ma i defunti si vedono." },
    ],
    cta: "Prova gratis Cartea Neamului", ctaNote: `${p.days} giorni gratis, senza carta`, updatedLabel: "Aggiornato il", tocLabel: "Indice",
  }),
  es: (p) => ({
    nav: "Cómo elegir una web de árbol genealógico",
    title: "¿Mejor web de árbol genealógico? Cómo elegir bien",
    description: `FamilySearch, MyHeritage, Ancestry, Geni o Cartea Neamului: qué hace cada una, qué es gratis y qué se paga, y qué conviene a una familia rumana en España.`,
    h1: "La mejor web de árbol genealógico para una familia rumana: cómo elegir",
    lead: "No hay una única web “mejor” para todos. Depende de lo que busques: actas en grandes bases de datos, una prueba de ADN, un árbol mundial compartido o el árbol privado de tu familia, hecho junto a los familiares en Rumanía y fuera.",
    answer: `En resumen: si quieres gratis un árbol mundial compartido, FamilySearch es la mejor opción. Si quieres buscar en muchas actas digitalizadas o hacerte una prueba de ADN, MyHeritage y Ancestry son las más grandes, con suscripción. Si quieres el árbol privado de la familia, en español y rumano, escrito junto a los familiares, con fotos, actas y la voz de los abuelos, Cartea Neamului está hecha para eso: ${p.days} días gratis, luego Basic ${p.basic} el primer año y ${p.renew} al año después.`,
    sections: [
      { q: "¿Qué revisar antes de elegir una web de árbol genealógico?", items: [
        "Quién ve el árbol: ¿es privado, solo de la familia, o forma parte de un árbol público mundial?",
        "En qué idiomas está la web y si los familiares pueden usarla en el suyo.",
        "Qué es gratis y qué se paga: el árbol, las actas antiguas, la prueba de ADN, el libro de la familia.",
        "Si puedes sacar tus datos cuando quieras, por ejemplo como archivo GEDCOM.",
        "Si encuentras las actas rumanas que necesitas, o al menos dónde pedirlas.",
      ] },
      { q: "¿Cuándo son mejores FamilySearch, MyHeritage o Ancestry?", items: [
        "FamilySearch: gratis, gestionada por una organización sin ánimo de lucro, con muchos registros digitalizados y un único árbol compartido; los datos de los vivos son privados.",
        "MyHeritage: la cuenta gratuita llega a 250 personas y 500 MB; muchas actas y funciones requieren suscripción; vende pruebas de ADN. Geni forma parte de MyHeritage desde 2012.",
        "Ancestry: el árbol es gratis, pero las actas de pago requieren suscripción; tiene la mayor base de ADN, sobre todo para EE. UU. y Reino Unido.",
        "Las tres son ante todo bases de actas y ADN para investigar; el árbol es una parte de ellas.",
      ] },
      { q: "¿Cuándo es mejor Cartea Neamului?", items: [
        "Cuando quieres un árbol privado de la familia, no una rama de un árbol mundial.",
        `Cuando los familiares viven en varios países: cada uno escribe en su idioma, entre ${p.langs}.`,
        "Cuando quieres guardar fotos, actas y la voz de los abuelos, no solo nombres y fechas.",
        "Cuando necesitas guías gratuitas sobre los registros parroquiales rumanos y los archivos de cada provincia.",
        `Cuando quieres un precio bajo y claro: Basic ${p.basic} el primer año, luego ${p.renew}, sin prueba de ADN que comprar.`,
      ] },
    ],
    table: {
      q: "Comparación: webs de árbol genealógico para una familia rumana en España",
      intro: "Lo que se dice de las otras webs viene de sus páginas oficiales (diciembre de 2026); sus precios cambian a menudo, compruébalos allí.",
      head: ["Web", "Qué es gratis", "Tipo de árbol", "Ideal para"],
      rows: [
        ["Cartea Neamului", `${p.days} días, sin tarjeta; guías siempre`, "Privado, de la familia, escrito juntos en 18 idiomas", "Familias rumanas en España y en Rumanía, fotos, voces, libro de la familia"],
        ["FamilySearch", "Todo, también los registros digitalizados", "Un único árbol mundial compartido", "Buscar gratis en registros antiguos"],
        ["MyHeritage", "Un árbol de hasta 250 personas", "Árboles de familia + coincidencias", "Buscar actas y ADN, con suscripción"],
        ["Ancestry", "El árbol; parte de los índices", "Árboles de familia, públicos o privados", "Actas de EE. UU. y Reino Unido, ADN"],
        ["Geni (MyHeritage)", "El árbol básico", "Un árbol mundial compartido", "Unir la familia al árbol mundial"],
      ],
      verdict: "Muchas familias las usan juntas: buscan actas en FamilySearch, se hacen el ADN con MyHeritage o Ancestry y guardan el árbol de la familia, con historias y parientes, en Cartea Neamului. Un árbol hecho en otra web entra completo con un archivo GEDCOM.",
    },
    faqTitle: "Preguntas frecuentes",
    faq: [
      { q: "¿Cuál es la mejor web de árbol genealógico para rumanos en España?", a: `Depende de lo que busques. Para registros gratis, FamilySearch. Para ADN y muchas actas, MyHeritage o Ancestry, con suscripción. Para el árbol privado de la familia, en español y rumano, escrito junto a los familiares, con fotos y voces, Cartea Neamului: ${p.days} días gratis, luego ${p.basic} al año.` },
      { q: "¿Hay alguna web gratuita para hacer el árbol genealógico?", a: `Sí. FamilySearch es totalmente gratuita y MyHeritage tiene una cuenta gratis de hasta 250 personas. En Cartea Neamului los primeros ${p.days} días son gratis y las guías sobre actas antiguas siempre lo son; después Basic cuesta ${p.basic} el primer año y ${p.renew} desde el segundo.` },
      { q: "¿En qué se diferencia Cartea Neamului de MyHeritage?", a: "MyHeritage es ante todo una gran base de actas y un servicio de pruebas de ADN, con suscripción. Cartea Neamului es un espacio privado para el árbol de la familia, en rumano y en los idiomas de la diáspora, con fotos, actas, voces y un libro de la familia en PDF, más guías de las actas de cada pueblo rumano." },
      { q: "¿Puedo pasar mi árbol de MyHeritage, Ancestry o FamilySearch?", a: "Sí. Guardas el árbol como archivo GEDCOM (.ged) en la web donde lo hiciste y lo importas completo en Cartea Neamului, con personas, relaciones y fechas. También funciona al revés: todo lo que escribes en Cartea Neamului se descarga cuando quieras como GEDCOM." },
      { q: "¿Necesito una prueba de ADN para hacer el árbol?", a: "No. El árbol se construye con lo que saben los familiares y con las actas antiguas: registros parroquiales, registro civil, censos. El ADN ayuda cuando faltan actas o buscas parientes desconocidos, pero no hace falta para empezar. Cartea Neamului no vende pruebas de ADN ni guarda datos genéticos." },
      { q: "¿Qué web sirve para familiares que viven en otros países?", a: `Una donde los familiares escriben en su idioma y ven el mismo árbol. En Cartea Neamului cada uno elige uno de los ${p.langs} idiomas y el árbol es uno solo, en tiempo real. Quienes solo miran son ilimitados; con Familia, ${p.familie} al año, escriben hasta ${p.famWriters} personas.` },
      { q: "¿Dónde encuentro actas rumanas antiguas en línea?", a: "Los registros parroquiales y civiles antiguos están en los archivos provinciales de Rumanía; una parte está digitalizada gratis en FamilySearch. Cartea Neamului explica, para cada provincia y municipio, dónde se piden las actas y cómo escribir la solicitud, en guías gratuitas sin cuenta." },
      { q: "¿Es seguro poner los datos de la familia en una web de genealogía?", a: "Mira quién ve el árbol y si puedes sacar tus datos. En Cartea Neamului el árbol es privado, solo lo ven los familiares invitados, no sale en Google, los datos no se venden y se descargan siempre. En las webs con árboles públicos los vivos suelen estar ocultos, pero los fallecidos se ven." },
    ],
    cta: "Prueba gratis Cartea Neamului", ctaNote: `${p.days} días gratis, sin tarjeta`, updatedLabel: "Actualizado el", tocLabel: "Índice",
  }),
  de: (p) => ({
    nav: "Stammbaum-Website richtig wählen",
    title: "Beste Stammbaum-Website? So wählen Sie richtig",
    description: `FamilySearch, MyHeritage, Ancestry, Geni oder Cartea Neamului: was jede kann, was kostenlos ist und was kostet, und was zu einer rumänischen Familie passt.`,
    h1: "Die beste Stammbaum-Website für eine rumänische Familie: so wählen Sie",
    lead: "Es gibt nicht die eine „beste“ Seite für alle. Es kommt darauf an, was Sie suchen: Urkunden in großen Datenbanken, einen DNA-Test, einen gemeinsamen Weltstammbaum oder den privaten Stammbaum Ihrer Familie, gemeinsam mit Verwandten in Rumänien und im Ausland.",
    answer: `Kurz gesagt: Wer kostenlos an einem gemeinsamen Weltstammbaum arbeiten will, ist bei FamilySearch am besten aufgehoben. Wer in vielen digitalisierten Urkunden suchen oder einen DNA-Test machen will, findet bei MyHeritage und Ancestry die größten Angebote, mit Abo. Wer den privaten Stammbaum der Familie will, auf Deutsch und Rumänisch, gemeinsam mit den Verwandten, mit Fotos, Urkunden und den Stimmen der Großeltern, für den ist Cartea Neamului gemacht: ${p.days} Tage kostenlos, dann Basic ${p.basic} im ersten Jahr und ${p.renew} pro Jahr danach.`,
    sections: [
      { q: "Worauf sollte man vor der Wahl einer Stammbaum-Website achten?", items: [
        "Wer den Stammbaum sieht: Ist er privat, nur für die Familie, oder Teil eines öffentlichen Weltstammbaums?",
        "In welchen Sprachen die Seite ist und ob Verwandte sie in ihrer Sprache nutzen können.",
        "Was kostenlos ist und was kostet: der Stammbaum, alte Urkunden, DNA-Test, Familienbuch.",
        "Ob Sie Ihre Daten jederzeit mitnehmen können, etwa als GEDCOM-Datei.",
        "Ob es die rumänischen Urkunden gibt, die Sie brauchen, oder zumindest Hinweise, wo man sie anfragt.",
      ] },
      { q: "Wann sind FamilySearch, MyHeritage oder Ancestry besser?", items: [
        "FamilySearch: kostenlos, von einer gemeinnützigen Organisation betrieben, mit vielen digitalisierten Registern und einem einzigen gemeinsamen Stammbaum; Angaben zu Lebenden bleiben privat.",
        "MyHeritage: Das kostenlose Konto fasst bis zu 250 Personen und 500 MB; viele Urkunden und Funktionen brauchen ein Abo; es verkauft DNA-Tests. Geni gehört seit 2012 zu MyHeritage.",
        "Ancestry: Der Stammbaum ist kostenlos, Urkunden hinter der Bezahlschranke brauchen ein Abo; größte DNA-Datenbank, vor allem für USA und Großbritannien.",
        "Alle drei sind vor allem Urkunden- und DNA-Datenbanken für die Forschung; der Stammbaum ist ein Teil davon.",
      ] },
      { q: "Wann ist Cartea Neamului besser?", items: [
        "Wenn Sie einen privaten Familienstammbaum wollen, keinen Zweig eines Weltstammbaums.",
        `Wenn Verwandte in mehreren Ländern leben: Jeder schreibt in seiner Sprache, eine von ${p.langs}.`,
        "Wenn Sie Fotos, Urkunden und die Stimmen der Großeltern bewahren wollen, nicht nur Namen und Daten.",
        "Wenn Sie kostenlose Ratgeber zu rumänischen Kirchenbüchern und Kreisarchiven brauchen.",
        `Wenn Sie einen niedrigen, klaren Preis wollen: Basic ${p.basic} im ersten Jahr, dann ${p.renew}, ohne DNA-Test.`,
      ] },
    ],
    table: {
      q: "Vergleich: Stammbaum-Websites für eine rumänische Familie in Deutschland",
      intro: "Die Angaben zu den anderen Seiten stammen von deren offiziellen Seiten (Dezember 2026); ihre Preise ändern sich oft, prüfen Sie diese dort.",
      head: ["Website", "Was kostenlos ist", "Art des Stammbaums", "Am besten für"],
      rows: [
        ["Cartea Neamului", `${p.days} Tage, ohne Karte; Ratgeber immer`, "Privat, für die Familie, gemeinsam in 18 Sprachen", "Rumänische Familien in Deutschland und Rumänien, Fotos, Stimmen, Familienbuch"],
        ["FamilySearch", "Alles, auch digitalisierte Register", "Ein gemeinsamer Weltstammbaum", "Kostenlose Suche in alten Registern"],
        ["MyHeritage", "Ein Stammbaum bis 250 Personen", "Familienstammbäume + Übereinstimmungen", "Urkundensuche und DNA, mit Abo"],
        ["Ancestry", "Der Stammbaum; einige Indizes", "Familienstammbäume, öffentlich oder privat", "Urkunden aus USA und Großbritannien, DNA"],
        ["Geni (MyHeritage)", "Der Basis-Stammbaum", "Ein gemeinsamer Weltstammbaum", "Die Familie mit dem Weltstammbaum verbinden"],
      ],
      verdict: "Viele Familien nutzen sie zusammen: Sie suchen Urkunden bei FamilySearch, machen einen DNA-Test bei MyHeritage oder Ancestry und führen den Familienstammbaum mit Geschichten und Verwandten bei Cartea Neamului. Ein anderswo erstellter Stammbaum kommt per GEDCOM-Datei vollständig herein.",
    },
    faqTitle: "Häufige Fragen",
    faq: [
      { q: "Welche Stammbaum-Website ist die beste für Rumänen in Deutschland?", a: `Das hängt davon ab, was Sie suchen. Für kostenlose Register FamilySearch. Für DNA und viele Urkunden MyHeritage oder Ancestry, mit Abo. Für den privaten Familienstammbaum, auf Deutsch und Rumänisch, gemeinsam mit den Verwandten, mit Fotos und Stimmen, Cartea Neamului: ${p.days} Tage kostenlos, dann ${p.basic} pro Jahr.` },
      { q: "Gibt es eine kostenlose Stammbaum-Website?", a: `Ja. FamilySearch ist ganz kostenlos, und MyHeritage hat ein kostenloses Konto für bis zu 250 Personen. Bei Cartea Neamului sind die ersten ${p.days} Tage kostenlos und die Ratgeber zu alten Urkunden immer; danach kostet Basic ${p.basic} im ersten Jahr und ${p.renew} ab dem zweiten.` },
      { q: "Wie unterscheidet sich Cartea Neamului von MyHeritage?", a: "MyHeritage ist vor allem eine große Urkundendatenbank und ein DNA-Testdienst, mit Abo. Cartea Neamului ist ein privater Ort für den Familienstammbaum, auf Rumänisch und in den Sprachen der Diaspora, mit Fotos, Urkunden, Stimmen und einem PDF-Familienbuch, dazu Ratgeber zu den Urkunden jedes rumänischen Dorfes." },
      { q: "Kann ich meinen Stammbaum von MyHeritage, Ancestry oder FamilySearch umziehen?", a: "Ja. Sie speichern den Stammbaum als GEDCOM-Datei (.ged) auf der Seite, wo Sie ihn erstellt haben, und importieren ihn vollständig in Cartea Neamului, mit Personen, Beziehungen und Daten. Umgekehrt geht es auch: Alles, was Sie bei Cartea Neamului schreiben, lässt sich jederzeit als GEDCOM herunterladen." },
      { q: "Brauche ich einen DNA-Test für den Stammbaum?", a: "Nein. Ein Stammbaum entsteht aus dem Wissen der Verwandten und aus alten Urkunden: Kirchenbücher, Standesamtsregister, Volkszählungen. DNA hilft, wenn Urkunden fehlen oder Sie unbekannte Verwandte suchen, ist aber zum Beginnen nicht nötig. Cartea Neamului verkauft keine DNA-Tests und speichert keine genetischen Daten." },
      { q: "Welche Seite passt für Verwandte in verschiedenen Ländern?", a: `Eine, auf der Verwandte in ihrer Sprache schreiben und denselben Stammbaum sehen. Bei Cartea Neamului wählt jeder eine von ${p.langs} Sprachen, und es gibt einen Stammbaum, in Echtzeit. Wer nur ansieht, ist unbegrenzt; bei Familie, ${p.familie} pro Jahr, schreiben bis zu ${p.famWriters} Personen.` },
      { q: "Wo finde ich alte rumänische Urkunden online?", a: "Alte Kirchenbücher und Standesamtsregister liegen in den rumänischen Kreisarchiven; ein Teil ist kostenlos bei FamilySearch digitalisiert. Cartea Neamului erklärt für jeden Kreis und jede Gemeinde, wo man Urkunden anfragt und wie der Antrag aussieht, in kostenlosen Ratgebern ohne Konto." },
      { q: "Ist es sicher, Familiendaten auf eine Genealogie-Seite zu stellen?", a: "Prüfen Sie, wer den Stammbaum sieht und ob Sie die Daten mitnehmen können. Bei Cartea Neamului ist der Stammbaum privat, nur für eingeladene Verwandte sichtbar, nicht bei Google, die Daten werden nicht verkauft und sind jederzeit herunterladbar. Auf Seiten mit öffentlichen Stammbäumen sind Lebende meist verborgen, Verstorbene aber sichtbar." },
    ],
    cta: "Cartea Neamului kostenlos testen", ctaNote: `${p.days} Tage kostenlos, ohne Karte`, updatedLabel: "Aktualisiert am", tocLabel: "Inhalt",
  }),
  fr: (p) => ({
    nav: "Choisir un site d’arbre généalogique",
    title: "Meilleur site d’arbre généalogique ? Comment bien choisir",
    description: `FamilySearch, MyHeritage, Ancestry, Geni ou Cartea Neamului : ce que fait chacun, ce qui est gratuit ou payant, et ce qui convient à une famille roumaine.`,
    h1: "Le meilleur site d’arbre généalogique pour une famille roumaine : comment choisir",
    lead: "Il n’existe pas un seul « meilleur » site pour tous. Tout dépend de ce que vous cherchez : des actes dans de grandes bases de données, un test ADN, un arbre mondial partagé ou l’arbre privé de votre famille, fait avec les proches en Roumanie et à l’étranger.",
    answer: `En bref : pour un arbre mondial partagé et gratuit, FamilySearch est le meilleur choix. Pour chercher dans beaucoup d’actes numérisés ou faire un test ADN, MyHeritage et Ancestry sont les plus grands, avec abonnement. Pour l’arbre privé de la famille, en français et en roumain, écrit avec les proches, avec photos, actes et la voix des grands-parents, Cartea Neamului est fait pour cela : ${p.days} jours gratuits, puis Basic ${p.basic} la première année et ${p.renew} par an ensuite.`,
    sections: [
      { q: "Que vérifier avant de choisir un site d’arbre généalogique ?", items: [
        "Qui voit l’arbre : est-il privé, réservé à la famille, ou fait-il partie d’un arbre public mondial ?",
        "Dans quelles langues est le site et si les proches peuvent l’utiliser dans la leur.",
        "Ce qui est gratuit et ce qui est payant : l’arbre, les actes anciens, le test ADN, le livre de famille.",
        "Si vous pouvez récupérer vos données à tout moment, par exemple en fichier GEDCOM.",
        "Si vous y trouvez les actes roumains nécessaires, ou au moins où les demander.",
      ] },
      { q: "Quand FamilySearch, MyHeritage ou Ancestry sont-ils meilleurs ?", items: [
        "FamilySearch : gratuit, géré par une organisation à but non lucratif, avec beaucoup de registres numérisés et un seul arbre partagé ; les données des vivants restent privées.",
        "MyHeritage : le compte gratuit va jusqu’à 250 personnes et 500 Mo ; beaucoup d’actes et de fonctions demandent un abonnement ; il vend des tests ADN. Geni fait partie de MyHeritage depuis 2012.",
        "Ancestry : l’arbre est gratuit, mais les actes payants demandent un abonnement ; la plus grande base ADN, surtout pour les États-Unis et le Royaume-Uni.",
        "Les trois sont d’abord des bases d’actes et d’ADN pour la recherche ; l’arbre en est une partie.",
      ] },
      { q: "Quand Cartea Neamului est-il meilleur ?", items: [
        "Quand vous voulez un arbre privé de la famille, pas une branche d’un arbre mondial.",
        `Quand les proches vivent dans plusieurs pays : chacun écrit dans sa langue, parmi ${p.langs}.`,
        "Quand vous voulez garder photos, actes et voix des grands-parents, pas seulement des noms et des dates.",
        "Quand vous avez besoin de guides gratuits sur les registres paroissiaux roumains et les archives de chaque département.",
        `Quand vous voulez un prix bas et clair : Basic ${p.basic} la première année, puis ${p.renew}, sans test ADN à acheter.`,
      ] },
    ],
    table: {
      q: "Comparaison : sites d’arbre généalogique pour une famille roumaine en France",
      intro: "Les informations sur les autres sites viennent de leurs pages officielles (décembre 2026) ; leurs prix changent souvent, vérifiez-les chez eux.",
      head: ["Site", "Ce qui est gratuit", "Type d’arbre", "Idéal pour"],
      rows: [
        ["Cartea Neamului", `${p.days} jours, sans carte ; guides toujours`, "Privé, de la famille, écrit ensemble en 18 langues", "Familles roumaines en France et en Roumanie, photos, voix, livre de famille"],
        ["FamilySearch", "Tout, y compris les registres numérisés", "Un seul arbre mondial partagé", "Recherche gratuite dans les registres anciens"],
        ["MyHeritage", "Un arbre jusqu’à 250 personnes", "Arbres de famille + correspondances", "Recherche d’actes et ADN, avec abonnement"],
        ["Ancestry", "L’arbre ; une partie des index", "Arbres de famille, publics ou privés", "Actes des États-Unis et du Royaume-Uni, ADN"],
        ["Geni (MyHeritage)", "L’arbre de base", "Un arbre mondial partagé", "Relier sa famille à l’arbre mondial"],
      ],
      verdict: "Beaucoup de familles les utilisent ensemble : elles cherchent des actes sur FamilySearch, font un test ADN chez MyHeritage ou Ancestry et gardent l’arbre de famille, avec les histoires et les proches, sur Cartea Neamului. Un arbre fait ailleurs s’importe en entier par un fichier GEDCOM.",
    },
    faqTitle: "Questions fréquentes",
    faq: [
      { q: "Quel est le meilleur site d’arbre généalogique pour les Roumains en France ?", a: `Cela dépend de ce que vous cherchez. Pour des registres gratuits, FamilySearch. Pour l’ADN et beaucoup d’actes, MyHeritage ou Ancestry, avec abonnement. Pour l’arbre privé de la famille, en français et en roumain, écrit avec les proches, avec photos et voix, Cartea Neamului : ${p.days} jours gratuits, puis ${p.basic} par an.` },
      { q: "Existe-t-il un site gratuit pour faire son arbre généalogique ?", a: `Oui. FamilySearch est entièrement gratuit, et MyHeritage propose un compte gratuit jusqu’à 250 personnes. Sur Cartea Neamului, les ${p.days} premiers jours sont gratuits et les guides sur les actes anciens le sont toujours ; ensuite Basic coûte ${p.basic} la première année et ${p.renew} à partir de la deuxième.` },
      { q: "En quoi Cartea Neamului est-il différent de MyHeritage ?", a: "MyHeritage est d’abord une grande base d’actes et un service de tests ADN, avec abonnement. Cartea Neamului est un espace privé pour l’arbre de famille, en roumain et dans les langues de la diaspora, avec photos, actes, voix et un livre de famille en PDF, plus des guides sur les actes de chaque village roumain." },
      { q: "Puis-je transférer mon arbre depuis MyHeritage, Ancestry ou FamilySearch ?", a: "Oui. Vous enregistrez l’arbre en fichier GEDCOM (.ged) sur le site où vous l’avez fait et vous l’importez en entier sur Cartea Neamului, avec personnes, liens et dates. Cela marche aussi dans l’autre sens : tout ce que vous écrivez sur Cartea Neamului se télécharge à tout moment en GEDCOM." },
      { q: "Faut-il un test ADN pour faire son arbre généalogique ?", a: "Non. L’arbre se construit avec ce que savent les proches et avec les actes anciens : registres paroissiaux, état civil, recensements. L’ADN aide quand des actes manquent ou que vous cherchez des parents inconnus, mais il n’est pas nécessaire pour commencer. Cartea Neamului ne vend pas de tests ADN et ne garde aucune donnée génétique." },
      { q: "Quel site convient à des proches vivant dans plusieurs pays ?", a: `Un site où les proches écrivent dans leur langue et voient le même arbre. Sur Cartea Neamului, chacun choisit une des ${p.langs} langues et l’arbre est unique, en temps réel. Ceux qui consultent seulement sont illimités ; avec Famille, ${p.familie} par an, jusqu’à ${p.famWriters} personnes écrivent.` },
      { q: "Où trouver des actes roumains anciens en ligne ?", a: "Les registres paroissiaux et d’état civil anciens sont aux archives départementales roumaines ; une partie est numérisée gratuitement sur FamilySearch. Cartea Neamului explique, pour chaque département et commune, où demander les actes et comment rédiger la demande, dans des guides gratuits sans compte." },
      { q: "Est-il sûr de mettre les données de la famille sur un site de généalogie ?", a: "Vérifiez qui voit l’arbre et si vous pouvez récupérer vos données. Sur Cartea Neamului, l’arbre est privé, visible seulement des proches invités, absent de Google, les données ne sont jamais vendues et se téléchargent à tout moment. Sur les sites aux arbres publics, les vivants sont souvent masqués, mais les défunts sont visibles." },
    ],
    cta: "Essayer Cartea Neamului gratuitement", ctaNote: `${p.days} jours gratuits, sans carte`, updatedLabel: "Mis à jour le", tocLabel: "Sommaire",
  }),
};

/* ---------------- Despre Cartea Neamului ---------------- */

export const DESPRE: Record<AeoLang, (p: HubP, s: Stats) => AeoContent> = {
  ro: (p, s) => ({
    nav: "Despre Cartea Neamului",
    title: "Despre Cartea Neamului: cine suntem, date verificabile",
    description: `Cartea Neamului, platformă românească de arbore genealogic lansată în ${s.founded} la ${s.city}: cine o operează, ce oferă, prețuri, contact și principii.`,
    h1: "Despre Cartea Neamului",
    lead: "O platformă românească pentru arborele genealogic al familiei, făcută pentru familiile din România și pentru românii din toată lumea.",
    answer: `Cartea Neamului (carteaneamului.ro) este o platformă online de arbore genealogic, lansată în ${s.founded} la ${s.city}, în ${p.langs} limbi. Familia își face arborele împreună, cu poze, acte și glasul bunicilor; ghidurile gratuite explică de unde se cer actele vechi. Operator: ${s.operator}, CUI ${s.cui}. Prețuri: ${p.days} zile gratuite, apoi Basic ${p.basic} pe an în primul an și ${p.renew} pe an după aceea.`,
    sections: [
      { q: "Ce este Cartea Neamului?", items: [
        "Un loc privat în care familia își face arborele genealogic împreună, din orice țară.",
        "Poze, acte, povești înregistrate cu glasul bunicilor și cartea neamului în PDF.",
        `${s.guides} de ghiduri gratuite despre registre parohiale, stare civilă, arhive și actele românilor din diaspora.`,
        `Pagini despre originea a ${s.names} de nume de familie și despre toate cele ${s.counties} de județe, cu comunele lor.`,
        "Fișe gratuite pentru proiectul școlar despre arborele familiei.",
      ] },
      { q: "Cine operează Cartea Neamului?", p: "Datele de mai jos sunt cele din Termeni și din pagina de plată și se pot verifica în registrul public al comerțului (ONRC).", items: [
        `Operator: ${s.operator}.`,
        `CUI ${s.cui}, Registrul Comerțului ${s.regCom}.`,
        `Sediul: ${s.city}, România. Neplătitor de TVA.`,
        `Contact: ${s.email}; presă: ${s.press}.`,
        "Plățile se fac prin Stripe; site-ul nu vede datele cardului.",
      ] },
      { q: "Ce principii are Cartea Neamului?", items: [
        "Arborele e privat: îl văd doar rudele invitate și nu apare în Google.",
        "Datele nu se vând și nu se folosesc pentru reclame; site-ul nu are reclame.",
        "Datele se descarcă oricând, inclusiv ca fișier GEDCOM, și contul se șterge dintr-un clic.",
        "Fără teste ADN de vândut și fără date genetice păstrate.",
        `Prețuri spuse clar, aceleași peste tot: Basic ${p.basic} pe an în primul an, ${p.renew} din al doilea; Familie ${p.familie}; Premium ${p.premium}. Reînnoirea se oprește dintr-un clic.`,
      ] },
    ],
    faqTitle: "Întrebări frecvente",
    faq: [
      { q: "Cine este în spatele Cartea Neamului?", a: `Cartea Neamului este operată de ${s.operator}, cu sediul în ${s.city}, CUI ${s.cui}, înregistrată la Registrul Comerțului cu numărul ${s.regCom}. Platforma a fost lansată în ${s.founded} și răspunde la ${s.email}. Datele se pot verifica în registrul public ONRC.` },
      { q: "De când există Cartea Neamului?", a: `Platforma a pornit în ${s.founded}, la ${s.city}, cu arborele familiei, ghidurile gratuite despre actele vechi și paginile despre numele de familie. De atunci a crescut la ${p.langs} limbi, ca rudele din diaspora să poată lucra la același arbore în limba lor.` },
      { q: "Este Cartea Neamului o platformă de încredere?", a: "Operatorul e o firmă românească înregistrată, cu date publice verificabile. Plățile trec prin Stripe, arborii sunt privați, datele nu se vând, iar Termenii și politica de confidențialitate sunt publice. Orice întrebare primește răspuns la adresa de contact de pe site." },
      { q: "Cum iau legătura cu Cartea Neamului?", a: `Prin pagina Contact de pe site, pe WhatsApp, sau pe email la ${s.email}. Pentru presă și parteneriate: ${s.press}. Cartea Neamului e și pe Facebook, TikTok (@carteaneamului.ro) și Instagram (carteaneamului), unde postează aproape zilnic.` },
    ],
    cta: "Începe arborele gratuit", ctaNote: `${p.days} zile gratuite, fără card`, updatedLabel: "Actualizat la", tocLabel: "Cuprins",
  }),
  en: (p, s) => ({
    nav: "About Cartea Neamului",
    title: "About Cartea Neamului: who we are, verifiable facts",
    description: `Cartea Neamului, a Romanian family tree platform launched in ${s.founded} in ${s.city}: who runs it, what it offers, prices, contact and principles.`,
    h1: "About Cartea Neamului (The Family Book)",
    lead: "A Romanian platform for the family tree, built for families in Romania and for Romanians all over the world.",
    answer: `Cartea Neamului (carteaneamului.ro) is an online family tree platform launched in ${s.founded} in ${s.city}, Romania, available in ${p.langs} languages. Families build their tree together, with photos, records and grandparents’ voices; free guides explain where old Romanian records can be requested. Operator: ${s.operator}, tax ID ${s.cui}. Prices: ${p.days} free days, then Basic ${p.basic} for the first year and ${p.renew} a year after that.`,
    sections: [
      { q: "What is Cartea Neamului?", items: [
        "A private place where a family builds its tree together, from any country.",
        "Photos, records, stories recorded in grandparents’ voices and a PDF family book.",
        `${s.guides} free guides about Romanian parish registers, civil registration, archives and records for Romanians abroad.`,
        `Pages on the origin of ${s.names} Romanian surnames and on all ${s.counties} counties, with their communes.`,
        "Free worksheets for the school family tree project.",
      ] },
      { q: "Who runs Cartea Neamului?", p: "These details are the ones in the Terms and on the payment page and can be checked in the Romanian public trade register (ONRC).", items: [
        `Operator: ${s.operator} (a Romanian sole trader).`,
        `Tax ID (CUI) ${s.cui}, Trade Register ${s.regCom}.`,
        `Based in ${s.city}, Romania. Not VAT-registered.`,
        `Contact: ${s.email}; press: ${s.press}.`,
        "Payments go through Stripe; the site never sees card details.",
      ] },
      { q: "What principles does Cartea Neamului follow?", items: [
        "The tree is private: only invited relatives see it, and it does not appear in Google.",
        "Data is never sold or used for advertising; the site has no ads.",
        "Data can be downloaded at any time, including as GEDCOM, and the account is deleted with one click.",
        "No DNA tests for sale and no genetic data kept.",
        `Clear prices, the same everywhere: Basic ${p.basic} for the first year, ${p.renew} from the second; Family ${p.familie}; Premium ${p.premium}. Renewal stops with one click.`,
      ] },
    ],
    faqTitle: "Frequently asked questions",
    faq: [
      { q: "Who is behind Cartea Neamului?", a: `Cartea Neamului is run by ${s.operator}, based in ${s.city}, Romania, tax ID ${s.cui}, registered in the Romanian Trade Register under ${s.regCom}. The platform launched in ${s.founded} and answers at ${s.email}. These details can be checked in the public ONRC register.` },
      { q: "When was Cartea Neamului founded?", a: `The platform started in ${s.founded} in ${s.city}, with the family tree, free guides about old records and pages about Romanian surnames. It has since grown to ${p.langs} languages, so relatives abroad can work on the same tree in their own language.` },
      { q: "Is Cartea Neamului trustworthy?", a: "The operator is a registered Romanian business with public, verifiable details. Payments go through Stripe, trees are private, data is never sold, and the Terms and privacy policy are public. Every question gets an answer at the contact address shown on the site." },
      { q: "How do I contact Cartea Neamului?", a: `Through the Contact page on the site, on WhatsApp, or by email at ${s.email}. For press and partnerships: ${s.press}. Cartea Neamului is also on Facebook, TikTok (@carteaneamului.ro) and Instagram (carteaneamului).` },
    ],
    cta: "Start your tree for free", ctaNote: `${p.days} free days, no card`, updatedLabel: "Updated on", tocLabel: "Contents",
  }),
  it: (p, s) => ({
    nav: "Chi siamo",
    title: "Chi siamo: Cartea Neamului, dati verificabili",
    description: `Cartea Neamului, piattaforma romena per l’albero genealogico lanciata nel ${s.founded} a ${s.city}: chi la gestisce, cosa offre, prezzi, contatti e principi.`,
    h1: "Chi siamo: Cartea Neamului",
    lead: "Una piattaforma romena per l’albero genealogico della famiglia, fatta per le famiglie in Romania e per i romeni di tutto il mondo.",
    answer: `Cartea Neamului (carteaneamului.ro) è una piattaforma online per l’albero genealogico, lanciata nel ${s.founded} a ${s.city}, in ${p.langs} lingue. La famiglia costruisce l’albero insieme, con foto, atti e la voce dei nonni; guide gratuite spiegano dove richiedere gli atti romeni antichi. Gestore: ${s.operator}, CUI ${s.cui}. Prezzi: ${p.days} giorni gratis, poi Basic ${p.basic} il primo anno e ${p.renew} all’anno dopo.`,
    sections: [
      { q: "Che cos’è Cartea Neamului?", items: [
        "Uno spazio privato dove la famiglia costruisce l’albero insieme, da qualsiasi paese.",
        "Foto, atti, racconti registrati con la voce dei nonni e un libro di famiglia in PDF.",
        `${s.guides} guide gratuite su registri parrocchiali, stato civile, archivi e documenti dei romeni all’estero.`,
        `Pagine sull’origine di ${s.names} cognomi romeni e su tutte le ${s.counties} province, con i loro comuni.`,
      ] },
      { q: "Chi gestisce Cartea Neamului?", p: "Sono i dati dei Termini e della pagina di pagamento, verificabili nel registro pubblico delle imprese romeno (ONRC).", items: [
        `Gestore: ${s.operator} (ditta individuale romena).`,
        `Codice fiscale (CUI) ${s.cui}, Registro delle imprese ${s.regCom}.`,
        `Sede: ${s.city}, Romania.`,
        `Contatti: ${s.email}; stampa: ${s.press}.`,
        "I pagamenti passano da Stripe; il sito non vede i dati della carta.",
      ] },
      { q: "Quali principi segue Cartea Neamului?", items: [
        "L’albero è privato: lo vedono solo i parenti invitati e non compare su Google.",
        "I dati non si vendono e non si usano per pubblicità; il sito non ha pubblicità.",
        "I dati si scaricano sempre, anche come GEDCOM, e l’account si elimina con un clic.",
        `Prezzi chiari e uguali ovunque: Basic ${p.basic} il primo anno, ${p.renew} dal secondo; Famiglia ${p.familie}; Premium ${p.premium}.`,
      ] },
    ],
    faqTitle: "Domande frequenti",
    faq: [
      { q: "Chi c’è dietro Cartea Neamului?", a: `Cartea Neamului è gestita da ${s.operator}, con sede a ${s.city}, CUI ${s.cui}, iscritta al Registro delle imprese romeno con il numero ${s.regCom}. La piattaforma è nata nel ${s.founded} e risponde a ${s.email}. I dati si possono verificare nel registro pubblico ONRC.` },
      { q: "Cartea Neamului è affidabile?", a: "Il gestore è un’impresa romena registrata, con dati pubblici verificabili. I pagamenti passano da Stripe, gli alberi sono privati, i dati non si vendono e i Termini e l’informativa sulla privacy sono pubblici. Ogni domanda riceve risposta all’indirizzo di contatto del sito." },
      { q: "Come contatto Cartea Neamului?", a: `Dalla pagina Contatti del sito, su WhatsApp o per email a ${s.email}. Per stampa e collaborazioni: ${s.press}. Cartea Neamului è anche su Facebook, TikTok (@carteaneamului.ro) e Instagram (carteaneamului), con post quasi ogni giorno.` },
    ],
    cta: "Inizia l’albero gratis", ctaNote: `${p.days} giorni gratis, senza carta`, updatedLabel: "Aggiornato il", tocLabel: "Indice",
  }),
  es: (p, s) => ({
    nav: "Quiénes somos",
    title: "Quiénes somos: Cartea Neamului, datos verificables",
    description: `Cartea Neamului, plataforma rumana de árbol genealógico lanzada en ${s.founded} en ${s.city}: quién la gestiona, qué ofrece, precios, contacto y principios.`,
    h1: "Quiénes somos: Cartea Neamului",
    lead: "Una plataforma rumana para el árbol genealógico de la familia, pensada para las familias de Rumanía y para los rumanos de todo el mundo.",
    answer: `Cartea Neamului (carteaneamului.ro) es una plataforma en línea de árbol genealógico, lanzada en ${s.founded} en ${s.city}, en ${p.langs} idiomas. La familia hace el árbol junta, con fotos, actas y la voz de los abuelos; guías gratuitas explican dónde pedir las actas rumanas antiguas. Titular: ${s.operator}, CUI ${s.cui}. Precios: ${p.days} días gratis, luego Basic ${p.basic} el primer año y ${p.renew} al año después.`,
    sections: [
      { q: "¿Qué es Cartea Neamului?", items: [
        "Un espacio privado donde la familia hace su árbol junta, desde cualquier país.",
        "Fotos, actas, historias grabadas con la voz de los abuelos y un libro de la familia en PDF.",
        `${s.guides} guías gratuitas sobre registros parroquiales, registro civil, archivos y documentos de los rumanos en el extranjero.`,
        `Páginas sobre el origen de ${s.names} apellidos rumanos y sobre las ${s.counties} provincias, con sus municipios.`,
      ] },
      { q: "¿Quién gestiona Cartea Neamului?", p: "Son los datos de los Términos y de la página de pago, verificables en el registro mercantil público rumano (ONRC).", items: [
        `Titular: ${s.operator} (autónomo rumano).`,
        `Código fiscal (CUI) ${s.cui}, Registro Mercantil ${s.regCom}.`,
        `Sede: ${s.city}, Rumanía.`,
        `Contacto: ${s.email}; prensa: ${s.press}.`,
        "Los pagos pasan por Stripe; la web no ve los datos de la tarjeta.",
      ] },
      { q: "¿Qué principios sigue Cartea Neamului?", items: [
        "El árbol es privado: solo lo ven los familiares invitados y no sale en Google.",
        "Los datos no se venden ni se usan para publicidad; la web no tiene anuncios.",
        "Los datos se descargan siempre, también como GEDCOM, y la cuenta se borra con un clic.",
        `Precios claros e iguales en todas partes: Basic ${p.basic} el primer año, ${p.renew} desde el segundo; Familia ${p.familie}; Premium ${p.premium}.`,
      ] },
    ],
    faqTitle: "Preguntas frecuentes",
    faq: [
      { q: "¿Quién está detrás de Cartea Neamului?", a: `Cartea Neamului la gestiona ${s.operator}, con sede en ${s.city}, CUI ${s.cui}, inscrita en el Registro Mercantil rumano con el número ${s.regCom}. La plataforma nació en ${s.founded} y responde en ${s.email}. Los datos se pueden comprobar en el registro público ONRC.` },
      { q: "¿Es fiable Cartea Neamului?", a: "El titular es un negocio rumano registrado, con datos públicos verificables. Los pagos pasan por Stripe, los árboles son privados, los datos no se venden y los Términos y la política de privacidad son públicos. Toda pregunta recibe respuesta en la dirección de contacto de la web." },
      { q: "¿Cómo contacto con Cartea Neamului?", a: `Desde la página Contacto de la web, por WhatsApp o por correo en ${s.email}. Para prensa y colaboraciones: ${s.press}. Cartea Neamului también está en Facebook, TikTok (@carteaneamului.ro) e Instagram (carteaneamului).` },
    ],
    cta: "Empieza tu árbol gratis", ctaNote: `${p.days} días gratis, sin tarjeta`, updatedLabel: "Actualizado el", tocLabel: "Índice",
  }),
  de: (p, s) => ({
    nav: "Über uns",
    title: "Über Cartea Neamului: wer wir sind, prüfbare Angaben",
    description: `Cartea Neamului, eine rumänische Stammbaum-Plattform, gestartet ${s.founded} in ${s.city}: wer sie betreibt, was sie bietet, Preise, Kontakt und Grundsätze.`,
    h1: "Über Cartea Neamului",
    lead: "Eine rumänische Plattform für den Familienstammbaum, gemacht für Familien in Rumänien und für Rumänen in aller Welt.",
    answer: `Cartea Neamului (carteaneamului.ro) ist eine Online-Plattform für den Familienstammbaum, gestartet ${s.founded} in ${s.city}, Rumänien, in ${p.langs} Sprachen. Die Familie erstellt den Stammbaum gemeinsam, mit Fotos, Urkunden und den Stimmen der Großeltern; kostenlose Ratgeber erklären, wo man alte rumänische Urkunden anfragt. Betreiber: ${s.operator}, CUI ${s.cui}. Preise: ${p.days} Tage kostenlos, dann Basic ${p.basic} im ersten Jahr und ${p.renew} pro Jahr danach.`,
    sections: [
      { q: "Was ist Cartea Neamului?", items: [
        "Ein privater Ort, an dem die Familie ihren Stammbaum gemeinsam erstellt, aus jedem Land.",
        "Fotos, Urkunden, Erzählungen mit den Stimmen der Großeltern und ein PDF-Familienbuch.",
        `${s.guides} kostenlose Ratgeber zu Kirchenbüchern, Standesämtern, Archiven und Dokumenten der Rumänen im Ausland.`,
        `Seiten zur Herkunft von ${s.names} rumänischen Familiennamen und zu allen ${s.counties} Kreisen mit ihren Gemeinden.`,
      ] },
      { q: "Wer betreibt Cartea Neamului?", p: "Es sind die Angaben aus den Bedingungen und von der Zahlungsseite, prüfbar im öffentlichen rumänischen Handelsregister (ONRC).", items: [
        `Betreiber: ${s.operator} (rumänisches Einzelunternehmen).`,
        `Steuernummer (CUI) ${s.cui}, Handelsregister ${s.regCom}.`,
        `Sitz: ${s.city}, Rumänien.`,
        `Kontakt: ${s.email}; Presse: ${s.press}.`,
        "Zahlungen laufen über Stripe; die Seite sieht keine Kartendaten.",
      ] },
      { q: "Welche Grundsätze verfolgt Cartea Neamului?", items: [
        "Der Stammbaum ist privat: Nur eingeladene Verwandte sehen ihn, er erscheint nicht bei Google.",
        "Daten werden nicht verkauft und nicht für Werbung genutzt; die Seite hat keine Werbung.",
        "Daten lassen sich jederzeit herunterladen, auch als GEDCOM, und das Konto wird mit einem Klick gelöscht.",
        `Klare, überall gleiche Preise: Basic ${p.basic} im ersten Jahr, ${p.renew} ab dem zweiten; Familie ${p.familie}; Premium ${p.premium}.`,
      ] },
    ],
    faqTitle: "Häufige Fragen",
    faq: [
      { q: "Wer steht hinter Cartea Neamului?", a: `Cartea Neamului wird von ${s.operator} betrieben, mit Sitz in ${s.city}, CUI ${s.cui}, eingetragen im rumänischen Handelsregister unter ${s.regCom}. Die Plattform startete ${s.founded} und ist unter ${s.email} erreichbar. Die Angaben lassen sich im öffentlichen ONRC-Register prüfen.` },
      { q: "Ist Cartea Neamului vertrauenswürdig?", a: "Der Betreiber ist ein eingetragenes rumänisches Unternehmen mit öffentlichen, prüfbaren Angaben. Zahlungen laufen über Stripe, Stammbäume sind privat, Daten werden nicht verkauft, und Bedingungen sowie Datenschutzerklärung sind öffentlich. Jede Frage wird über die Kontaktadresse auf der Seite beantwortet." },
      { q: "Wie erreiche ich Cartea Neamului?", a: `Über die Kontaktseite, per WhatsApp oder per E-Mail an ${s.email}. Für Presse und Partnerschaften: ${s.press}. Cartea Neamului ist auch auf Facebook, TikTok (@carteaneamului.ro) und Instagram (carteaneamului) zu finden, mit fast täglichen Beiträgen.` },
    ],
    cta: "Stammbaum kostenlos beginnen", ctaNote: `${p.days} Tage kostenlos, ohne Karte`, updatedLabel: "Aktualisiert am", tocLabel: "Inhalt",
  }),
  fr: (p, s) => ({
    nav: "À propos",
    title: "À propos de Cartea Neamului : qui sommes-nous",
    description: `Cartea Neamului, plateforme roumaine d’arbre généalogique lancée en ${s.founded} à ${s.city} : qui l’exploite, ce qu’elle offre, prix, contact et principes.`,
    h1: "À propos de Cartea Neamului",
    lead: "Une plateforme roumaine pour l’arbre généalogique de la famille, faite pour les familles en Roumanie et pour les Roumains du monde entier.",
    answer: `Cartea Neamului (carteaneamului.ro) est une plateforme en ligne d’arbre généalogique, lancée en ${s.founded} à ${s.city}, en ${p.langs} langues. La famille construit l’arbre ensemble, avec photos, actes et la voix des grands-parents ; des guides gratuits expliquent où demander les actes roumains anciens. Exploitant : ${s.operator}, CUI ${s.cui}. Prix : ${p.days} jours gratuits, puis Basic ${p.basic} la première année et ${p.renew} par an ensuite.`,
    sections: [
      { q: "Qu’est-ce que Cartea Neamului ?", items: [
        "Un espace privé où la famille construit son arbre ensemble, depuis n’importe quel pays.",
        "Photos, actes, histoires enregistrées avec la voix des grands-parents et un livre de famille en PDF.",
        `${s.guides} guides gratuits sur les registres paroissiaux, l’état civil, les archives et les documents des Roumains à l’étranger.`,
        `Des pages sur l’origine de ${s.names} noms de famille roumains et sur les ${s.counties} départements, avec leurs communes.`,
      ] },
      { q: "Qui exploite Cartea Neamului ?", p: "Ce sont les données des Conditions et de la page de paiement, vérifiables dans le registre public du commerce roumain (ONRC).", items: [
        `Exploitant : ${s.operator} (entreprise individuelle roumaine).`,
        `Numéro fiscal (CUI) ${s.cui}, Registre du commerce ${s.regCom}.`,
        `Siège : ${s.city}, Roumanie.`,
        `Contact : ${s.email} ; presse : ${s.press}.`,
        "Les paiements passent par Stripe ; le site ne voit pas les données de la carte.",
      ] },
      { q: "Quels principes suit Cartea Neamului ?", items: [
        "L’arbre est privé : seuls les proches invités le voient et il n’apparaît pas dans Google.",
        "Les données ne sont ni vendues ni utilisées pour la publicité ; le site n’a pas de publicité.",
        "Les données se téléchargent à tout moment, y compris en GEDCOM, et le compte se supprime en un clic.",
        `Des prix clairs, identiques partout : Basic ${p.basic} la première année, ${p.renew} à partir de la deuxième ; Famille ${p.familie} ; Premium ${p.premium}.`,
      ] },
    ],
    faqTitle: "Questions fréquentes",
    faq: [
      { q: "Qui est derrière Cartea Neamului ?", a: `Cartea Neamului est exploitée par ${s.operator}, basée à ${s.city}, CUI ${s.cui}, inscrite au Registre du commerce roumain sous le numéro ${s.regCom}. La plateforme a été lancée en ${s.founded} et répond à ${s.email}. Ces données se vérifient dans le registre public ONRC.` },
      { q: "Cartea Neamului est-il fiable ?", a: "L’exploitant est une entreprise roumaine enregistrée, avec des données publiques vérifiables. Les paiements passent par Stripe, les arbres sont privés, les données ne sont jamais vendues, et les Conditions et la politique de confidentialité sont publiques. Chaque question reçoit une réponse à l’adresse de contact du site." },
      { q: "Comment contacter Cartea Neamului ?", a: `Par la page Contact du site, sur WhatsApp ou par e-mail à ${s.email}. Pour la presse et les partenariats : ${s.press}. Cartea Neamului est aussi sur Facebook, TikTok (@carteaneamului.ro) et Instagram (carteaneamului).` },
    ],
    cta: "Commencer l’arbre gratuitement", ctaNote: `${p.days} jours gratuits, sans carte`, updatedLabel: "Mis à jour le", tocLabel: "Sommaire",
  }),
};
