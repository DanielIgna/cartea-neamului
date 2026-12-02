import type { Widen } from "../types";
import type { roOferte } from "./ro";

type C = Widen<typeof roOferte>;

/** Ofertele partenerilor, în celelalte limbi. Engleza americană o ia pe cea britanică. */
export const enGBOferte: C = {
  PartnerOffers: {
    label: "Partner offers",
    text: "Now and then, an offer from our partners (services for family and home). We send it ourselves: the partner gets neither your address nor anything from your tree. Optional; your tree works just the same without it.",
    given: "You have received partner offers since {date}.",
    refused: "You said “No” to partner offers on {date}.",
    none: "You don’t receive partner offers.",
    start: "I want partner offers",
    stop: "No more partner offers",
    pending: "Changing…",
    started: "Done, you’ll receive them. We send them ourselves, without sharing your address.",
    stopped: "Done, you won’t receive partner offers any more.",
    unsubAsk: "Stop the partner offers sent by {app}?",
    unsubDone: "Done, you won’t receive partner offers any more. You can turn them back on any time in “My data”.",
  },
};

export const frOferte: C = {
  PartnerOffers: {
    label: "Offres des partenaires",
    text: "De temps en temps, une offre de nos partenaires (services pour la famille et la maison). C’est nous qui l’envoyons : le partenaire ne reçoit ni votre adresse ni rien de votre arbre. Facultatif ; votre arbre fonctionne de la même façon sans.",
    given: "Vous recevez les offres des partenaires depuis le {date}.",
    refused: "Vous avez dit « Non » aux offres des partenaires le {date}.",
    none: "Vous ne recevez pas d’offres des partenaires.",
    start: "Je veux les offres des partenaires",
    stop: "Je ne veux plus d’offres des partenaires",
    pending: "Modification…",
    started: "C’est fait, vous les recevrez. C’est nous qui les envoyons, sans donner votre adresse.",
    stopped: "C’est fait, vous ne recevrez plus d’offres des partenaires.",
    unsubAsk: "Arrêter les offres des partenaires envoyées par {app} ?",
    unsubDone: "C’est fait, vous ne recevrez plus d’offres des partenaires. Vous pouvez les réactiver à tout moment dans « Mes données ».",
  },
};

export const esOferte: C = {
  PartnerOffers: {
    label: "Ofertas de socios",
    text: "De vez en cuando, una oferta de nuestros socios (servicios para la familia y el hogar). La enviamos nosotros: el socio no recibe tu dirección ni nada de tu árbol. Opcional; el árbol funciona igual sin ello.",
    given: "Recibes ofertas de socios desde el {date}.",
    refused: "Dijiste «No» a las ofertas de socios el {date}.",
    none: "No recibes ofertas de socios.",
    start: "Quiero ofertas de socios",
    stop: "No quiero más ofertas de socios",
    pending: "Cambiando…",
    started: "Listo, las recibirás. Las enviamos nosotros, sin dar tu dirección.",
    stopped: "Listo, ya no recibirás ofertas de socios.",
    unsubAsk: "¿Dejar de recibir las ofertas de socios que envía {app}?",
    unsubDone: "Listo, ya no recibirás ofertas de socios. Puedes volver a activarlas cuando quieras en «Mis datos».",
  },
};

export const nlOferte: C = {
  PartnerOffers: {
    label: "Aanbiedingen van partners",
    text: "Af en toe een aanbieding van onze partners (diensten voor gezin en huis). Wij versturen die zelf: de partner krijgt je adres niet en niets uit je stamboom. Vrijwillig; je stamboom werkt ook zonder.",
    given: "Je ontvangt aanbiedingen van partners sinds {date}.",
    refused: "Je zei ‘Nee’ tegen aanbiedingen van partners op {date}.",
    none: "Je ontvangt geen aanbiedingen van partners.",
    start: "Ik wil aanbiedingen van partners",
    stop: "Geen aanbiedingen van partners meer",
    pending: "Wordt gewijzigd…",
    started: "Klaar, je ontvangt ze. Wij versturen ze zelf, zonder je adres te delen.",
    stopped: "Klaar, je ontvangt geen aanbiedingen van partners meer.",
    unsubAsk: "Stoppen met de aanbiedingen van partners die {app} stuurt?",
    unsubDone: "Klaar, je ontvangt geen aanbiedingen van partners meer. Je zet ze altijd weer aan in ‘Mijn gegevens’.",
  },
};

