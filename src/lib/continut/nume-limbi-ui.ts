import type { NameLang, NameUi } from "./nume-limbi";

/**
 * Textele comune ale paginilor de nume în alte limbi (src/lib/continut/nume-limbi.ts). Traduse după textele românești din
 * src/lib/continut/nume.ts (KIND_TEXT) și din regulile paginii; fără ADN, fără carte tipărită, fără reduceri.
 * Terminațiile (Daniel, 04.12.2026): -escu „fiul / urmașul lui”, -eanu locul de origine (Munteanu = „de la munte”),
 * -aș și -uț forme mici, afectuoase.
 */
const listEn = (xs: string[]) => (xs.length <= 1 ? xs.join("") : `${xs.slice(0, -1).join(", ")} and ${xs[xs.length - 1]}`);

const en: NameUi = {
  home: "Home",
  hubCrumb: "Romanian surnames",
  hubTitle: "Romanian surnames: meanings and origins",
  hubDescription: "What common Romanian surnames mean and where they come from: Popescu, Pop, Ionescu, Munteanu and more, with spellings and endings explained.",
  hubH1: "Romanian surnames: meanings and origins",
  hubIntro: [
    "Grew up abroad with a Romanian surname? Here is what the most common Romanian family names mean, where in Romania they come from and how they are spelled in old records.",
    "Most Romanian surnames grew out of an ancestor’s first name, a job, a nickname or the place the family came from. The ending of the name often tells you which.",
  ],
  hubAll: "All Romanian surnames, explained in Romanian",
  title: (n) => `${n}: meaning and origin of the Romanian surname`,
  descriptions: (n, region, variant) => {
    const v = variant ? ` (also spelled ${variant})` : "";
    const r = region ? `, why it is common in ${region}` : "";
    return [
      `What the Romanian surname ${n}${v} means, where it comes from${r} and how to trace your ${n} family. Start your family tree free.`,
      `What the Romanian surname ${n}${v} means, where it comes from${r} and how to trace your ${n} family in Romanian records.`,
      `What the Romanian surname ${n} means, where it comes from${r}, how it is spelled abroad and how to trace your ${n} family in Romania.`,
      `What the Romanian surname ${n} means, where it comes from, how it is spelled abroad and how to start tracing your ${n} family in Romania.`,
    ];
  },
  h1: (n) => `${n}: meaning and origin of the Romanian surname`,
  cardAlt: (n) => `The Romanian surname ${n}`,
  kindLabel: {
    functie: "Surname from an office or a role",
    patronimic: "Surname from a father’s name (patronymic)",
    prenume: "Surname from a first name",
    loc: "Surname from a place of origin",
    etnic: "Surname from the name of a people",
    meserie: "Surname from a trade",
    porecla: "Surname from a nickname",
  },
  kindText: {
    functie: "Names of this kind show an ancestor’s job or role, in the village, in the church or at a prince’s court. It does not mean that everyone who carries the name descends from the same man: the same name appeared independently in many places.",
    patronimic: "Names of this kind were formed from the first name of an ancestor, often the father or the grandfather. They became fixed as surnames mainly in the 19th century, when records began to require a permanent family name.",
    prenume: "Many Romanian surnames were originally first names: people were called “Ion, Radu’s son”, and over time the father’s first name stayed as the name of the whole family. That is why the same name appears in many villages without the families being related.",
    loc: "A name from a place of origin was usually given to someone who came from elsewhere: the new village named him after the land he had come from. So the name often shows where the family left from, not where it lives today.",
    etnic: "Names of this kind do not prove a family’s ethnic origin on their own: they could be given as a nickname, after a journey, a job or a link with that people.",
    meserie: "Names from a trade are among the oldest family nicknames: the village told a man apart by the work he did. The same trade gave names in many places, so families with this name are not necessarily related.",
    porecla: "Nicknames were the village’s way of telling apart people with the same name. Many were passed on to the children and became surnames written in official records.",
  },
  regionName: {
    transilvania: "Transylvania", banat: "Banat", crisana: "Crișana", maramures: "Maramureș", moldova: "Moldavia",
    bucovina: "Bukovina", muntenia: "Muntenia (Wallachia)", oltenia: "Oltenia", dobrogea: "Dobruja",
  },
  list: listEn,
  factRegions: "Regions", factVariants: "Also spelled", wholeCountry: "all over Romania",
  readRo: "Read in Romanian", readRoLink: (n) => `Numele de familie ${n}`,
  ctaTop: "Start your family tree free", ctaTopNote: "7 days free, no card needed",
  ctaTitle: (n) => `Start the ${n} family tree`,
  ctaText: "The first 7 days are free, no card needed. Add your parents and grandparents, and your relatives in Romania or abroad can add what they know.",
  origin: "Origin and meaning",
  story: (n) => `The story of the name ${n}`,
  where: "Where in Romania the name is most common",
  whereText: (n, regions) => (regions.length
    ? `The name ${n} is most common in ${listEn(regions)}, although it is also found in other parts of Romania. Families with this name do not necessarily descend from the same ancestor.`
    : `The name ${n} is found in many regions of Romania. Families with this name do not necessarily descend from the same ancestor.`),
  variants: "Spelling variants",
  variantsText: (n, v) => `In records and databases, the name ${n} can also appear as: ${listEn(v)}.`,
  diacritics: "Abroad, Romanian names are often written without the special letters (ă, â, î, ș, ț): Rădulescu becomes Radulescu, Ștefan becomes Stefan. Search for both forms.",
  endingsTitle: "What does your surname ending mean?",
  endingsIntro: "The end of a Romanian surname often tells you how it was formed.",
  endingThis: (n, e) => `${n} ends in ${e}.`,
  endings: [
    { ending: "-escu", text: "means “son of” or “descendant of”: Popescu is the priest’s descendant, Ionescu the descendants of Ion. It is most typical of Muntenia (Wallachia) and Oltenia.", examples: ["popescu", "ionescu", "georgescu"] },
    { ending: "-eanu / -ean", text: "shows the place the family came from: Munteanu means “from the mountains” (or from Wallachia), Moldovan “from Moldavia”, Ardelean “from Transylvania”.", examples: ["munteanu", "moldovan", "ardelean"] },
    { ending: "-aș and -uț", text: "are small, affectionate forms, a bit like “little”: Dumitraș comes from Dumitru, Albuț from Albu.", examples: ["dumitru", "albu"] },
  ],
  abroadTitle: (n) => `Tracing your ${n} family from abroad`,
  abroad: [
    "Start with what your family knows: the village or town, your grandparents’ full names and roughly when they were born. Ask your parents and grandparents now, while you can.",
    "Romanian civil registers are kept by the town hall of each commune; the oldest ones have been handed over to the county branches of the National Archives.",
    "Build the tree together: relatives in Romania often know names and nicknames that are not written anywhere.",
  ],
  related: "Related surnames", allNames: "All Romanian surnames", crumbsLabel: "Where you are",
};


