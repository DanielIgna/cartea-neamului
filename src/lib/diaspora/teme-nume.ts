import type { Theme } from "./tipuri";

/**
 * Ghidul numelor de familie pentru tinerii din diaspora (Daniel, 04.12.2026): /en/diaspora/romanian-surnames-explained, doar în
 * engleză. Faptele vin din paginile de nume (content/nume/nume.json): terminațiile, numele din prenume, din preot, din loc,
 * formele maghiare și germane din registre. Fără nimic inventat.
 */
export const NAME_GUIDE_THEMES: Theme[] = [
  {
    slug: "romanian-surnames-explained", langs: ["en"], ownLangOnly: true,
    name: { en: "Romanian surnames explained: endings, meanings and spellings" },
    description: { en: "Why so many Romanian surnames end in -escu or -eanu, what Pop, Popa and Popescu have in common, and how your name may be spelled in old records." },
    body: {
      en: [
        { h: "Your surname is a clue", p: [
          "If you grew up in London, Toronto, Madrid or Munich with a name like Popescu, Moldovan or Radu, people have probably asked you what it means. Most Romanian surnames became fixed family names fairly recently, mainly in the 19th century, when official records began to require a permanent surname. Before that, people were known by their own first name, their father’s first name, their job, a nickname or the place they came from. Those are still the four big families of Romanian surnames, and the ending of a name often tells you which one yours belongs to.",
        ] },
        { h: "-escu: “son of”, “descendant of”", p: [
          "The best-known Romanian ending, -escu, means “of” or “from the family of”. Ionescu means the descendants of Ion, Georgescu the descendants of George, and Popescu, often called the most common surname in Romania, means the descendants of a priest (popă). These names are most typical of the south, Muntenia (Wallachia) and Oltenia. In France and other countries you may also see them spelled the way they sound, for example Ionesco.",
        ] },
        { h: "-eanu, -ean, -an: where the family came from", p: [
          "A name ending in -eanu or -ean usually points to a place. Munteanu means someone from the mountains, or from Wallachia (Muntenia); Moldovan means someone who came from Moldavia; Ardelean someone from Transylvania (Ardeal). The name was given by the people of the new village to the newcomer, so it shows where the family left from, not where it lives today. The shorter forms without -u, such as Moldovan, are typical of Transylvania, while Moldoveanu is used mostly in the south and in Moldavia itself.",
        ] },
        { h: "-aș and -uț: small and affectionate", p: [
          "The endings -aș and -uț make a word smaller and warmer, a bit like adding “little” in English. Dumitraș comes from the first name Dumitru, and Albuț from Albu. They often began as the friendly name a village used for one particular man and then stayed with his children.",
        ] },
        { h: "Names that are really first names", p: [
          "Many Romanian surnames are simply an ancestor’s first name: Radu, Dumitru, Stan, Stoica, Gheorghe, Matei. In old records a man might appear as “Ion sin Ion” (Ion son of Ion), and his son could later be written Ionescu, Ionașcu or Ioniță, depending on what the village called him. That is why the same surname appears in hundreds of villages without the families being related, and why it pays to follow your family through the parents’ first names, not just the surname.",
        ] },
        { h: "Pop, Popa, Popescu: the priest’s family", p: [
          "Three of the most common Romanian names come from the same word, popă, priest. Pop dominates in Transylvania, Maramureș and Crișana, Popescu in the south, and Popa is found everywhere. The same man can even appear as Popa in one record and Popescu or Pop in another, depending on the clerk who wrote it.",
        ] },
        { h: "How your name may look in old records", p: [
          "Before 1918, much of Transylvania, Banat and Crișana belonged to the Kingdom of Hungary, and civil registers from 1895 to 1918 were kept in Hungarian. Pop may be written Pap, Matei may be Máté, Gheorghe may be György. German records may write Popp or Georg, and older church books can use Latin or Cyrillic letters. A Hungarian spelling in a register does not mean the family was Hungarian: it only shows the language of the office.",
          "Abroad, Romanian names often lose their special letters (ă, â, î, ș, ț): Rădulescu becomes Radulescu and Ștefan becomes Stefan. When you search databases, always try both forms.",
        ] },
        { h: "How to find out more about your own name", p: [
          "Start with your family: ask your parents and grandparents which village the family came from, what your great-grandparents were called and whether the family had a nickname in the village. Nicknames are often more stable than the names written in records and lead more quickly to the right branch. Then write it all down together, in one family tree that relatives in Romania and abroad can add to.",
        ] },
      ],
    },
    records: [],
    related: [],
    surnames: ["popescu", "popa", "pop", "ionescu", "georgescu", "munteanu", "moldovan", "radu", "dumitru", "stan", "stoica", "gheorghe", "matei", "rus", "tudor"],
  },
];
