import type { HubLang } from "./ghid-comparatie-tipuri";

/** „100 de persoane”, „7 zile”: „de” în română de la 20 în sus. */
const de = (n: number) => `${n}${n % 100 >= 20 || n % 100 === 0 ? " de" : ""}`;

export const ro: HubLang = (p) => ({
  nav: "Arbore online sau de mână",
  title: "Arbore genealogic online sau de mână? Ghid și prețuri",
  description: `Cum îți faci arborele genealogic și ce alegi: desenat de mână sau online, cu rudele din diaspora. Comparație, pași și prețuri: Basic ${p.basic} pe an.`,
  h1: "Arbore genealogic online sau desenat de mână: ghid, comparație și prețuri",
  lead: "Ce trebuie să știi înainte să începi arborele familiei: pașii, ce câștigi și ce pierzi cu un arbore pe hârtie, ce oferă Cartea Neamului și cât costă fiecare pachet.",
  answer: `Pe scurt: pentru o familie cu rude în țară și în străinătate, cea mai simplă variantă este un arbore genealogic online la care scrie toată familia. Pe Cartea Neamului primele ${p.days} zile sunt gratuite, fără card, iar Pachetul Basic costă ${p.basic} pe an (${p.basicAlt}) în primul an și ${p.renew} pe an din al doilea an. Un arbore desenat de mână e frumos, dar îl face un singur om, nu se corectează ușor și nu păstrează poze, acte sau glasul bunicilor.`,
  sections: [
    {
      q: "Cum îți faci arborele genealogic, pas cu pas?",
      items: [
        "Începi cu tine, apoi adaugi părinții, bunicii și frații lor: nume, ani, locul nașterii și al căsătoriei.",
        "Întrebi rudele în viață ce știu și înregistrezi poveștile lor cu telefonul, cât se mai poate.",
        "Cauți actele vechi: registrele parohiale și de stare civilă, la arhivele județene sau la primărie.",
        "Pui pozele și actele la profilul fiecărui om și notezi de unde știi fiecare informație.",
        "Chemi rudele, din țară și din diaspora, să completeze ramura lor.",
      ],
    },
    {
      q: "Pot lucra la același arbore rudele din diaspora?",
      items: [
        "Da: le trimiți un link pe WhatsApp sau pe email și intră din orice țară, de pe telefon sau calculator.",
        `Fiecare folosește site-ul în limba lui: română, engleză și încă ${de(p.langs - 2)} limbi.`,
        "Toți văd același arbore în timp real; ce adaugă unul în Italia apare imediat și la bunica din sat.",
        `Cei care doar văd arborele sunt nelimitați pe orice plan. La Basic mai poate scrie ${p.basicExtra === 1 ? "o rudă" : `${p.basicExtra} rude`}, cu anul ${p.basicExtra === 1 ? "ei" : "lor"}; la Familie scriu până la ${p.famWriters} oameni fără plată separată.`,
      ],
    },
    {
      q: "Ce primești în Pachetul Basic?",
      p: `Basic costă ${p.basic} pe an (${p.basicAlt}) în primul an și ${p.renew} pe an (${p.renewAlt}) din al doilea an, după ce arborele e făcut.`,
      items: [
        `Un arbore al tău, cu până la ${de(p.persons)} persoane.`,
        `Până la ${de(p.photos)} poze, ${de(p.audio)} înregistrări cu glasul și ${de(p.docs)} acte.`,
        "Rude care văd arborele, fără limită și fără plată.",
        "Lada cu amintiri (povești înregistrate), harta familiei și exportul GEDCOM.",
        "Datele tale le descarci oricând; arborele nu e public și nu apare în Google.",
        "Abonamentul se reînnoiește singur și îl oprești dintr-un clic, din pagina Plată.",
      ],
    },
    {
      q: "Ce pachete are Cartea Neamului și cât costă?",
      items: [
        `Gratuit ${p.days} zile, fără card: un arbore de încercare.`,
        `Basic: ${p.basic} pe an în primul an, apoi ${p.renew} pe an. Pentru familia apropiată.`,
        `Familie: ${p.familie} pe an. Pentru tot neamul: ${p.famTrees} arbori, ${de(p.famPersons)} persoane, până la ${p.famWriters} oameni care scriu fără plată separată.`,
        `Premium: ${p.premium} pe an. Pentru neamuri mari: persoane fără limită, ${p.preWriters} oameni care scriu, ${p.preTrees} arbori.`,
        `Cartea neamului în PDF: ${p.book}, o plată separată, nu abonament.`,
      ],
    },
  ],
  table: {
    q: "Arbore desenat de mână sau Cartea Neamului Basic: ce alegi?",
    intro: "Comparația de mai jos e pentru o familie obișnuită, cu 50–100 de oameni în arbore și câteva rude plecate în străinătate.",
    colTopic: "Ce compari",
    colHand: "Arbore desenat de mână",
    colApp: `Cartea Neamului Basic: ${p.basic}/an, apoi ${p.renew}/an`,
    rows: [
      ["Cine lucrează la el", "Un singur om, cu foaia în față", "Toată familia, din orice țară, în același timp"],
      ["Corecturi și oameni noi", "Se șterge sau se desenează din nou", "Se schimbă dintr-un clic, oricând"],
      ["Poze, acte, glasul bunicilor", "Nu încap pe foaie", `Până la ${de(p.photos)} poze, ${de(p.audio)} înregistrări, ${de(p.docs)} acte`],
      ["Câți oameni încap", "Cât permite hârtia, de obicei 3–4 generații", `Până la ${de(p.persons)} persoane (mai mult la Familie și Premium)`],
      ["Rudele din diaspora", "Primesc o poză a foii", `Văd și completează arborele, în ${de(p.langs)} limbi`],
      ["Siguranța", "Se pierde, se rupe, rămâne la o singură casă", "Păstrat online, privat, cu datele descărcabile oricând"],
      ["Cost", "Hârtie și timp; un arbore comandat la un artist costă de obicei mai mult", `${p.days} zile gratuite, apoi ${p.basic} în primul an și ${p.renew} pe an după aceea`],
    ],
    verdict: `Un arbore desenat de mână rămâne un cadou frumos pentru perete. Pentru a strânge efectiv neamul, cu rudele din țară și din diaspora, cu poze și povești, varianta digitală e mai practică, iar Basic, la ${p.basic} pe an, costă mai puțin decât o ramă bună.`,
  },
  faqTitle: "Întrebări frecvente",
  faq: [
    { q: "De ce să aleg un arbore genealogic digital în loc de unul desenat de mână?", a: "Un arbore desenat de mână îl face un singur om și trebuie refăcut la fiecare greșeală sau naștere nouă. Pe Cartea Neamului îl completați împreună, din România și din diaspora, cu poze, acte și glasul bunicilor, îl corectați oricând și nu se pierde dacă foaia se rupe sau familia se mută." },
    { q: "Cât costă un arbore genealogic online pe Cartea Neamului?", a: `Primele ${p.days} zile sunt gratuite, fără card. Pachetul Basic costă ${p.basic} pe an în primul an (${p.basicAlt}), iar din al doilea an ${p.renew} pe an. Familie costă ${p.familie} pe an, Premium ${p.premium}. Abonamentul se reînnoiește singur și îl oprești dintr-un clic, din pagina Plată.` },
    { q: "Pot colabora rudele din diaspora la același arbore?", a: `Da. Le trimiți un link pe WhatsApp sau pe email, iar fiecare deschide site-ul în limba lui, din cele ${de(p.langs)} limbi. Toți văd același arbore în timp real. Cei care doar privesc sunt nelimitați pe orice plan; la Basic mai scrie o rudă, iar la Familie până la ${p.famWriters} oameni.` },
    { q: "Cum îmi fac arborele genealogic?", a: "Începi cu tine, apoi adaugi părinții, bunicii și frații lor, cu nume, ani și locuri. Întrebi rudele în viață ce știu și le înregistrezi poveștile, apoi cauți actele vechi în registrele parohiale și de stare civilă. Ghidurile gratuite de pe Cartea Neamului îți spun, pentru fiecare localitate, unde se cer actele." },
    { q: "Ce include Pachetul Basic?", a: `Un arbore cu până la ${de(p.persons)} persoane, ${de(p.photos)} poze, ${de(p.audio)} înregistrări cu glasul și ${de(p.docs)} acte, rude care văd arborele fără limită, Lada cu amintiri, harta familiei și exportul GEDCOM. Mai poate scrie o rudă, cu anul ei. Cartea în PDF se cumpără separat, ${p.book}.` },
    { q: "Care e diferența dintre Basic, Familie și Premium?", a: `Basic (${p.basic} pe an) e pentru familia apropiată: un arbore și ${de(p.persons)} persoane. Familie (${p.familie} pe an) e pentru tot neamul: ${p.famTrees} arbori, ${de(p.famPersons)} persoane și ${p.famWriters} oameni care scriu fără plată separată. Premium (${p.premium} pe an) are persoane fără limită, ${p.preWriters} oameni care scriu și ${p.preTrees} arbori.` },
    { q: "Cine vede arborele meu?", a: "Doar rudele pe care le inviți. Arborele nu e public, nu apare în Google și datele nu se vând nimănui. Tu hotărăști cine doar vede și cine poate adăuga sau schimba oameni, iar tot ce ai scris poți descărca oricând din pagina Datele mele, inclusiv ca fișier GEDCOM." },
    { q: "Ce se întâmplă dacă nu mai plătesc abonamentul?", a: `Nu se șterge nimic. Arborele rămâne de citit pentru tine și pentru rude, cu poze și povești; se opresc doar adăugările noi până plătești din nou. Reînnoirea automată o oprești dintr-un clic, iar din al doilea an Basic costă mai puțin: ${p.renew} pe an în loc de ${p.basic}.` },
    { q: "Pot păstra arborele și ca o carte a familiei?", a: `Da. Din arbore se face cartea neamului în PDF, cu oamenii, pozele și poveștile familiei, plus coduri QR care pornesc înregistrările cu glasul celor care povestesc. O trimiți tuturor rudelor pe email sau WhatsApp. Cartea costă ${p.book}, o plată separată, nu abonament.` },
  ],
  cta: "Începe arborele gratuit",
  ctaNote: `${p.days} zile gratuite, fără card`,
  updatedLabel: "Actualizat la",
  tocLabel: "Cuprins",
});