const listIt = (xs: string[]) => (xs.length <= 1 ? xs.join("") : `${xs.slice(0, -1).join(", ")} e ${xs[xs.length - 1]}`);

const it: NameUi = {
  home: "Home",
  hubCrumb: "Cognomi romeni",
  hubTitle: "Cognomi romeni: significato e origine",
  hubDescription: "Cosa significano i cognomi romeni più diffusi e da dove vengono: Popescu, Pop, Ionescu, Radu e altri, con le varianti e le desinenze spiegate.",
  hubH1: "Cognomi romeni: significato e origine",
  hubIntro: [
    "Sei cresciuto in Italia con un cognome romeno? Qui trovi cosa significano i cognomi romeni più diffusi, da quale parte della Romania vengono e come sono scritti nei vecchi documenti.",
    "La maggior parte dei cognomi romeni è nata dal nome di un antenato, da un mestiere, da un soprannome o dal luogo da cui veniva la famiglia. Spesso è la desinenza a dirti quale.",
  ],
  hubAll: "Tutti i cognomi romeni, spiegati in romeno",
  title: (n) => `${n}: significato e origine del cognome romeno`,
  descriptions: (n, region, variant) => {
    const v = variant ? ` (scritto anche ${variant})` : "";
    const r = region ? `, perché è diffuso in ${region}` : "";
    return [
      `Cosa significa il cognome romeno ${n}${v}, da dove viene${r} e come ritrovare la tua famiglia ${n}. Inizia gratis l’albero genealogico.`,
      `Cosa significa il cognome romeno ${n}${v}, da dove viene${r} e come cercare la famiglia ${n} nei documenti romeni.`,
      `Cosa significa il cognome romeno ${n}, da dove viene${r}, come si scrive all’estero e come cercare la tua famiglia ${n} in Romania.`,
      `Cosa significa il cognome romeno ${n}, da dove viene, come si scrive all’estero e come iniziare a cercare la tua famiglia ${n} in Romania.`,
    ];
  },
  h1: (n) => `${n}: significato e origine del cognome romeno`,
  cardAlt: (n) => `Il cognome romeno ${n}`,
  kindLabel: {
    functie: "Cognome da una carica o un ruolo",
    patronimic: "Cognome dal nome del padre (patronimico)",
    prenume: "Cognome da un nome di battesimo",
    loc: "Cognome dal luogo d’origine",
    etnic: "Cognome dal nome di un popolo",
    meserie: "Cognome da un mestiere",
    porecla: "Cognome da un soprannome",
  },
  kindText: {
    functie: "I cognomi di questo tipo indicano il lavoro o il ruolo di un antenato, nel villaggio, nella chiesa o alla corte di un principe. Non significa che tutti quelli che lo portano discendano dalla stessa persona: lo stesso cognome è nato in modo indipendente in molti luoghi.",
    patronimic: "I cognomi di questo tipo sono nati dal nome di un antenato, spesso il padre o il nonno. Si sono fissati come cognomi soprattutto nell’Ottocento, quando i documenti cominciarono a richiedere un cognome stabile.",
    prenume: "Molti cognomi romeni erano in origine nomi di battesimo: le persone venivano chiamate «Ion di Radu», e col tempo il nome del padre è rimasto a tutta la famiglia. Per questo lo stesso cognome compare in molti villaggi senza che le famiglie siano imparentate.",
    loc: "Il cognome dal luogo d’origine veniva dato di solito a chi arrivava da fuori: il nuovo villaggio lo chiamava con il nome della terra da cui veniva. Così il cognome indica spesso da dove è partita la famiglia, non dove vive oggi.",
    etnic: "I cognomi di questo tipo non dimostrano da soli l’origine etnica di una famiglia: potevano essere dati come soprannome, dopo un viaggio, per un lavoro o per un legame con quel popolo.",
    meserie: "I cognomi dal mestiere sono tra i soprannomi di famiglia più antichi: il villaggio distingueva una persona dal lavoro che faceva. Lo stesso mestiere ha dato cognomi in molti luoghi, quindi le famiglie con questo cognome non sono per forza parenti.",
    porecla: "I soprannomi erano il modo del villaggio per distinguere persone con lo stesso nome. Molti sono passati ai figli e sono diventati cognomi scritti nei documenti ufficiali.",
  },
  regionName: {
    transilvania: "Transilvania", banat: "Banato", crisana: "Crișana", maramures: "Maramureș", moldova: "Moldavia",
    bucovina: "Bucovina", muntenia: "Muntenia (Valacchia)", oltenia: "Oltenia", dobrogea: "Dobrugia",
  },
  list: listIt,
  factRegions: "Regioni", factVariants: "Si scrive anche", wholeCountry: "in tutta la Romania",
  readRo: "Leggi in romeno", readRoLink: (n) => `Numele de familie ${n}`,
  ctaTop: "Inizia gratis il tuo albero genealogico", ctaTopNote: "7 giorni gratis, senza carta",
  ctaTitle: (n) => `Inizia l’albero della famiglia ${n}`,
  ctaText: "I primi 7 giorni sono gratis, senza carta. Aggiungi i genitori e i nonni, e i parenti in Romania o all’estero possono aggiungere quello che sanno.",
  origin: "Origine e significato",
  story: (n) => `La storia del cognome ${n}`,
  where: "Dove è più diffuso in Romania",
  whereText: (n, regions) => (regions.length
    ? `Il cognome ${n} è più frequente in ${listIt(regions)}, anche se si trova pure in altre parti della Romania. Le famiglie con questo cognome non discendono per forza dallo stesso antenato.`
    : `Il cognome ${n} si trova in molte regioni della Romania. Le famiglie con questo cognome non discendono per forza dallo stesso antenato.`),
  variants: "Varianti di scrittura",
  variantsText: (n, v) => `Nei documenti e nelle banche dati, il cognome ${n} può comparire anche come: ${listIt(v)}.`,
  diacritics: "All’estero i nomi romeni sono spesso scritti senza le lettere speciali (ă, â, î, ș, ț): Rădulescu diventa Radulescu, Ștefan diventa Stefan. Cerca entrambe le forme.",
  endingsTitle: "Cosa significa la desinenza del tuo cognome?",
  endingsIntro: "La fine di un cognome romeno spesso ti dice come è nato.",
  endingThis: (n, e) => `${n} finisce in ${e}.`,
  endings: [
    { ending: "-escu", text: "significa «figlio di» o «discendente di»: Popescu è il discendente del prete, Ionescu i discendenti di Ion. È tipico soprattutto della Muntenia (Valacchia) e dell’Oltenia.", examples: ["popescu", "ionescu", "georgescu"] },
    { ending: "-eanu / -ean", text: "indica il luogo da cui veniva la famiglia: Munteanu significa «di montagna» (o dalla Valacchia), Moldovan «dalla Moldavia», Ardelean «dalla Transilvania».", examples: ["munteanu", "moldovan", "ardelean"] },
    { ending: "-aș e -uț", text: "sono forme piccole e affettuose, un po’ come «-ino» in italiano: Dumitraș viene da Dumitru, Albuț da Albu.", examples: ["dumitru", "albu"] },
  ],
  abroadTitle: (n) => `Cercare la famiglia ${n} dall’estero`,
  abroad: [
    "Parti da quello che sa la tua famiglia: il villaggio o la città, i nomi completi dei nonni e più o meno quando sono nati. Chiedilo ai genitori e ai nonni adesso, finché puoi.",
    "I registri romeni di stato civile sono tenuti dal municipio di ogni comune; quelli più antichi sono passati alle sedi provinciali degli Archivi Nazionali.",
    "Costruite l’albero insieme: i parenti in Romania conoscono spesso nomi e soprannomi che non sono scritti da nessuna parte.",
  ],
  related: "Cognomi imparentati", allNames: "Tutti i cognomi romeni", crumbsLabel: "Dove sei",
};