export const deOferte: C = {
  PartnerOffers: {
    label: "Angebote von Partnern",
    text: "Ab und zu ein Angebot unserer Partner (Dienste für Familie und Zuhause). Wir verschicken es selbst: Der Partner bekommt weder deine Adresse noch etwas aus deinem Stammbaum. Freiwillig; dein Stammbaum funktioniert auch ohne.",
    given: "Du bekommst Partnerangebote seit dem {date}.",
    refused: "Du hast am {date} „Nein“ zu Partnerangeboten gesagt.",
    none: "Du bekommst keine Partnerangebote.",
    start: "Ich möchte Partnerangebote",
    stop: "Keine Partnerangebote mehr",
    pending: "Wird geändert…",
    started: "Erledigt, du bekommst sie. Wir verschicken sie selbst, ohne deine Adresse weiterzugeben.",
    stopped: "Erledigt, du bekommst keine Partnerangebote mehr.",
    unsubAsk: "Die Partnerangebote von {app} abbestellen?",
    unsubDone: "Erledigt, du bekommst keine Partnerangebote mehr. Du kannst sie jederzeit unter „Meine Daten“ wieder einschalten.",
  },
};

export const itOferte: C = {
  PartnerOffers: {
    label: "Offerte dei partner",
    text: "Ogni tanto, un’offerta dei nostri partner (servizi per la famiglia e la casa). La mandiamo noi: il partner non riceve il tuo indirizzo né nulla del tuo albero. Facoltativo; l’albero funziona allo stesso modo anche senza.",
    given: "Ricevi le offerte dei partner dal {date}.",
    refused: "Hai detto «No» alle offerte dei partner il {date}.",
    none: "Non ricevi offerte dei partner.",
    start: "Voglio le offerte dei partner",
    stop: "Non voglio più offerte dei partner",
    pending: "Modifica in corso…",
    started: "Fatto, le riceverai. Le mandiamo noi, senza dare il tuo indirizzo.",
    stopped: "Fatto, non riceverai più offerte dei partner.",
    unsubAsk: "Non vuoi più le offerte dei partner mandate da {app}?",
    unsubDone: "Fatto, non riceverai più offerte dei partner. Puoi riattivarle quando vuoi da «I miei dati».",
  },
};

export const huOferte: C = {
  PartnerOffers: {
    label: "Partnerek ajánlatai",
    text: "Időnként egy ajánlat a partnereinktől (szolgáltatások családnak és otthonnak). Mi küldjük: a partner nem kapja meg a címedet, és semmit a családfádból. Nem kötelező; a családfa nélküle is ugyanúgy működik.",
    given: "{date} óta kapod a partnerek ajánlatait.",
    refused: "{date}-n „Nem”-et mondtál a partnerek ajánlataira.",
    none: "Nem kapod a partnerek ajánlatait.",
    start: "Kérem a partnerek ajánlatait",
    stop: "Nem kérem többé a partnerek ajánlatait",
    pending: "Módosítás…",
    started: "Kész, megkapod őket. Mi küldjük, a címed átadása nélkül.",
    stopped: "Kész, többé nem kapod a partnerek ajánlatait.",
    unsubAsk: "Leiratkozol a(z) {app} által küldött partnerajánlatokról?",
    unsubDone: "Kész, többé nem kapod a partnerek ajánlatait. Bármikor visszakapcsolhatod az „Adataim” oldalon.",
  },
};

export const heOferte: C = {
  PartnerOffers: {
    label: "הצעות משותפים",
    text: "מדי פעם, הצעה מהשותפים שלנו (שירותים למשפחה ולבית). אנחנו שולחים אותה: השותף לא מקבל את הכתובת שלכם ושום דבר מהעץ. רשות; העץ עובד אותו דבר גם בלי זה.",
    given: "אתם מקבלים הצעות משותפים מ־{date}.",
    refused: "אמרתם „לא” להצעות השותפים ב־{date}.",
    none: "אתם לא מקבלים הצעות משותפים.",
    start: "אני רוצה הצעות משותפים",
    stop: "לא רוצה יותר הצעות משותפים",
    pending: "משנה…",
    started: "בוצע, תקבלו אותן. אנחנו שולחים אותן בלי למסור את הכתובת שלכם.",
    stopped: "בוצע, לא תקבלו יותר הצעות משותפים.",
    unsubAsk: "להפסיק את הצעות השותפים ש־{app} שולח?",
    unsubDone: "בוצע, לא תקבלו יותר הצעות משותפים. אפשר להפעיל אותן שוב בכל עת ב„הנתונים שלי”.",
  },
};