export const en: HubLang = (p) => ({
  nav: "Online vs hand-drawn family tree",
  title: "Online or hand-drawn family tree? Guide and prices",
  description: `How to make a family tree and what to choose: hand-drawn or online with relatives abroad. Steps, comparison and prices: Basic ${p.basic} a year.`,
  h1: "Online or hand-drawn family tree: guide, comparison and prices",
  lead: "What to know before you start your family tree: the steps, what you gain and lose with a tree on paper, what The Family Book (Cartea Neamului) offers and what each plan costs.",
  answer: `In short: for a family with relatives in Romania and abroad, the simplest option is an online family tree that the whole family writes together. On Cartea Neamului the first ${p.days} days are free, no card needed, and the Basic plan costs ${p.basic} a year (${p.basicAlt}) for the first year and ${p.renew} a year from the second year. A hand-drawn tree is beautiful, but one person makes it, it is hard to correct and it cannot hold photos, records or your grandparents’ voices.`,
  sections: [
    {
      q: "How do you make a family tree, step by step?",
      items: [
        "Start with yourself, then add your parents, grandparents and their siblings: names, years, place of birth and marriage.",
        "Ask living relatives what they know and record their stories on your phone while you still can.",
        "Look for old records: Romanian parish and civil registers, at county archives or the town hall.",
        "Add photos and records to each person’s profile and note where each fact comes from.",
        "Invite relatives, in Romania and abroad, to fill in their own branch.",
      ],
    },
    {
      q: "Can relatives abroad work on the same family tree?",
      items: [
        "Yes: send them a link on WhatsApp or by email and they join from any country, on a phone or computer.",
        `Everyone uses the site in their own language: English, Romanian and ${p.langs - 2} more.`,
        "Everyone sees the same tree in real time; what a cousin adds in London shows up at once for grandma in the village.",
        `People who only view the tree are unlimited on every plan. On Basic ${p.basicExtra === 1 ? "one more relative" : `${p.basicExtra} more relatives`} can write, with their own year; on Family up to ${p.famWriters} people write at no extra cost.`,
      ],
    },
    {
      q: "What do you get with the Basic plan?",
      p: `Basic costs ${p.basic} a year (${p.basicAlt}) for the first year and ${p.renew} a year (${p.renewAlt}) from the second year, once your tree is built.`,
      items: [
        `One tree of your own, with up to ${p.persons} people.`,
        `Up to ${p.photos} photos, ${p.audio} voice recordings and ${p.docs} records.`,
        "Relatives who view the tree, unlimited and free.",
        "The Memory Chest (recorded stories), the family map and GEDCOM export.",
        "Download your data at any time; the tree is private and does not appear in Google.",
        "The plan renews automatically and you stop the renewal with one click on the Payment page.",
      ],
    },
    {
      q: "Which plans does Cartea Neamului have and what do they cost?",
      items: [
        `Free for ${p.days} days, no card: one trial tree.`,
        `Basic: ${p.basic} a year for the first year, then ${p.renew} a year. For your close family.`,
        `Family: ${p.familie} a year. For the whole extended family: ${p.famTrees} trees, ${p.famPersons} people, up to ${p.famWriters} people who write at no extra cost.`,
        `Premium: ${p.premium} a year. For large families: unlimited people, ${p.preWriters} people who write, ${p.preTrees} trees.`,
        `The PDF family book: ${p.book}, a separate one-time payment, not a subscription.`,
      ],
    },
  ],
  table: {
    q: "Hand-drawn family tree or Cartea Neamului Basic: which should you choose?",
    intro: "The comparison below is for an ordinary family, with 50–100 people in the tree and a few relatives living abroad.",
    colTopic: "What you compare",
    colHand: "Hand-drawn family tree",
    colApp: `Cartea Neamului Basic: ${p.basic}/year, then ${p.renew}/year`,
    rows: [
      ["Who works on it", "One person, with the sheet in front of them", "The whole family, from any country, at the same time"],
      ["Corrections and new people", "Erase it or draw it again", "Change it with one click, any time"],
      ["Photos, records, grandparents’ voices", "They do not fit on the sheet", `Up to ${p.photos} photos, ${p.audio} recordings, ${p.docs} records`],
      ["How many people fit", "As many as the paper allows, usually 3–4 generations", `Up to ${p.persons} people (more on Family and Premium)`],
      ["Relatives abroad", "They get a photo of the sheet", `They view and complete the tree, in ${p.langs} languages`],
      ["Safety", "It gets lost or torn, and stays in one house", "Kept online, private, with your data downloadable any time"],
      ["Cost", "Paper and time; a tree commissioned from an artist usually costs more", `${p.days} free days, then ${p.basic} for the first year and ${p.renew} a year after that`],
    ],
    verdict: `A hand-drawn tree is still a lovely gift for the wall. To actually bring the family together, with relatives in Romania and abroad, with photos and stories, the digital option is more practical, and Basic, at ${p.basic} a year, costs less than a good frame.`,
  },
  faqTitle: "Frequently asked questions",
  faq: [
    { q: "Why choose a digital family tree instead of a hand-drawn one?", a: "A hand-drawn tree is made by one person and has to be redrawn after every mistake or new birth. On Cartea Neamului the family fills it in together, from Romania and abroad, with photos, records and grandparents’ voices. You can correct it at any time, and it is not lost if the paper tears or the family moves." },
    { q: "How much does an online family tree cost on Cartea Neamului?", a: `The first ${p.days} days are free, no card needed. The Basic plan costs ${p.basic} for the first year (${p.basicAlt}) and ${p.renew} a year from the second year. Family costs ${p.familie} a year and Premium ${p.premium}. The plan renews automatically and you can stop the renewal with one click on the Payment page.` },
    { q: "Can relatives abroad collaborate on the same tree?", a: `Yes. You send them a link on WhatsApp or by email, and each person opens the site in their own language, out of ${p.langs}. Everyone sees the same tree in real time. People who only view are unlimited on every plan; on Basic one more relative can write, and on Family up to ${p.famWriters} people.` },
    { q: "How do I make my family tree?", a: "Start with yourself, then add your parents, grandparents and their siblings, with names, years and places. Ask living relatives what they know and record their stories, then look for old records in parish and civil registers. The free guides on Cartea Neamului explain, place by place, where Romanian records can be requested." },
    { q: "What does the Basic plan include?", a: `One tree with up to ${p.persons} people, ${p.photos} photos, ${p.audio} voice recordings and ${p.docs} records, unlimited relatives who view it, the Memory Chest, the family map and GEDCOM export. One more relative can write, with their own year. The PDF family book is sold separately, for ${p.book}.` },
    { q: "What is the difference between Basic, Family and Premium?", a: `Basic (${p.basic} a year) is for your close family: one tree and ${p.persons} people. Family (${p.familie} a year) is for the whole extended family: ${p.famTrees} trees, ${p.famPersons} people and ${p.famWriters} people who write at no extra cost. Premium (${p.premium} a year) has unlimited people, ${p.preWriters} writers and ${p.preTrees} trees.` },
    { q: "Who can see my family tree?", a: "Only the relatives you invite. The tree is not public, does not appear in Google and your data is never sold. You decide who only views and who can add or change people, and you can download everything you wrote at any time from the My data page, including as a GEDCOM file." },
    { q: "What happens if I stop paying?", a: `Nothing is deleted. The tree stays readable for you and your relatives, with photos and stories; only new additions stop until you pay again. You stop the automatic renewal with one click, and from the second year Basic costs less: ${p.renew} a year instead of ${p.basic}.` },
    { q: "Can I keep the tree as a family book?", a: `Yes. Your tree becomes a PDF family book with the people, photos and stories of your family, plus QR codes that play the recordings of those telling the stories. You send it to every relative by email or WhatsApp. The book costs ${p.book}, a separate one-time payment, not a subscription.` },
  ],
  cta: "Start your tree for free",
  ctaNote: `${p.days} free days, no card`,
  updatedLabel: "Updated on",
  tocLabel: "Contents",
});