const listEs = (xs: string[]) => (xs.length <= 1 ? xs.join("") : `${xs.slice(0, -1).join(", ")} y ${xs[xs.length - 1]}`);

const es: NameUi = {
  home: "Inicio",
  hubCrumb: "Apellidos rumanos",
  hubTitle: "Apellidos rumanos: significado y origen",
  hubDescription: "Qué significan los apellidos rumanos más comunes y de dónde vienen: Popescu, Pop, Ionescu, Radu y otros, con sus variantes y terminaciones explicadas.",
  hubH1: "Apellidos rumanos: significado y origen",
  hubIntro: [
    "¿Has crecido en España con un apellido rumano? Aquí tienes qué significan los apellidos rumanos más comunes, de qué parte de Rumanía vienen y cómo aparecen escritos en los documentos antiguos.",
    "La mayoría de los apellidos rumanos nació del nombre de un antepasado, de un oficio, de un apodo o del lugar del que venía la familia. A menudo la terminación te dice cuál.",
  ],
  hubAll: "Todos los apellidos rumanos, explicados en rumano",
  title: (n) => `${n}: significado y origen del apellido rumano`,
  descriptions: (n, region, variant) => {
    const v = variant ? ` (también ${variant})` : "";
    const r = region ? `, por qué es frecuente en ${region}` : "";
    return [
      `Qué significa el apellido rumano ${n}${v}, de dónde viene${r} y cómo encontrar a tu familia ${n}. Empieza gratis tu árbol genealógico.`,
      `Qué significa el apellido rumano ${n}${v}, de dónde viene${r} y cómo buscar a la familia ${n} en los documentos rumanos.`,
      `Qué significa el apellido rumano ${n}, de dónde viene${r}, cómo se escribe fuera de Rumanía y cómo buscar a tu familia ${n}.`,
      `Qué significa el apellido rumano ${n}, de dónde viene, cómo se escribe fuera de Rumanía y cómo empezar a buscar a tu familia ${n} en Rumanía.`,
    ];
  },
  h1: (n) => `${n}: significado y origen del apellido rumano`,
  cardAlt: (n) => `El apellido rumano ${n}`,
  kindLabel: {
    functie: "Apellido de un cargo o una función",
    patronimic: "Apellido del nombre del padre (patronímico)",
    prenume: "Apellido de un nombre de pila",
    loc: "Apellido del lugar de origen",
    etnic: "Apellido del nombre de un pueblo",
    meserie: "Apellido de un oficio",
    porecla: "Apellido de un apodo",
  },
  kindText: {
    functie: "Los apellidos de este tipo muestran el trabajo o la función de un antepasado, en el pueblo, en la iglesia o en la corte de un príncipe. No significa que todos los que lo llevan desciendan de la misma persona: el mismo apellido surgió de forma independiente en muchos lugares.",
    patronimic: "Los apellidos de este tipo nacieron del nombre de un antepasado, a menudo el padre o el abuelo. Se fijaron como apellidos sobre todo en el siglo XIX, cuando los documentos empezaron a exigir un apellido estable.",
    prenume: "Muchos apellidos rumanos eran en origen nombres de pila: a la gente se la llamaba «Ion, el de Radu», y con el tiempo el nombre del padre quedó para toda la familia. Por eso el mismo apellido aparece en muchos pueblos sin que las familias sean parientes.",
    loc: "El apellido del lugar de origen se le daba normalmente a quien llegaba de fuera: el nuevo pueblo lo llamaba por la tierra de la que venía. Así, el apellido suele mostrar de dónde salió la familia, no dónde vive hoy.",
    etnic: "Los apellidos de este tipo no demuestran por sí solos el origen étnico de una familia: podían darse como apodo, tras un viaje, por un oficio o por un vínculo con ese pueblo.",
    meserie: "Los apellidos de oficio están entre los apodos familiares más antiguos: el pueblo distinguía a una persona por el trabajo que hacía. El mismo oficio dio apellidos en muchos lugares, así que las familias con este apellido no son necesariamente parientes.",
    porecla: "Los apodos eran la forma que tenía el pueblo de distinguir a personas con el mismo nombre. Muchos pasaron a los hijos y se convirtieron en apellidos escritos en los documentos oficiales.",
  },
  regionName: {
    transilvania: "Transilvania", banat: "Banato", crisana: "Crișana", maramures: "Maramureș", moldova: "Moldavia",
    bucovina: "Bucovina", muntenia: "Muntenia (Valaquia)", oltenia: "Oltenia", dobrogea: "Dobruja",
  },
  list: listEs,
  factRegions: "Regiones", factVariants: "También se escribe", wholeCountry: "en toda Rumanía",
  readRo: "Leer en rumano", readRoLink: (n) => `Numele de familie ${n}`,
  ctaTop: "Empieza gratis tu árbol genealógico", ctaTopNote: "7 días gratis, sin tarjeta",
  ctaTitle: (n) => `Empieza el árbol de la familia ${n}`,
  ctaText: "Los primeros 7 días son gratis, sin tarjeta. Añade a tus padres y abuelos, y tus parientes en Rumanía o fuera pueden añadir lo que saben.",
  origin: "Origen y significado",
  story: (n) => `La historia del apellido ${n}`,
  where: "Dónde es más frecuente en Rumanía",
  whereText: (n, regions) => (regions.length
    ? `El apellido ${n} es más frecuente en ${listEs(regions)}, aunque también se encuentra en otras partes de Rumanía. Las familias con este apellido no descienden necesariamente del mismo antepasado.`
    : `El apellido ${n} se encuentra en muchas regiones de Rumanía. Las familias con este apellido no descienden necesariamente del mismo antepasado.`),
  variants: "Variantes de escritura",
  variantsText: (n, v) => `En documentos y bases de datos, el apellido ${n} puede aparecer también como: ${listEs(v)}.`,
  diacritics: "Fuera de Rumanía, los nombres rumanos se escriben a menudo sin las letras especiales (ă, â, î, ș, ț): Rădulescu pasa a ser Radulescu, Ștefan pasa a ser Stefan. Busca las dos formas.",
  endingsTitle: "¿Qué significa la terminación de tu apellido?",
  endingsIntro: "El final de un apellido rumano suele decirte cómo se formó.",
  endingThis: (n, e) => `${n} termina en ${e}.`,
  endings: [
    { ending: "-escu", text: "significa «hijo de» o «descendiente de»: Popescu es el descendiente del cura, Ionescu los descendientes de Ion. Es típico sobre todo de Muntenia (Valaquia) y Oltenia.", examples: ["popescu", "ionescu", "georgescu"] },
    { ending: "-eanu / -ean", text: "indica el lugar del que venía la familia: Munteanu significa «de la montaña» (o de Valaquia), Moldovan «de Moldavia», Ardelean «de Transilvania».", examples: ["munteanu", "moldovan", "ardelean"] },
    { ending: "-aș y -uț", text: "son formas pequeñas y cariñosas, como «-ito» en español: Dumitraș viene de Dumitru, Albuț de Albu.", examples: ["dumitru", "albu"] },
  ],
  abroadTitle: (n) => `Buscar a la familia ${n} desde fuera de Rumanía`,
  abroad: [
    "Empieza por lo que sabe tu familia: el pueblo o la ciudad, los nombres completos de tus abuelos y más o menos cuándo nacieron. Pregúntaselo ahora a tus padres y abuelos, mientras puedas.",
    "Los registros civiles rumanos los guarda el ayuntamiento de cada municipio; los más antiguos han pasado a las sedes provinciales de los Archivos Nacionales.",
    "Haced el árbol juntos: los parientes en Rumanía conocen a menudo nombres y apodos que no están escritos en ninguna parte.",
  ],
  related: "Apellidos relacionados", allNames: "Todos los apellidos rumanos", crumbsLabel: "Dónde estás",
};