export const ptOferte: C = {
  PartnerOffers: {
    label: "Ofertas de parceiros",
    text: "De vez em quando, uma oferta dos nossos parceiros (serviços para a família e a casa). Somos nós que a enviamos: o parceiro não recebe o teu endereço nem nada da tua árvore. Opcional; a árvore funciona igual sem isto.",
    given: "Recebes ofertas de parceiros desde {date}.",
    refused: "Disseste “Não” às ofertas de parceiros em {date}.",
    none: "Não recebes ofertas de parceiros.",
    start: "Quero ofertas de parceiros",
    stop: "Não quero mais ofertas de parceiros",
    pending: "A mudar…",
    started: "Pronto, vais recebê-las. Somos nós que as enviamos, sem dar o teu endereço.",
    stopped: "Pronto, já não vais receber ofertas de parceiros.",
    unsubAsk: "Deixar de receber as ofertas de parceiros enviadas por {app}?",
    unsubDone: "Pronto, já não vais receber ofertas de parceiros. Podes voltar a ativá-las quando quiseres em “Os meus dados”.",
  },
};

export const elOferte: C = {
  PartnerOffers: {
    label: "Προσφορές συνεργατών",
    text: "Πότε πότε, μια προσφορά από τους συνεργάτες μας (υπηρεσίες για την οικογένεια και το σπίτι). Τη στέλνουμε εμείς: ο συνεργάτης δεν παίρνει ούτε τη διεύθυνσή σου ούτε τίποτα από το δέντρο. Προαιρετικό· το δέντρο λειτουργεί το ίδιο και χωρίς.",
    given: "Λαμβάνεις προσφορές συνεργατών από {date}.",
    refused: "Είπες «Όχι» στις προσφορές συνεργατών στις {date}.",
    none: "Δεν λαμβάνεις προσφορές συνεργατών.",
    start: "Θέλω προσφορές συνεργατών",
    stop: "Δεν θέλω άλλες προσφορές συνεργατών",
    pending: "Αλλαγή…",
    started: "Έγινε, θα τις λαμβάνεις. Τις στέλνουμε εμείς, χωρίς να δώσουμε τη διεύθυνσή σου.",
    stopped: "Έγινε, δεν θα λαμβάνεις πια προσφορές συνεργατών.",
    unsubAsk: "Να σταματήσουν οι προσφορές συνεργατών από το {app};",
    unsubDone: "Έγινε, δεν θα λαμβάνεις πια προσφορές συνεργατών. Μπορείς να τις ενεργοποιήσεις ξανά όποτε θέλεις στα «Τα δεδομένα μου».",
  },
};

export const svOferte: C = {
  PartnerOffers: {
    label: "Erbjudanden från partner",
    text: "Då och då ett erbjudande från våra partner (tjänster för familj och hem). Vi skickar det själva: partnern får varken din adress eller något ur ditt släktträd. Frivilligt; släktträdet fungerar lika bra utan.",
    given: "Du får partnererbjudanden sedan {date}.",
    refused: "Du sa ”Nej” till partnererbjudanden den {date}.",
    none: "Du får inga partnererbjudanden.",
    start: "Jag vill ha partnererbjudanden",
    stop: "Inga fler partnererbjudanden",
    pending: "Ändrar…",
    started: "Klart, du får dem. Vi skickar dem själva, utan att dela din adress.",
    stopped: "Klart, du får inga fler partnererbjudanden.",
    unsubAsk: "Sluta få partnererbjudanden från {app}?",
    unsubDone: "Klart, du får inga fler partnererbjudanden. Du kan slå på dem igen när som helst under ”Mina uppgifter”.",
  },
};

export const daOferte: C = {
  PartnerOffers: {
    label: "Tilbud fra partnere",
    text: "En gang imellem et tilbud fra vores partnere (tjenester til familie og hjem). Vi sender det selv: partneren får hverken din adresse eller noget fra dit stamtræ. Frivilligt; stamtræet virker lige så godt uden.",
    given: "Du får partnertilbud siden {date}.",
    refused: "Du sagde ”Nej” til partnertilbud den {date}.",
    none: "Du får ikke partnertilbud.",
    start: "Jeg vil have partnertilbud",
    stop: "Ikke flere partnertilbud",
    pending: "Ændrer…",
    started: "Færdig, du får dem. Vi sender dem selv uden at dele din adresse.",
    stopped: "Færdig, du får ikke flere partnertilbud.",
    unsubAsk: "Stop partnertilbuddene fra {app}?",
    unsubDone: "Færdig, du får ikke flere partnertilbud. Du kan slå dem til igen når som helst under ”Mine data”.",
  },
};

export const nbOferte: C = {
  PartnerOffers: {
    label: "Tilbud fra partnere",
    text: "Av og til et tilbud fra partnerne våre (tjenester for familie og hjem). Vi sender det selv: partneren får verken adressen din eller noe fra slektstreet. Frivillig; slektstreet fungerer like godt uten.",
    given: "Du får partnertilbud siden {date}.",
    refused: "Du sa «Nei» til partnertilbud {date}.",
    none: "Du får ikke partnertilbud.",
    start: "Jeg vil ha partnertilbud",
    stop: "Ikke flere partnertilbud",
    pending: "Endrer…",
    started: "Ferdig, du får dem. Vi sender dem selv, uten å dele adressen din.",
    stopped: "Ferdig, du får ikke flere partnertilbud.",
    unsubAsk: "Slutte å få partnertilbud fra {app}?",
    unsubDone: "Ferdig, du får ikke flere partnertilbud. Du kan slå dem på igjen når som helst under «Mine data».",
  },
};

