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
    "Romanian civil registers of births, marriages and deaths are kept by the town hall of each commune; the oldest ones have been handed over to the county branches of the National Archives.",
    "Build the tree together: relatives in Romania often know names and nicknames that are not written anywhere.",
  ],
  related: "Related surnames", allNames: "All Romanian surnames", crumbsLabel: "Where you are",
};

export const NAME_UI: Partial<Record<NameLang, NameUi>> = { en };