const listDe = (xs: string[]) => (xs.length <= 1 ? xs.join("") : `${xs.slice(0, -1).join(", ")} und ${xs[xs.length - 1]}`);

const de: NameUi = {
  home: "Startseite",
  hubCrumb: "Rumänische Nachnamen",
  hubTitle: "Rumänische Nachnamen: Bedeutung und Herkunft",
  hubDescription: "Was häufige rumänische Nachnamen bedeuten und woher sie kommen: Popescu, Pop, Ionescu, Radu und mehr, mit Schreibweisen und Endungen erklärt.",
  hubH1: "Rumänische Nachnamen: Bedeutung und Herkunft",
  hubIntro: [
    "Du bist in Deutschland oder Österreich mit einem rumänischen Nachnamen aufgewachsen? Hier erfährst du, was die häufigsten rumänischen Familiennamen bedeuten, aus welcher Gegend Rumäniens sie stammen und wie sie in alten Urkunden geschrieben sind.",
    "Die meisten rumänischen Nachnamen entstanden aus dem Vornamen eines Vorfahren, einem Beruf, einem Beinamen oder dem Ort, aus dem die Familie kam. Oft verrät die Endung, was davon.",
  ],
  hubAll: "Alle rumänischen Nachnamen, auf Rumänisch erklärt",
  title: (n) => `${n}: Bedeutung und Herkunft des rumänischen Nachnamens`,
  descriptions: (n, region, variant) => {
    const v = variant ? ` (auch ${variant})` : "";
    const r = region ? `, warum er in ${region} häufig ist` : "";
    return [
      `Was der rumänische Nachname ${n}${v} bedeutet, woher er kommt${r} und wie du deine Familie ${n} findest. Starte deinen Stammbaum kostenlos.`,
      `Was der rumänische Nachname ${n}${v} bedeutet, woher er kommt${r} und wie du die Familie ${n} in rumänischen Urkunden suchst.`,
      `Was der rumänische Nachname ${n} bedeutet, woher er kommt${r}, wie er im Ausland geschrieben wird und wie du deine Familie ${n} suchst.`,
      `Was der rumänische Nachname ${n} bedeutet, woher er kommt, wie er im Ausland geschrieben wird und wie du deine Familie ${n} in Rumänien suchst.`,
    ];
  },
  h1: (n) => `${n}: Bedeutung und Herkunft des rumänischen Nachnamens`,
  cardAlt: (n) => `Der rumänische Nachname ${n}`,
  kindLabel: {
    functie: "Nachname nach einem Amt oder einer Aufgabe",
    patronimic: "Nachname nach dem Vater (Patronym)",
    prenume: "Nachname nach einem Vornamen",
    loc: "Nachname nach dem Herkunftsort",
    etnic: "Nachname nach einem Volk",
    meserie: "Nachname nach einem Beruf",
    porecla: "Nachname nach einem Beinamen",
  },
  kindText: {
    functie: "Namen dieser Art zeigen die Arbeit oder das Amt eines Vorfahren, im Dorf, in der Kirche oder am Fürstenhof. Das heißt nicht, dass alle Träger des Namens vom selben Mann abstammen: Derselbe Name ist an vielen Orten unabhängig voneinander entstanden.",
    patronimic: "Namen dieser Art entstanden aus dem Vornamen eines Vorfahren, oft des Vaters oder des Großvaters. Als feste Familiennamen setzten sie sich vor allem im 19. Jahrhundert durch, als Urkunden einen beständigen Nachnamen verlangten.",
    prenume: "Viele rumänische Nachnamen waren ursprünglich Vornamen: Man nannte die Leute „Ion, der von Radu“, und mit der Zeit blieb der Vorname des Vaters der ganzen Familie. Deshalb taucht derselbe Name in vielen Dörfern auf, ohne dass die Familien verwandt sind.",
    loc: "Einen Namen nach dem Herkunftsort bekam meist, wer von woanders kam: Das neue Dorf benannte ihn nach der Gegend, aus der er stammte. Der Name zeigt also oft, woher die Familie aufgebrochen ist, nicht wo sie heute lebt.",
    etnic: "Namen dieser Art beweisen allein nicht die ethnische Herkunft einer Familie: Sie konnten als Beiname vergeben werden, nach einer Reise, einem Beruf oder einer Verbindung zu diesem Volk.",
    meserie: "Berufsnamen gehören zu den ältesten Familienbeinamen: Das Dorf unterschied einen Menschen nach seiner Arbeit. Derselbe Beruf ergab an vielen Orten Namen, Familien mit diesem Namen sind also nicht unbedingt verwandt.",
    porecla: "Beinamen waren die Art des Dorfes, Menschen mit gleichem Namen zu unterscheiden. Viele gingen auf die Kinder über und wurden zu Familiennamen in amtlichen Urkunden.",
  },
  regionName: {
    transilvania: "Siebenbürgen", banat: "Banat", crisana: "Kreischgebiet (Crișana)", maramures: "Maramuresch", moldova: "Moldau",
    bucovina: "Bukowina", muntenia: "Muntenia (Walachei)", oltenia: "Oltenien", dobrogea: "Dobrudscha",
  },
  list: listDe,
  factRegions: "Regionen", factVariants: "Auch geschrieben", wholeCountry: "in ganz Rumänien",
  readRo: "Auf Rumänisch lesen", readRoLink: (n) => `Numele de familie ${n}`,
  ctaTop: "Starte deinen Stammbaum kostenlos", ctaTopNote: "7 Tage kostenlos, ohne Karte",
  ctaTitle: (n) => `Starte den Stammbaum der Familie ${n}`,
  ctaText: "Die ersten 7 Tage sind kostenlos, ohne Karte. Trag deine Eltern und Großeltern ein, und deine Verwandten in Rumänien oder im Ausland können ergänzen, was sie wissen.",
  origin: "Herkunft und Bedeutung",
  story: (n) => `Die Geschichte des Namens ${n}`,
  where: "Wo der Name in Rumänien am häufigsten ist",
  whereText: (n, regions) => (regions.length
    ? `Der Name ${n} ist am häufigsten in ${listDe(regions)}, kommt aber auch in anderen Teilen Rumäniens vor. Familien mit diesem Namen stammen nicht unbedingt vom selben Vorfahren ab.`
    : `Der Name ${n} kommt in vielen Regionen Rumäniens vor. Familien mit diesem Namen stammen nicht unbedingt vom selben Vorfahren ab.`),
  variants: "Schreibweisen",
  variantsText: (n, v) => `In Urkunden und Datenbanken kann der Name ${n} auch so erscheinen: ${listDe(v)}.`,
  diacritics: "Im Ausland werden rumänische Namen oft ohne die Sonderzeichen geschrieben (ă, â, î, ș, ț): aus Rădulescu wird Radulescu, aus Ștefan wird Stefan. Such nach beiden Formen.",
  endingsTitle: "Was bedeutet die Endung deines Nachnamens?",
  endingsIntro: "Das Ende eines rumänischen Nachnamens verrät oft, wie er entstanden ist.",
  endingThis: (n, e) => `${n} endet auf ${e}.`,
  endings: [
    { ending: "-escu", text: "bedeutet „Sohn von“ oder „Nachkomme von“: Popescu ist der Nachkomme des Priesters, Ionescu sind die Nachkommen von Ion. Typisch vor allem für die Muntenia (Walachei) und Oltenien.", examples: ["popescu", "ionescu", "georgescu"] },
    { ending: "-eanu / -ean", text: "zeigt den Ort, aus dem die Familie kam: Munteanu heißt „aus den Bergen“ (oder aus der Walachei), Moldovan „aus der Moldau“, Ardelean „aus Siebenbürgen“.", examples: ["munteanu", "moldovan", "ardelean"] },
    { ending: "-aș und -uț", text: "sind kleine, liebevolle Formen, ähnlich wie „-chen“ im Deutschen: Dumitraș kommt von Dumitru, Albuț von Albu.", examples: ["dumitru", "albu"] },
  ],
  abroadTitle: (n) => `Die Familie ${n} vom Ausland aus suchen`,
  abroad: [
    "Fang mit dem an, was deine Familie weiß: das Dorf oder die Stadt, die vollen Namen deiner Großeltern und ungefähr, wann sie geboren wurden. Frag deine Eltern und Großeltern jetzt, solange du kannst.",
    "Die rumänischen Standesamtsregister führt das Rathaus jeder Gemeinde; die ältesten wurden an die Kreisstellen des Nationalarchivs abgegeben.",
    "Baut den Stammbaum gemeinsam: Verwandte in Rumänien kennen oft Namen und Beinamen, die nirgends aufgeschrieben sind.",
  ],
  related: "Verwandte Nachnamen", allNames: "Alle rumänischen Nachnamen", crumbsLabel: "Wo du bist",
};

