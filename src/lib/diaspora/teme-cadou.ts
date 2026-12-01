import type { Theme } from "./tipuri";

/**
 * Darul de Crăciun pentru cei de acasă, trimis din SUA, Canada, Marea Britanie și Elveția (Daniel, 01.12.2026: „fă și
 * articolele și paginile de legătură cadoul de Crăciun”). Câte o pagină pe țară, scrisă în limbile citite acolo, nu traduse
 * una din alta: fusul orar, vama pentru coletele din afara UE, moneda țării. Prețul nu e scris în text: vine din Admin, în
 * moneda țării (DiasporaPages, GiftHero). Fapte verificabile: darurile între persoane fizice din afara UE sunt scutite de taxe
 * vamale și TVA doar până la 45 € (Regulamentul (CE) nr. 1186/2009 și Directiva 2006/79/CE); România e pe ora UTC+2 iarna.
 */
export const GIFT_THEMES: Theme[] = [
  {
    slug: "cadou-de-craciun-din-america", langs: ["en", "ro"], gift: { country: "statele-unite" },
    name: { ro: "Cadou de Crăciun din America pentru părinții din România", en: "Christmas gift from the US for parents in Romania" },
    description: {
      ro: "Ești în SUA și nu ajungi acasă de Crăciun? Un dar pentru părinții și bunicii din România, fără colet și fără vamă: un an în care adună amintirile familiei.",
      en: "Living in the US and can't fly home for Christmas? A gift for parents and grandparents in Romania, no parcel, no customs: a year of family memories.",
    },
    body: {
      en: [
        { h: "When the flight home costs too much this year", p: [
          "For many Romanian families in New York, Chicago, Los Angeles or Atlanta, December is the month of hard choices: flights to Bucharest or Cluj cost the most right before Christmas, vacation days are few, and the children have school until the last week. So the parents and grandparents in Romania spend the holidays by the phone, waiting for the video call.",
          "Cartea Neamului is a gift you can send from your couch in Ohio or Texas and that arrives the same minute: a year in which your parents build the family tree, put the old photos in it and record, in their own voices, the stories you heard as a child. You keep it all for your children, who were born in America and know Romania mostly from summers.",
        ] },
        { h: "No parcel stuck in customs", p: [
          "A box sent from the United States to Romania takes weeks in December, and because it comes from outside the European Union, gifts between private people are tax-free only up to 45 euros. Above that, your parents may be asked to pay duty and VAT at the post office before they can take the package home.",
          "A digital gift has none of this. You pay by card, get a link and send it on WhatsApp or by email. If you'd like something to hold, print the gift card with your message and a code they scan with a phone, and send it in the Christmas card envelope.",
        ] },
        { h: "Set it up together on the Christmas call", p: [
          "Romania is seven hours ahead of New York, eight ahead of Chicago and ten ahead of Los Angeles. A call at 11 in the morning on the East Coast reaches them at 6 in the evening, after the Christmas Eve meal is ready. Open the link together, help them sign in with their email address and add the first three people: themselves and their parents.",
          "From then on they can work at their own pace. When they invite you to the tree, you see from Chicago every photo and every recording they add, and your children can use the site in English. Write names in both forms, like \"Gheorghe (George) Pop\", so grandparents and grandchildren recognize them.",
        ] },
      ],
      ro: [
        { h: "Când biletul de avion e prea scump anul ăsta", p: [
          "Pentru multe familii de români din New York, Chicago, Los Angeles sau Atlanta, decembrie e luna alegerilor grele: zborurile spre București sau Cluj sunt cele mai scumpe chiar înainte de Crăciun, zilele de concediu sunt puține, iar copiii au școală până în ultima săptămână. Așa că părinții și bunicii din țară petrec sărbătorile lângă telefon, așteptând apelul video.",
          "Cartea Neamului e un dar pe care îl trimiți din Ohio sau Texas și ajunge în același minut: un an în care părinții fac arborele familiei, pun în el pozele vechi și înregistrează, cu vocea lor, poveștile pe care le-ai auzit în copilărie. Le păstrezi pentru copiii tăi, născuți în America, care știu România mai mult din vacanțele de vară.",
        ] },
        { h: "Fără colet blocat la vamă", p: [
          "O cutie trimisă din Statele Unite în România face săptămâni în decembrie, iar fiindcă vine din afara Uniunii Europene, darurile între persoane fizice sunt scutite de taxe doar până la 45 de euro. Peste atât, părinților li se pot cere la poștă taxe vamale și TVA înainte să ia pachetul acasă.",
          "Darul digital n-are nimic din toate astea. Plătești cu cardul, primești o legătură și o trimiți pe WhatsApp sau pe email. Dacă vrei și ceva de ținut în mână, tipărești felicitarea-cadou cu mesajul tău și un cod pe care îl scanează cu telefonul.",
        ] },
        { h: "Îl porniți împreună, la apelul de Crăciun", p: [
          "România e cu șapte ore înaintea New Yorkului, cu opt înaintea Chicagoului și cu zece înaintea Los Angelesului. Un apel la 11 dimineața pe Coasta de Est îi prinde la 6 seara, cu masa de Ajun gata. Deschideți legătura împreună, îi ajuți să intre cu adresa lor de email și adăugați primii trei oameni: ei și părinții lor.",
          "De acolo merg în ritmul lor. Când te invită în arbore, vezi din Chicago fiecare poză și fiecare înregistrare pe care o pun, iar copiii tăi pot folosi site-ul în engleză. Scrieți numele în ambele forme, ca „Gheorghe (George) Pop”, ca să-l recunoască și bunicii, și nepoții.",
        ] },
      ],
    },
    faq: {
      en: [
        { q: "In which currency do I pay from the US?", a: "If you use the site in English from the United States, you see the price and pay in US dollars, by card. In Romanian, the price is in lei; your bank converts it." },
        { q: "Does the gift renew by itself?", a: "No. A gifted year is paid once and nothing renews or is charged later. After the year, the person who received it decides whether to continue." },
        { q: "Can I buy it now and give it later?", a: "Yes. The gift link does not expire, so you can buy it in December and send it whenever you're ready. It can be received once, by one account." },
      ],
      ro: [
        { q: "În ce monedă plătesc din SUA?", a: "Dacă folosești site-ul în engleză din Statele Unite, vezi prețul și plătești în dolari, cu cardul. În română prețul e în lei, iar banca ta face schimbul." },
        { q: "Se reînnoiește darul singur?", a: "Nu. Anul dăruit se plătește o singură dată și nu se reînnoiește, nu se mai ia nimic de pe card. După un an, cel care l-a primit hotărăște dacă merge mai departe." },
        { q: "Pot să-l cumpăr acum și să-l dau mai târziu?", a: "Da. Legătura darului nu expiră: îl cumperi în decembrie și îl trimiți când vrei. Se poate primi o singură dată, într-un singur cont." },
      ],
    },
    records: [],
    related: ["statele-unite"],
  },
  {
    slug: "cadou-de-craciun-din-canada", langs: ["en", "fr", "ro"], gift: { country: "canada" },
    name: { ro: "Cadou de Crăciun din Canada pentru părinții din România", en: "Christmas gift from Canada for parents in Romania", fr: "Cadeau de Noël du Canada pour les parents en Roumanie" },
    description: {
      ro: "Ești în Canada și nu ajungi acasă de sărbători? Un dar pentru părinții și bunicii din România, plătit în dolari canadieni, fără colet și fără vamă.",
      en: "In Canada and not flying home for the holidays? A gift for parents and grandparents in Romania, paid in Canadian dollars, with no parcel and no customs.",
      fr: "Au Canada pour les fêtes ? Un cadeau pour vos parents et grands-parents en Roumanie, payé en dollars canadiens, sans colis ni douane.",
    },
    body: {
      en: [
        { h: "From Toronto, Montreal or Calgary to a village in Romania", p: [
          "Romanians have been coming to Canada for more than a century, from the Bukovina families who founded Boian, Alberta, in 1898 to the engineers and nurses who settled in Toronto, Montreal and Calgary after 2000. Many have parents and grandparents still in Romania, and December is when the distance feels longest.",
          "Cartea Neamului is a gift that crosses the ocean in a second: a year in which your parents build the family tree, add the old photographs and record, in their own voices, the stories of their villages. Everything stays private, for the family, and becomes something your children born in Canada can read in English or French.",
        ] },
        { h: "Why not a parcel this year", p: [
          "A package from Canada to Romania can take weeks before Christmas, and because it comes from outside the European Union, gifts between private people are free of duty and VAT only up to 45 euros. Above that, your parents may have to pay at the post office before they can take it home.",
          "The digital gift avoids all of it: you pay by card, receive a link right away and send it on WhatsApp or by email. If you want something for the envelope, print the gift card with your message and a code they scan with their phone.",
        ] },
        { h: "Time the Christmas call well", p: [
          "Romania is seven hours ahead of Toronto and Montreal, nine ahead of Calgary and Edmonton and ten ahead of Vancouver. A call at 10 in the morning in Ontario reaches them at 5 in the afternoon, before the Christmas Eve meal. Open the link together, help them sign in with their email and add the first people: themselves and their parents.",
          "Ask them to invite you to the tree, and you'll see from Canada every photo and recording they add. Children who prefer English or French use the site in their language and see the same tree as their grandparents.",
        ] },
      ],
      fr: [
        { h: "De Montréal ou de Québec jusqu'au village en Roumanie", p: [
          "Les Roumains arrivent au Canada depuis plus d'un siècle, des familles de Bucovine qui ont fondé Boian, en Alberta, en 1898, jusqu'aux ingénieurs, infirmières et étudiants installés à Montréal, Laval et Québec après 2000. Beaucoup ont encore leurs parents et grands-parents en Roumanie, et c'est en décembre que la distance pèse le plus.",
          "Cartea Neamului est un cadeau qui traverse l'océan en une seconde : une année pendant laquelle vos parents construisent l'arbre de la famille, y ajoutent les vieilles photos et enregistrent, avec leur propre voix, les histoires de leur village. Tout reste privé, pour la famille, et vos enfants nés au Québec peuvent le lire en français.",
        ] },
        { h: "Pourquoi pas un colis cette année", p: [
          "Un colis du Canada vers la Roumanie peut mettre des semaines avant Noël et, comme il vient de l'extérieur de l'Union européenne, les cadeaux entre particuliers ne sont exonérés de droits et de TVA que jusqu'à 45 euros. Au-delà, vos parents peuvent devoir payer au bureau de poste avant de repartir avec le paquet.",
          "Le cadeau numérique évite tout cela : vous payez par carte, vous recevez aussitôt un lien et vous l'envoyez par WhatsApp ou par courriel. Pour glisser quelque chose dans l'enveloppe, imprimez la carte-cadeau avec votre message et un code à scanner avec le téléphone.",
        ] },
        { h: "Choisir la bonne heure pour l'appel de Noël", p: [
          "La Roumanie a sept heures d'avance sur Montréal et Québec. Un appel à 10 h le matin vous fait arriver chez eux à 17 h, avant le repas du réveillon. Ouvrez le lien ensemble, aidez-les à se connecter avec leur adresse courriel et ajoutez les premières personnes : eux-mêmes et leurs parents.",
          "Demandez-leur ensuite de vous inviter dans l'arbre : depuis le Canada, vous verrez chaque photo et chaque enregistrement qu'ils ajoutent. Écrivez les prénoms sous les deux formes, comme « Ioan (Jean) Rusu », pour que grands-parents et petits-enfants s'y retrouvent.",
        ] },
      ],
      ro: [
        { h: "De la Toronto, Montréal sau Calgary până în satul de acasă", p: [
          "Românii vin în Canada de peste o sută de ani, de la familiile din Bucovina care au întemeiat Boian, în Alberta, în 1898, până la inginerii, asistentele și studenții așezați la Toronto, Montréal și Calgary după 2000. Mulți au părinții și bunicii tot în România, iar în decembrie distanța se simte cel mai tare.",
          "Cartea Neamului e un dar care trece oceanul într-o secundă: un an în care părinții fac arborele familiei, pun pozele vechi și înregistrează, cu vocea lor, poveștile satului. Totul rămâne privat, pentru familie, iar copiii tăi născuți în Canada îl pot citi în engleză sau în franceză.",
        ] },
        { h: "De ce nu un colet anul ăsta", p: [
          "Un pachet din Canada în România poate face săptămâni înainte de Crăciun, iar fiindcă vine din afara Uniunii Europene, darurile între persoane fizice sunt scutite de taxe vamale și TVA doar până la 45 de euro. Peste atât, părinții pot fi puși să plătească la poștă înainte să ia pachetul.",
          "Darul digital ocolește toate astea: plătești cu cardul, primești imediat o legătură și o trimiți pe WhatsApp sau pe email. Pentru plic, tipărești felicitarea-cadou cu mesajul tău și un cod pe care îl scanează cu telefonul.",
        ] },
        { h: "Alege bine ora apelului de Crăciun", p: [
          "România e cu șapte ore înaintea Torontoului și Montréalului, cu nouă înaintea Calgaryului și Edmontonului și cu zece înaintea Vancouverului. Un apel la 10 dimineața în Ontario îi prinde la 5 după-amiaza, înainte de masa de Ajun. Deschideți legătura împreună, îi ajuți să intre cu emailul lor și adăugați primii oameni: ei și părinții lor.",
          "Roagă-i apoi să te invite în arbore și vei vedea din Canada fiecare poză și fiecare înregistrare. Copiii care preferă engleza sau franceza folosesc site-ul în limba lor și văd același arbore ca bunicii.",
        ] },
      ],
    },
    faq: {
      en: [
        { q: "Do I pay in Canadian dollars?", a: "Yes, if you use the site in English or French from Canada: you see the price and pay in Canadian dollars, by card. In Romanian, the price is in lei." },
        { q: "Does the gift renew by itself?", a: "No. A gifted year is paid once and nothing is charged later. After the year, the person who received it decides whether to continue." },
        { q: "Can my parents use it in Romanian while I use English or French?", a: "Yes. Each person picks the language of the site; everyone sees the same family tree." },
      ],
      fr: [
        { q: "Est-ce que je paie en dollars canadiens ?", a: "Oui, si vous utilisez le site en français ou en anglais depuis le Canada : vous voyez le prix et vous payez en dollars canadiens, par carte. En roumain, le prix est en lei." },
        { q: "Le cadeau se renouvelle-t-il tout seul ?", a: "Non. L'année offerte se paie une seule fois et rien n'est prélevé ensuite. Au bout d'un an, la personne qui l'a reçue décide si elle continue." },
        { q: "Mes parents peuvent-ils l'utiliser en roumain et moi en français ?", a: "Oui. Chacun choisit la langue du site ; tout le monde voit le même arbre de famille." },
      ],
      ro: [
        { q: "Plătesc în dolari canadieni?", a: "Da, dacă folosești site-ul în engleză sau franceză din Canada: vezi prețul și plătești în dolari canadieni, cu cardul. În română prețul e în lei." },
        { q: "Se reînnoiește darul singur?", a: "Nu. Anul dăruit se plătește o singură dată și nu se mai ia nimic după. După un an, cel care l-a primit hotărăște dacă merge mai departe." },
        { q: "Părinții pot folosi site-ul în română, iar eu în engleză sau franceză?", a: "Da. Fiecare își alege limba site-ului; toți văd același arbore al familiei." },
      ],
    },
    records: [],
    related: ["canada"],
  },
  {
    slug: "cadou-de-craciun-din-marea-britanie", langs: ["en", "ro"], gift: { country: "marea-britanie" },
    name: { ro: "Cadou de Crăciun din Anglia pentru părinții din România", en: "Christmas gift from the UK for parents in Romania" },
    description: {
      ro: "Lucrezi în Marea Britanie și nu ajungi acasă de Crăciun? Un dar pentru părinții și bunicii din România, plătit în lire, fără colet și fără vamă.",
      en: "Working in the UK and not going home for Christmas? A gift for parents and grandparents in Romania, paid in pounds, with no parcel and no customs.",
    },
    body: {
      en: [
        { h: "Two hours apart, a whole Christmas away", p: [
          "Romanians have become one of the largest communities from the European Union in the United Kingdom, most of them arriving after 2014, when the last work restrictions ended. In London, Birmingham, Manchester or Leicester, December often means working through the holidays in care homes, warehouses, hospitals or on building sites, while parents and grandparents wait at home in Romania.",
          "Cartea Neamului is a gift that gets there in a second: a year in which your parents build the family tree, add the photos from the old albums and record, in their own voices, the stories of their village. You keep it all for your children, who are growing up between two languages.",
        ] },
        { h: "Parcels and customs since Brexit", p: [
          "Since 2021, a parcel from Great Britain to Romania comes from outside the European Union. Gifts between private people are free of duty and VAT only up to 45 euros; above that, your parents may be asked to pay at the post office, and the customs paperwork slows everything down in December.",
          "The digital gift skips all of this. You pay by card in pounds, receive a link straight away and send it on WhatsApp or by email. For the Christmas card, print the gift card with your message and a code they scan with a phone.",
        ] },
        { h: "Setting it up on the call", p: [
          "Romania is only two hours ahead of the UK, so a call at 4 in the afternoon in London is 6 in the evening at home, when everyone is around the table. Open the link together, help them sign in with their email address and add the first three people: themselves and their parents.",
          "After that they go at their own pace, and when they invite you to the tree you see every photo and recording from England. Children who prefer English use the site in English and see the same tree as their grandparents.",
        ] },
      ],
      ro: [
        { h: "Două ore distanță, un Crăciun întreg departe", p: [
          "Românii au ajuns una dintre cele mai mari comunități din Uniunea Europeană în Marea Britanie, cei mai mulți veniți după 2014, când s-au ridicat ultimele restricții de muncă. La Londra, Birmingham, Manchester sau Leicester, decembrie înseamnă adesea muncă și în zilele de sărbătoare, în cămine de bătrâni, depozite, spitale sau pe șantiere, în timp ce părinții și bunicii așteaptă acasă.",
          "Cartea Neamului e un dar care ajunge într-o secundă: un an în care părinții fac arborele familiei, pun pozele din albumele vechi și înregistrează, cu vocea lor, poveștile satului. Le păstrezi pentru copiii tăi, care cresc între două limbi.",
        ] },
        { h: "Colete și vamă după Brexit", p: [
          "Din 2021, un colet din Marea Britanie în România vine din afara Uniunii Europene. Darurile între persoane fizice sunt scutite de taxe vamale și TVA doar până la 45 de euro; peste atât, părinților li se pot cere bani la poștă, iar actele de vamă întârzie totul în decembrie.",
          "Darul digital sare peste toate astea. Plătești cu cardul în lire, primești imediat o legătură și o trimiți pe WhatsApp sau pe email. Pentru felicitare, tipărești cardul-cadou cu mesajul tău și un cod pe care îl scanează cu telefonul.",
        ] },
        { h: "Îl porniți la apelul de sărbători", p: [
          "România e doar cu două ore înaintea Angliei: un apel la 4 după-amiaza la Londra îi prinde acasă la 6 seara, cu toată lumea la masă. Deschideți legătura împreună, îi ajuți să intre cu adresa lor de email și adăugați primii trei oameni: ei și părinții lor.",
          "Apoi merg în ritmul lor, iar când te invită în arbore vezi din Anglia fiecare poză și fiecare înregistrare. Copiii care preferă engleza folosesc site-ul în engleză și văd același arbore ca bunicii.",
        ] },
      ],
    },
    faq: {
      en: [
        { q: "Do I pay in pounds?", a: "Yes, if you use the site in English from the UK: you see the price and pay in pounds sterling, by card. In Romanian, the price is in lei." },
        { q: "Does the gift renew by itself?", a: "No. A gifted year is paid once and nothing is charged later. After the year, the person who received it decides whether to continue." },
        { q: "Can I buy it now and give it on Christmas Day?", a: "Yes. The gift link does not expire, so you can buy it today and send it on the day. It can be received once, by one account." },
      ],
      ro: [
        { q: "Plătesc în lire?", a: "Da, dacă folosești site-ul în engleză din Marea Britanie: vezi prețul și plătești în lire sterline, cu cardul. În română prețul e în lei." },
        { q: "Se reînnoiește darul singur?", a: "Nu. Anul dăruit se plătește o singură dată și nu se mai ia nimic după. După un an, cel care l-a primit hotărăște dacă merge mai departe." },
        { q: "Pot să-l cumpăr acum și să-l dau în ziua de Crăciun?", a: "Da. Legătura darului nu expiră: îl cumperi azi și îl trimiți în ziua cea mare. Se poate primi o singură dată, într-un singur cont." },
      ],
    },
    records: [],
    related: ["marea-britanie"],
  },
  {
    slug: "cadou-de-craciun-din-elvetia", langs: ["de", "fr", "ro", "en"], gift: { country: "elvetia" },
    name: {
      ro: "Cadou de Crăciun din Elveția pentru părinții din România", de: "Weihnachtsgeschenk aus der Schweiz für Eltern in Rumänien",
      fr: "Cadeau de Noël de Suisse pour les parents en Roumanie", en: "Christmas gift from Switzerland for parents in Romania",
    },
    description: {
      ro: "Ești în Elveția și nu ajungi acasă de sărbători? Un dar pentru părinții și bunicii din România, plătit în franci, fără colet și fără vamă.",
      de: "In der Schweiz und an Weihnachten nicht in Rumänien? Ein Geschenk für Eltern und Großeltern, in Franken bezahlt, ohne Paket und ohne Zoll.",
      fr: "En Suisse et pas en Roumanie pour les fêtes ? Un cadeau pour les parents et grands-parents restés au pays, payé en francs, sans colis ni douane.",
      en: "In Switzerland and not going home for the holidays? A gift for parents and grandparents in Romania, paid in Swiss francs, with no parcel and no customs.",
    },
    body: {
      de: [
        { h: "Von Zürich, Genf oder Basel ins Dorf in Rumänien", p: [
          "Viele Rumäninnen und Rumänen arbeiten in der Schweiz in Spitälern, in der Pflege, auf dem Bau, in der Gastronomie, in Banken oder in der Forschung, von Zürich und Basel bis Genf und Lausanne. Die Eltern und Großeltern sind oft in Rumänien geblieben, und gerade im Dezember, wenn die Schichten lang sind, ist die Reise nach Hause nicht immer möglich.",
          "Cartea Neamului ist ein Geschenk, das in einer Sekunde ankommt: ein Jahr, in dem Ihre Eltern den Stammbaum der Familie anlegen, die alten Fotos hinzufügen und mit ihrer eigenen Stimme die Geschichten aus ihrem Dorf aufnehmen. Alles bleibt privat, für die Familie, und Ihre Kinder, die in der Schweiz aufwachsen, können es auf Deutsch oder Französisch lesen.",
        ] },
        { h: "Warum dieses Jahr kein Paket", p: [
          "Die Schweiz gehört nicht zur Europäischen Union. Geschenke zwischen Privatpersonen sind bei der Einfuhr nach Rumänien nur bis 45 Euro zoll- und mehrwertsteuerfrei; darüber können Ihre Eltern bei der Post zur Kasse gebeten werden, und vor Weihnachten dauert alles länger.",
          "Das digitale Geschenk umgeht das alles: Sie zahlen mit Karte in Franken, erhalten sofort einen Link und schicken ihn per WhatsApp oder E-Mail. Für den Briefumschlag drucken Sie die Geschenkkarte mit Ihrer Nachricht und einem Code aus, den man mit dem Handy scannt.",
        ] },
        { h: "Gemeinsam beim Weihnachtsanruf einrichten", p: [
          "Rumänien ist der Schweiz eine Stunde voraus. Ein Anruf um 17 Uhr in Zürich erreicht sie um 18 Uhr, wenn alle am Tisch sitzen. Öffnen Sie den Link gemeinsam, helfen Sie ihnen bei der Anmeldung mit ihrer E-Mail-Adresse und tragen Sie die ersten Personen ein: sie selbst und ihre Eltern.",
          "Wenn sie Sie danach in den Stammbaum einladen, sehen Sie von der Schweiz aus jedes Foto und jede Aufnahme. Schreiben Sie die Vornamen in beiden Formen, etwa „Ioan (Johann) Popa“, damit Großeltern und Enkel sie wiedererkennen.",
        ] },
      ],
      fr: [
        { h: "De Genève, Lausanne ou Zurich jusqu'au village en Roumanie", p: [
          "Beaucoup de Roumains travaillent en Suisse, dans les hôpitaux, les soins, la construction, l'hôtellerie, la banque ou la recherche, de Genève et Lausanne jusqu'à Zurich et Bâle. Leurs parents et grands-parents sont souvent restés en Roumanie, et en décembre, avec les horaires chargés, le voyage n'est pas toujours possible.",
          "Cartea Neamului est un cadeau qui arrive en une seconde : une année pendant laquelle vos parents construisent l'arbre de la famille, ajoutent les vieilles photos et enregistrent, avec leur propre voix, les histoires de leur village. Tout reste privé, et vos enfants qui grandissent en Suisse romande peuvent le lire en français.",
        ] },
        { h: "Pourquoi pas un colis cette année", p: [
          "La Suisse ne fait pas partie de l'Union européenne. Les cadeaux entre particuliers envoyés en Roumanie ne sont exonérés de droits et de TVA que jusqu'à 45 euros ; au-delà, vos parents peuvent devoir payer au bureau de poste, et avant Noël tout prend plus de temps.",
          "Le cadeau numérique évite tout cela : vous payez par carte en francs, vous recevez aussitôt un lien et vous l'envoyez par WhatsApp ou par e-mail. Pour l'enveloppe, imprimez la carte-cadeau avec votre message et un code à scanner avec le téléphone.",
        ] },
        { h: "L'installer ensemble pendant l'appel de Noël", p: [
          "La Roumanie a une heure d'avance sur la Suisse : un appel à 17 h à Genève leur arrive à 18 h, quand tout le monde est à table. Ouvrez le lien ensemble, aidez-les à se connecter avec leur adresse e-mail et ajoutez les premières personnes : eux-mêmes et leurs parents.",
          "Quand ils vous invitent ensuite dans l'arbre, vous voyez depuis la Suisse chaque photo et chaque enregistrement qu'ils ajoutent. Chacun choisit la langue du site, et tout le monde voit le même arbre.",
        ] },
      ],
      ro: [
        { h: "De la Zürich, Geneva sau Basel până în satul de acasă", p: [
          "Mulți români lucrează în Elveția, în spitale, în îngrijire, în construcții, în hoteluri și restaurante, în bănci sau în cercetare, de la Zürich și Basel până la Geneva și Lausanne. Părinții și bunicii au rămas adesea în România, iar în decembrie, cu turele lungi, drumul acasă nu e mereu cu putință.",
          "Cartea Neamului e un dar care ajunge într-o secundă: un an în care părinții fac arborele familiei, pun pozele vechi și înregistrează, cu vocea lor, poveștile satului. Totul rămâne privat, pentru familie, iar copiii tăi care cresc în Elveția îl pot citi în germană sau în franceză.",
        ] },
        { h: "De ce nu un colet anul ăsta", p: [
          "Elveția nu e în Uniunea Europeană. Darurile între persoane fizice trimise în România sunt scutite de taxe vamale și TVA doar până la 45 de euro; peste atât, părinților li se pot cere bani la poștă, iar înainte de Crăciun totul merge mai greu.",
          "Darul digital ocolește toate astea: plătești cu cardul în franci, primești imediat o legătură și o trimiți pe WhatsApp sau pe email. Pentru plic, tipărești felicitarea-cadou cu mesajul tău și un cod pe care îl scanează cu telefonul.",
        ] },
        { h: "Îl porniți împreună, la apelul de Crăciun", p: [
          "România e doar cu o oră înaintea Elveției: un apel la 5 după-amiaza la Zürich îi prinde la 6 seara, cu toată lumea la masă. Deschideți legătura împreună, îi ajuți să intre cu adresa lor de email și adăugați primii oameni: ei și părinții lor.",
          "Când te invită apoi în arbore, vezi din Elveția fiecare poză și fiecare înregistrare. Scrieți prenumele în ambele forme, ca „Ioan (Johann) Popa”, ca să le recunoască și bunicii, și nepoții.",
        ] },
      ],
      en: [
        { h: "From Zurich, Geneva or Basel to a village in Romania", p: [
          "Many Romanians work in Switzerland, in hospitals, care homes, construction, hotels and restaurants, banks or research, from Zurich and Basel to Geneva and Lausanne. Their parents and grandparents have often stayed in Romania, and in December, with long shifts, the trip home is not always possible.",
          "Cartea Neamului is a gift that arrives in a second: a year in which your parents build the family tree, add the old photos and record, in their own voices, the stories of their village. It all stays private, for the family, and your children growing up in Switzerland can read it in German, French or English.",
        ] },
        { h: "Why not a parcel this year", p: [
          "Switzerland is not in the European Union. Gifts between private people sent to Romania are free of duty and VAT only up to 45 euros; above that, your parents may be asked to pay at the post office, and before Christmas everything is slower.",
          "The digital gift avoids all of this: you pay by card in Swiss francs, get a link straight away and send it on WhatsApp or by email. For the envelope, print the gift card with your message and a code they scan with a phone.",
        ] },
        { h: "Set it up together on the Christmas call", p: [
          "Romania is just one hour ahead of Switzerland: a call at 5 pm in Zurich reaches them at 6 pm, when everyone is at the table. Open the link together, help them sign in with their email address and add the first people: themselves and their parents.",
          "When they invite you to the tree, you see from Switzerland every photo and recording they add. Everyone picks the language of the site and sees the same family tree.",
        ] },
      ],
    },
    faq: {
      de: [
        { q: "Zahle ich in Franken?", a: "Ja, wenn Sie die Seite auf Deutsch, Französisch oder Englisch aus der Schweiz nutzen: Sie sehen den Preis und zahlen in Schweizer Franken, mit Karte. Auf Rumänisch ist der Preis in Lei." },
        { q: "Verlängert sich das Geschenk von selbst?", a: "Nein. Das geschenkte Jahr wird einmal bezahlt, danach wird nichts mehr abgebucht. Nach einem Jahr entscheidet die beschenkte Person, ob sie weitermacht." },
        { q: "Können meine Eltern die Seite auf Rumänisch nutzen und ich auf Deutsch?", a: "Ja. Jede Person wählt ihre Sprache; alle sehen denselben Stammbaum." },
      ],
      fr: [
        { q: "Est-ce que je paie en francs ?", a: "Oui, si vous utilisez le site en français, en allemand ou en anglais depuis la Suisse : vous voyez le prix et vous payez en francs suisses, par carte. En roumain, le prix est en lei." },
        { q: "Le cadeau se renouvelle-t-il tout seul ?", a: "Non. L'année offerte se paie une seule fois et rien n'est prélevé ensuite. Au bout d'un an, la personne qui l'a reçue décide si elle continue." },
        { q: "Mes parents peuvent-ils l'utiliser en roumain et moi en français ?", a: "Oui. Chacun choisit la langue du site ; tout le monde voit le même arbre." },
      ],
      ro: [
        { q: "Plătesc în franci?", a: "Da, dacă folosești site-ul în germană, franceză sau engleză din Elveția: vezi prețul și plătești în franci elvețieni, cu cardul. În română prețul e în lei." },
        { q: "Se reînnoiește darul singur?", a: "Nu. Anul dăruit se plătește o singură dată și nu se mai ia nimic după. După un an, cel care l-a primit hotărăște dacă merge mai departe." },
        { q: "Părinții pot folosi site-ul în română, iar eu în germană?", a: "Da. Fiecare își alege limba; toți văd același arbore." },
      ],
      en: [
        { q: "Do I pay in Swiss francs?", a: "Yes, if you use the site in English, German or French from Switzerland: you see the price and pay in Swiss francs, by card. In Romanian, the price is in lei." },
        { q: "Does the gift renew by itself?", a: "No. A gifted year is paid once and nothing is charged later. After the year, the person who received it decides whether to continue." },
        { q: "Can my parents use Romanian while I use German or English?", a: "Yes. Everyone picks the language of the site and sees the same family tree." },
      ],
    },
    records: [],
    related: ["elvetia"],
  },
];

/** Pagina de dar a unei țări (după slug-ul paginii țării), dacă are una. */
export const giftThemeOf = (countrySlug: string) => GIFT_THEMES.find((t) => t.gift?.country === countrySlug) ?? null;