export const ukOferte: C = {
  PartnerOffers: {
    label: "Пропозиції партнерів",
    text: "Час від часу пропозиція від наших партнерів (послуги для родини й дому). Надсилаємо її ми: партнер не отримує ні твоєї адреси, ні нічого з дерева. Необов’язково; дерево працює так само й без цього.",
    given: "Ти отримуєш пропозиції партнерів з {date}.",
    refused: "Ти сказав «Ні» пропозиціям партнерів {date}.",
    none: "Ти не отримуєш пропозицій партнерів.",
    start: "Хочу пропозиції партнерів",
    stop: "Більше не хочу пропозицій партнерів",
    pending: "Змінюємо…",
    started: "Готово, ти їх отримуватимеш. Надсилаємо їх ми, не передаючи твою адресу.",
    stopped: "Готово, пропозицій партнерів більше не буде.",
    unsubAsk: "Більше не отримувати пропозиції партнерів від {app}?",
    unsubDone: "Готово, пропозицій партнерів більше не буде. Увімкнути їх знову можна будь-коли в «Мої дані».",
  },
};

export const srOferte: C = {
  PartnerOffers: {
    label: "Ponude partnera",
    text: "S vremena na vreme ponuda naših partnera (usluge za porodicu i dom). Šaljemo je mi: partner ne dobija ni tvoju adresu ni bilo šta iz stabla. Neobavezno; stablo radi isto i bez toga.",
    given: "Primaš ponude partnera od {date}.",
    refused: "Rekao si „Ne” ponudama partnera {date}.",
    none: "Ne primaš ponude partnera.",
    start: "Želim ponude partnera",
    stop: "Ne želim više ponude partnera",
    pending: "Menja se…",
    started: "Gotovo, primaćeš ih. Šaljemo ih mi, bez davanja tvoje adrese.",
    stopped: "Gotovo, više nećeš primati ponude partnera.",
    unsubAsk: "Prestati da primaš ponude partnera od {app}?",
    unsubDone: "Gotovo, više nećeš primati ponude partnera. Možeš ih ponovo uključiti bilo kada u „Moji podaci”.",
  },
};

export const bgOferte: C = {
  PartnerOffers: {
    label: "Оферти от партньори",
    text: "От време на време оферта от нашите партньори (услуги за семейството и дома). Изпращаме я ние: партньорът не получава нито адреса ти, нито нищо от дървото. По желание; дървото работи и без това.",
    given: "Получаваш оферти от партньори от {date}.",
    refused: "Каза „Не“ на офертите от партньори на {date}.",
    none: "Не получаваш оферти от партньори.",
    start: "Искам оферти от партньори",
    stop: "Не искам повече оферти от партньори",
    pending: "Променя се…",
    started: "Готово, ще ги получаваш. Изпращаме ги ние, без да даваме адреса ти.",
    stopped: "Готово, вече няма да получаваш оферти от партньори.",
    unsubAsk: "Да спрат офертите от партньори, изпращани от {app}?",
    unsubDone: "Готово, вече няма да получаваш оферти от партньори. Можеш да ги включиш отново по всяко време от „Моите данни“.",
  },
};

export const trOferte: C = {
  PartnerOffers: {
    label: "İş ortaklarının teklifleri",
    text: "Arada bir iş ortaklarımızdan bir teklif (aile ve ev için hizmetler). Onu biz göndeririz: iş ortağı ne adresini ne de ağacından bir şey alır. İsteğe bağlı; ağaç onsuz da aynı çalışır.",
    given: "{date} tarihinden beri iş ortaklarının tekliflerini alıyorsun.",
    refused: "{date} tarihinde iş ortaklarının tekliflerine “Hayır” dedin.",
    none: "İş ortaklarının tekliflerini almıyorsun.",
    start: "İş ortaklarının tekliflerini istiyorum",
    stop: "Artık iş ortaklarının tekliflerini istemiyorum",
    pending: "Değiştiriliyor…",
    started: "Tamam, alacaksın. Onları adresini paylaşmadan biz göndeririz.",
    stopped: "Tamam, artık iş ortaklarının tekliflerini almayacaksın.",
    unsubAsk: "{app} tarafından gönderilen iş ortağı tekliflerini durdurmak mı istiyorsun?",
    unsubDone: "Tamam, artık iş ortaklarının tekliflerini almayacaksın. İstediğin zaman “Verilerim” sayfasından yeniden açabilirsin.",
  },
};