const listFr = (xs: string[]) => (xs.length <= 1 ? xs.join("") : `${xs.slice(0, -1).join(", ")} et ${xs[xs.length - 1]}`);

const fr: NameUi = {
  home: "Accueil",
  hubCrumb: "Noms de famille roumains",
  hubTitle: "Noms de famille roumains : sens et origine",
  hubDescription: "Ce que veulent dire les noms de famille roumains les plus courants et d’où ils viennent : Popescu, Pop, Ionescu, Radu et d’autres, terminaisons expliquées.",
  hubH1: "Noms de famille roumains : sens et origine",
  hubIntro: [
    "Tu as grandi en France, en Belgique ou au Canada avec un nom de famille roumain ? Voici ce que veulent dire les noms roumains les plus courants, de quelle région de Roumanie ils viennent et comment ils sont écrits dans les anciens actes.",
    "La plupart des noms de famille roumains sont nés du prénom d’un ancêtre, d’un métier, d’un surnom ou du lieu d’où venait la famille. Souvent, la terminaison te dit lequel.",
  ],
  hubAll: "Tous les noms de famille roumains, expliqués en roumain",
  title: (n) => `${n} : sens et origine du nom de famille roumain`,
  descriptions: (n, region, variant) => {
    const v = variant ? ` (aussi écrit ${variant})` : "";
    const r = region ? `, pourquoi il est fréquent en ${region}` : "";
    return [
      `Ce que veut dire le nom roumain ${n}${v}, d’où il vient${r} et comment retrouver ta famille ${n}. Commence ton arbre gratuitement.`,
      `Ce que veut dire le nom roumain ${n}${v}, d’où il vient${r} et comment chercher la famille ${n} dans les actes roumains.`,
      `Ce que veut dire le nom de famille roumain ${n}, d’où il vient${r}, comment il s’écrit à l’étranger et comment chercher ta famille ${n}.`,
      `Ce que veut dire le nom de famille roumain ${n}, d’où il vient, comment il s’écrit à l’étranger et comment chercher ta famille ${n} en Roumanie.`,
    ];
  },
  h1: (n) => `${n} : sens et origine du nom de famille roumain`,
  cardAlt: (n) => `Le nom de famille roumain ${n}`,
  kindLabel: {
    functie: "Nom tiré d’une charge ou d’une fonction",
    patronimic: "Nom tiré du prénom du père (patronyme)",
    prenume: "Nom tiré d’un prénom",
    loc: "Nom tiré du lieu d’origine",
    etnic: "Nom tiré du nom d’un peuple",
    meserie: "Nom tiré d’un métier",
    porecla: "Nom tiré d’un surnom",
  },
  kindText: {
    functie: "Les noms de ce type montrent le travail ou la fonction d’un ancêtre, au village, à l’église ou à la cour d’un prince. Cela ne veut pas dire que tous ceux qui le portent descendent du même homme : le même nom est apparu indépendamment en beaucoup d’endroits.",
    patronimic: "Les noms de ce type sont nés du prénom d’un ancêtre, souvent le père ou le grand-père. Ils se sont fixés comme noms de famille surtout au XIXe siècle, quand les actes ont commencé à exiger un nom stable.",
    prenume: "Beaucoup de noms de famille roumains étaient à l’origine des prénoms : on appelait les gens « Ion, celui de Radu », et avec le temps le prénom du père est resté à toute la famille. C’est pourquoi le même nom apparaît dans de nombreux villages sans que les familles soient parentes.",
    loc: "Le nom tiré du lieu d’origine était généralement donné à celui qui venait d’ailleurs : le nouveau village le nommait d’après la région d’où il arrivait. Le nom montre donc souvent d’où la famille est partie, pas où elle vit aujourd’hui.",
    etnic: "Les noms de ce type ne prouvent pas à eux seuls l’origine ethnique d’une famille : ils pouvaient être donnés comme surnom, après un voyage, pour un métier ou un lien avec ce peuple.",
    meserie: "Les noms de métier font partie des plus anciens surnoms de famille : le village distinguait une personne par le travail qu’elle faisait. Le même métier a donné des noms en beaucoup d’endroits, donc les familles qui portent ce nom ne sont pas forcément parentes.",
    porecla: "Les surnoms étaient la façon du village de distinguer des personnes portant le même nom. Beaucoup ont été transmis aux enfants et sont devenus des noms de famille inscrits dans les actes officiels.",
  },
  regionName: {
    transilvania: "Transylvanie", banat: "Banat", crisana: "Crișana", maramures: "Maramureș", moldova: "Moldavie",
    bucovina: "Bucovine", muntenia: "Munténie (Valachie)", oltenia: "Olténie", dobrogea: "Dobroudja",
  },
  list: listFr,
  factRegions: "Régions", factVariants: "S’écrit aussi", wholeCountry: "dans toute la Roumanie",
  readRo: "Lire en roumain", readRoLink: (n) => `Numele de familie ${n}`,
  ctaTop: "Commence ton arbre généalogique gratuitement", ctaTopNote: "7 jours gratuits, sans carte",
  ctaTitle: (n) => `Commence l’arbre de la famille ${n}`,
  ctaText: "Les 7 premiers jours sont gratuits, sans carte. Ajoute tes parents et tes grands-parents, et tes proches en Roumanie ou à l’étranger peuvent ajouter ce qu’ils savent.",
  origin: "Origine et sens",
  story: (n) => `L’histoire du nom ${n}`,
  where: "Où le nom est le plus fréquent en Roumanie",
  whereText: (n, regions) => (regions.length
    ? `Le nom ${n} est le plus fréquent en ${listFr(regions)}, même s’il existe aussi dans d’autres régions de Roumanie. Les familles qui portent ce nom ne descendent pas forcément du même ancêtre.`
    : `Le nom ${n} se rencontre dans de nombreuses régions de Roumanie. Les familles qui portent ce nom ne descendent pas forcément du même ancêtre.`),
  variants: "Variantes d’écriture",
  variantsText: (n, v) => `Dans les actes et les bases de données, le nom ${n} peut aussi apparaître sous la forme : ${listFr(v)}.`,
  diacritics: "À l’étranger, les noms roumains s’écrivent souvent sans les lettres spéciales (ă, â, î, ș, ț) : Rădulescu devient Radulescu, Ștefan devient Stefan. Cherche les deux formes.",
  endingsTitle: "Que veut dire la terminaison de ton nom ?",
  endingsIntro: "La fin d’un nom de famille roumain te dit souvent comment il s’est formé.",
  endingThis: (n, e) => `${n} se termine en ${e}.`,
  endings: [
    { ending: "-escu", text: "veut dire « fils de » ou « descendant de » : Popescu est le descendant du prêtre, Ionescu les descendants de Ion. C’est surtout typique de la Munténie (Valachie) et de l’Olténie.", examples: ["popescu", "ionescu", "georgescu"] },
    { ending: "-eanu / -ean", text: "indique le lieu d’où venait la famille : Munteanu veut dire « de la montagne » (ou de Valachie), Moldovan « de Moldavie », Ardelean « de Transylvanie ».", examples: ["munteanu", "moldovan", "ardelean"] },
    { ending: "-aș et -uț", text: "sont des formes petites et affectueuses, un peu comme « -et » en français : Dumitraș vient de Dumitru, Albuț de Albu.", examples: ["dumitru", "albu"] },
  ],
  abroadTitle: (n) => `Chercher la famille ${n} depuis l’étranger`,
  abroad: [
    "Commence par ce que sait ta famille : le village ou la ville, les noms complets de tes grands-parents et à peu près quand ils sont nés. Pose la question à tes parents et à tes grands-parents dès maintenant, tant que tu le peux.",
    "Les registres d’état civil roumains sont tenus par la mairie de chaque commune ; les plus anciens ont été versés aux services départementaux des Archives nationales.",
    "Construisez l’arbre ensemble : les proches en Roumanie connaissent souvent des noms et des surnoms qui ne sont écrits nulle part.",
  ],
  related: "Noms apparentés", allNames: "Tous les noms de famille roumains", crumbsLabel: "Où tu es",
};

const listNl = (xs: string[]) => (xs.length <= 1 ? xs.join("") : `${xs.slice(0, -1).join(", ")} en ${xs[xs.length - 1]}`);

const nl: NameUi = {
  home: "Home",
  hubCrumb: "Roemeense achternamen",
  hubTitle: "Roemeense achternamen: betekenis en herkomst",
  hubDescription: "Wat de bekendste Roemeense achternamen betekenen en waar ze vandaan komen: Popescu, Pop, Ionescu, Radu en meer, met schrijfwijzen en uitgangen uitgelegd.",
  hubH1: "Roemeense achternamen: betekenis en herkomst",
  hubIntro: [
    "Ben je in Nederland of België opgegroeid met een Roemeense achternaam? Hier lees je wat de bekendste Roemeense familienamen betekenen, uit welk deel van Roemenië ze komen en hoe ze in oude akten zijn geschreven.",
    "De meeste Roemeense achternamen zijn ontstaan uit de voornaam van een voorouder, een beroep, een bijnaam of de plaats waar de familie vandaan kwam. Vaak verraadt de uitgang welke.",
  ],
  hubAll: "Alle Roemeense achternamen, uitgelegd in het Roemeens",
  title: (n) => `${n}: betekenis en herkomst van de Roemeense achternaam`,
  descriptions: (n, region, variant) => {
    const v = variant ? ` (ook ${variant})` : "";
    const r = region ? `, waarom hij veel voorkomt in ${region}` : "";
    return [
      `Wat de Roemeense achternaam ${n}${v} betekent, waar hij vandaan komt${r} en hoe je je familie ${n} terugvindt. Begin gratis je stamboom.`,
      `Wat de Roemeense achternaam ${n}${v} betekent, waar hij vandaan komt${r} en hoe je de familie ${n} zoekt in Roemeense akten.`,
      `Wat de Roemeense achternaam ${n} betekent, waar hij vandaan komt${r}, hoe hij in het buitenland wordt geschreven en hoe je je familie zoekt.`,
      `Wat de Roemeense achternaam ${n} betekent, waar hij vandaan komt, hoe hij in het buitenland wordt geschreven en hoe je je familie ${n} zoekt.`,
    ];
  },
  h1: (n) => `${n}: betekenis en herkomst van de Roemeense achternaam`,
  cardAlt: (n) => `De Roemeense achternaam ${n}`,
  kindLabel: {
    functie: "Achternaam naar een ambt of functie",
    patronimic: "Achternaam naar de vader (patroniem)",
    prenume: "Achternaam naar een voornaam",
    loc: "Achternaam naar de plaats van herkomst",
    etnic: "Achternaam naar een volk",
    meserie: "Achternaam naar een beroep",
    porecla: "Achternaam naar een bijnaam",
  },
  kindText: {
    functie: "Namen van dit soort laten het werk of de functie van een voorouder zien, in het dorp, in de kerk of aan het hof van een vorst. Dat betekent niet dat iedereen met deze naam van dezelfde man afstamt: dezelfde naam is op veel plaatsen los van elkaar ontstaan.",
    patronimic: "Namen van dit soort zijn ontstaan uit de voornaam van een voorouder, vaak de vader of de grootvader. Ze werden vooral in de 19e eeuw vaste achternamen, toen akten om een blijvende familienaam gingen vragen.",
    prenume: "Veel Roemeense achternamen waren oorspronkelijk voornamen: mensen werden ‘Ion, die van Radu’ genoemd, en na verloop van tijd bleef de voornaam van de vader bij de hele familie. Daarom komt dezelfde naam in veel dorpen voor zonder dat de families familie van elkaar zijn.",
    loc: "Een naam naar de plaats van herkomst kreeg meestal iemand die van elders kwam: het nieuwe dorp noemde hem naar de streek waar hij vandaan kwam. De naam laat dus vaak zien waar de familie vertrok, niet waar ze nu woont.",
    etnic: "Namen van dit soort bewijzen op zichzelf niet de etnische afkomst van een familie: ze konden als bijnaam worden gegeven, na een reis, om een beroep of om een band met dat volk.",
    meserie: "Beroepsnamen behoren tot de oudste familiebijnamen: het dorp onderscheidde iemand naar het werk dat hij deed. Hetzelfde beroep leverde op veel plaatsen namen op, dus families met deze naam zijn niet per se familie.",
    porecla: "Bijnamen waren de manier van het dorp om mensen met dezelfde naam uit elkaar te houden. Veel ervan gingen over op de kinderen en werden achternamen in officiële akten.",
  },
  regionName: {
    transilvania: "Transsylvanië", banat: "Banaat", crisana: "Crișana", maramures: "Maramureș", moldova: "Moldavië",
    bucovina: "Boekovina", muntenia: "Muntenië (Walachije)", oltenia: "Oltenië", dobrogea: "Dobroedzja",
  },
  list: listNl,
  factRegions: "Regio’s", factVariants: "Ook geschreven als", wholeCountry: "in heel Roemenië",
  readRo: "Lees in het Roemeens", readRoLink: (n) => `Numele de familie ${n}`,
  ctaTop: "Begin gratis je stamboom", ctaTopNote: "7 dagen gratis, zonder creditcard",
  ctaTitle: (n) => `Begin de stamboom van de familie ${n}`,
  ctaText: "De eerste 7 dagen zijn gratis, zonder creditcard. Voeg je ouders en grootouders toe, en je familie in Roemenië of in het buitenland kan aanvullen wat zij weet.",
  origin: "Herkomst en betekenis",
  story: (n) => `Het verhaal van de naam ${n}`,
  where: "Waar in Roemenië de naam het meest voorkomt",
  whereText: (n, regions) => (regions.length
    ? `De naam ${n} komt het meest voor in ${listNl(regions)}, al vind je hem ook in andere delen van Roemenië. Families met deze naam stammen niet per se van dezelfde voorouder af.`
    : `De naam ${n} komt in veel regio’s van Roemenië voor. Families met deze naam stammen niet per se van dezelfde voorouder af.`),
  variants: "Schrijfwijzen",
  variantsText: (n, v) => `In akten en databases kan de naam ${n} ook voorkomen als: ${listNl(v)}.`,
  diacritics: "In het buitenland worden Roemeense namen vaak zonder de speciale letters geschreven (ă, â, î, ș, ț): Rădulescu wordt Radulescu, Ștefan wordt Stefan. Zoek op beide vormen.",
  endingsTitle: "Wat betekent de uitgang van je achternaam?",
  endingsIntro: "Het einde van een Roemeense achternaam vertelt vaak hoe hij is ontstaan.",
  endingThis: (n, e) => `${n} eindigt op ${e}.`,
  endings: [
    { ending: "-escu", text: "betekent ‘zoon van’ of ‘afstammeling van’: Popescu is de afstammeling van de priester, Ionescu de nakomelingen van Ion. Typisch vooral voor Muntenië (Walachije) en Oltenië.", examples: ["popescu", "ionescu", "georgescu"] },
    { ending: "-eanu / -ean", text: "geeft de plaats aan waar de familie vandaan kwam: Munteanu betekent ‘uit de bergen’ (of uit Walachije), Moldovan ‘uit Moldavië’, Ardelean ‘uit Transsylvanië’.", examples: ["munteanu", "moldovan", "ardelean"] },
    { ending: "-aș en -uț", text: "zijn kleine, liefkozende vormen, een beetje zoals ‘-je’ in het Nederlands: Dumitraș komt van Dumitru, Albuț van Albu.", examples: ["dumitru", "albu"] },
  ],
  abroadTitle: (n) => `De familie ${n} zoeken vanuit het buitenland`,
  abroad: [
    "Begin met wat je familie weet: het dorp of de stad, de volledige namen van je grootouders en ongeveer wanneer ze geboren zijn. Vraag het je ouders en grootouders nu, nu het nog kan.",
    "De Roemeense burgerlijke registers worden bewaard door het gemeentehuis van elke gemeente; de oudste zijn overgedragen aan de provinciale afdelingen van het Roemeense Nationaal Archief.",
    "Maak de stamboom samen: familie in Roemenië kent vaak namen en bijnamen die nergens zijn opgeschreven.",
  ],
  related: "Verwante achternamen", allNames: "Alle Roemeense achternamen", crumbsLabel: "Waar je bent",
};

const listDa = (xs: string[]) => (xs.length <= 1 ? xs.join("") : `${xs.slice(0, -1).join(", ")} og ${xs[xs.length - 1]}`);

const da: NameUi = {
  home: "Forside",
  hubCrumb: "Rumænske efternavne",
  hubTitle: "Rumænske efternavne: betydning og oprindelse",
  hubDescription: "Hvad de mest almindelige rumænske efternavne betyder, og hvor de kommer fra: Popescu, Pop, Ionescu, Radu og flere, med stavemåder og endelser forklaret.",
  hubH1: "Rumænske efternavne: betydning og oprindelse",
  hubIntro: [
    "Er du vokset op i Danmark med et rumænsk efternavn? Her kan du læse, hvad de mest almindelige rumænske efternavne betyder, hvilken del af Rumænien de kommer fra, og hvordan de står skrevet i gamle papirer.",
    "De fleste rumænske efternavne opstod af en forfaders fornavn, et erhverv, et øgenavn eller det sted, familien kom fra. Ofte afslører endelsen hvilket.",
  ],
  hubAll: "Alle rumænske efternavne, forklaret på rumænsk",
  title: (n) => `${n}: betydning og oprindelse af det rumænske efternavn`,
  descriptions: (n, region, variant) => {
    const v = variant ? ` (også ${variant})` : "";
    const r = region ? `, hvorfor det er almindeligt i ${region}` : "";
    return [
      `Hvad det rumænske efternavn ${n}${v} betyder, hvor det kommer fra${r}, og hvordan du finder din familie ${n}. Start dit stamtræ gratis.`,
      `Hvad det rumænske efternavn ${n}${v} betyder, hvor det kommer fra${r}, og hvordan du leder efter familien ${n} i rumænske papirer.`,
      `Hvad det rumænske efternavn ${n} betyder, hvor det kommer fra${r}, hvordan det staves i udlandet, og hvordan du finder din familie.`,
      `Hvad det rumænske efternavn ${n} betyder, hvor det kommer fra, hvordan det staves i udlandet, og hvordan du finder din familie ${n} i Rumænien.`,
    ];
  },
  h1: (n) => `${n}: betydning og oprindelse af det rumænske efternavn`,
  cardAlt: (n) => `Det rumænske efternavn ${n}`,
  kindLabel: {
    functie: "Efternavn efter et embede eller en rolle",
    patronimic: "Efternavn efter faderens navn (patronym)",
    prenume: "Efternavn efter et fornavn",
    loc: "Efternavn efter hjemstedet",
    etnic: "Efternavn efter et folk",
    meserie: "Efternavn efter et erhverv",
    porecla: "Efternavn efter et øgenavn",
  },
  kindText: {
    functie: "Navne af denne slags viser en forfaders arbejde eller rolle, i landsbyen, i kirken eller ved fyrstens hof. Det betyder ikke, at alle, der bærer navnet, nedstammer fra den samme mand: Det samme navn er opstået uafhængigt mange steder.",
    patronimic: "Navne af denne slags opstod af en forfaders fornavn, ofte faderens eller farfaderens. De blev faste efternavne især i 1800-tallet, da papirerne begyndte at kræve et blivende efternavn.",
    prenume: "Mange rumænske efternavne var oprindeligt fornavne: Folk blev kaldt »Ion, Radus søn«, og med tiden blev faderens fornavn hængende i hele familien. Derfor findes det samme navn i mange landsbyer, uden at familierne er i familie.",
    loc: "Et navn efter hjemstedet fik som regel den, der kom udefra: Den nye landsby kaldte ham efter egnen, han kom fra. Navnet viser derfor ofte, hvor familien rejste fra, ikke hvor den bor i dag.",
    etnic: "Navne af denne slags beviser ikke i sig selv en families etniske oprindelse: De kunne gives som øgenavn, efter en rejse, et arbejde eller en forbindelse til det folk.",
    meserie: "Erhvervsnavne er blandt de ældste familieøgenavne: Landsbyen skelnede folk fra hinanden efter det arbejde, de udførte. Det samme erhverv gav navne mange steder, så familier med dette navn er ikke nødvendigvis i familie.",
    porecla: "Øgenavne var landsbyens måde at skelne mellem folk med samme navn. Mange gik videre til børnene og blev efternavne i de officielle papirer.",
  },
  regionName: {
    transilvania: "Transsylvanien", banat: "Banat", crisana: "Crișana", maramures: "Maramureș", moldova: "Moldova",
    bucovina: "Bukovina", muntenia: "Muntenien (Valakiet)", oltenia: "Oltenien", dobrogea: "Dobrudsja",
  },
  list: listDa,
  factRegions: "Regioner", factVariants: "Staves også", wholeCountry: "i hele Rumænien",
  readRo: "Læs på rumænsk", readRoLink: (n) => `Numele de familie ${n}`,
  ctaTop: "Start dit stamtræ gratis", ctaTopNote: "7 dage gratis, uden kort",
  ctaTitle: (n) => `Start stamtræet for familien ${n}`,
  ctaText: "De første 7 dage er gratis, uden kort. Tilføj dine forældre og bedsteforældre, og din familie i Rumænien eller i udlandet kan tilføje det, de ved.",
  origin: "Oprindelse og betydning",
  story: (n) => `Historien om navnet ${n}`,
  where: "Hvor i Rumænien navnet er mest almindeligt",
  whereText: (n, regions) => (regions.length
    ? `Navnet ${n} er mest almindeligt i ${listDa(regions)}, men findes også i andre dele af Rumænien. Familier med dette navn nedstammer ikke nødvendigvis fra den samme forfader.`
    : `Navnet ${n} findes i mange regioner af Rumænien. Familier med dette navn nedstammer ikke nødvendigvis fra den samme forfader.`),
  variants: "Stavemåder",
  variantsText: (n, v) => `I papirer og databaser kan navnet ${n} også stå som: ${listDa(v)}.`,
  diacritics: "I udlandet skrives rumænske navne ofte uden de særlige bogstaver (ă, â, î, ș, ț): Rădulescu bliver til Radulescu, Ștefan til Stefan. Søg på begge former.",
  endingsTitle: "Hvad betyder endelsen på dit efternavn?",
  endingsIntro: "Slutningen af et rumænsk efternavn fortæller ofte, hvordan det er opstået.",
  endingThis: (n, e) => `${n} ender på ${e}.`,
  endings: [
    { ending: "-escu", text: "betyder »søn af« eller »efterkommer af«: Popescu er præstens efterkommer, Ionescu er Ions efterkommere. Typisk især for Muntenien (Valakiet) og Oltenien.", examples: ["popescu", "ionescu", "georgescu"] },
    { ending: "-eanu / -ean", text: "viser stedet, familien kom fra: Munteanu betyder »fra bjergene« (eller fra Valakiet), Moldovan »fra Moldova«, Ardelean »fra Transsylvanien«.", examples: ["munteanu", "moldovan", "ardelean"] },
    { ending: "-aș og -uț", text: "er små, kærlige former, lidt som »lille« foran et navn: Dumitraș kommer af Dumitru, Albuț af Albu.", examples: ["dumitru", "albu"] },
  ],
  abroadTitle: (n) => `Sådan finder du familien ${n} fra udlandet`,
  abroad: [
    "Begynd med det, din familie ved: landsbyen eller byen, dine bedsteforældres fulde navne og omtrent hvornår de blev født. Spørg dine forældre og bedsteforældre nu, mens du kan.",
    "De rumænske civilregistre føres af rådhuset i hver kommune; de ældste er overdraget til det rumænske nationalarkivs afdelinger i amterne.",
    "Byg stamtræet sammen: Familien i Rumænien kender ofte navne og øgenavne, som ikke står skrevet nogen steder.",
  ],
  related: "Beslægtede efternavne", allNames: "Alle rumænske efternavne", crumbsLabel: "Hvor du er",
};

export const NAME_UI: Partial<Record<NameLang, NameUi>> = { en, it, es, de, fr, nl, da };
