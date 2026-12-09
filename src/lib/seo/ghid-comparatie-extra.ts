/**
 * Două întrebări în plus pentru ghid și pentru prima pagină, în toate limbile site-ului (Daniel, 09.12.2026, „full închis”):
 * cum păstrezi pozele vechi, actele și poveștile și cum dăruiești un arbore la nuntă sau la o aniversare. Fără prețuri.
 */
export type Qa = { q: string; a: string };

export const EXTRA_FAQ: Record<string, Qa[]> = {
  ro: [
    { q: "Cum păstrez pozele vechi, actele și poveștile familiei?", a: "Fotografiezi pozele vechi și actele de stare civilă cu telefonul și le pui la profilul fiecărui om, cu anul și locul. Poveștile le scrii sau le înregistrezi cu vocea bunicilor. Totul stă privat, doar pentru rudele invitate, și se descarcă oricând." },
    { q: "Pot dărui un arbore genealogic la nuntă sau la o aniversare?", a: "Da. Poți dărui un an Basic cuiva drag, cu un card de printat sau trimis pe WhatsApp, iar mirii pot oferi invitaților Pachetul de nuntă: fiecare familie de nuntași primește un cod pentru un an, pe un cartonaș cu QR pus pe masă." },
  ],
  en: [
    { q: "How do I keep old photos, records and family stories?", a: "Photograph old pictures and civil records with your phone and add them to each person’s profile, with the year and place. Write the stories down or record them in your grandparents’ voices. Everything stays private, only for invited relatives, and can be downloaded at any time." },
    { q: "Can I give a family tree as a wedding or anniversary gift?", a: "Yes. You can give someone a Basic year, with a card to print or send on WhatsApp, and a couple can give their guests the Wedding package: each guest family gets a code for one year on a card with a QR code placed on the table." },
  ],
  fr: [
    { q: "Comment garder les vieilles photos, les actes et les histoires de famille ?", a: "Vous photographiez les vieilles photos et les actes d’état civil avec votre téléphone et vous les ajoutez au profil de chaque personne, avec l’année et le lieu. Les histoires s’écrivent ou s’enregistrent avec la voix des grands-parents. Tout reste privé, pour les proches invités, et se télécharge à tout moment." },
    { q: "Peut-on offrir un arbre généalogique pour un mariage ou un anniversaire ?", a: "Oui. Vous pouvez offrir une année Basic à un proche, avec une carte à imprimer ou à envoyer sur WhatsApp, et les mariés peuvent offrir à leurs invités le Pack mariage : chaque famille invitée reçoit un code pour un an, sur un carton avec QR posé sur la table." },
  ],
  es: [
    { q: "¿Cómo guardo las fotos antiguas, las actas y las historias de la familia?", a: "Fotografías las fotos antiguas y las actas del registro civil con el móvil y las añades al perfil de cada persona, con el año y el lugar. Las historias se escriben o se graban con la voz de los abuelos. Todo es privado, solo para los familiares invitados, y se descarga cuando quieras." },
    { q: "¿Puedo regalar un árbol genealógico en una boda o un aniversario?", a: "Sí. Puedes regalar un año Basic a alguien querido, con una tarjeta para imprimir o enviar por WhatsApp, y los novios pueden regalar a sus invitados el Pack de boda: cada familia invitada recibe un código para un año, en una tarjeta con QR sobre la mesa." },
  ],
  it: [
    { q: "Come conservo le foto vecchie, gli atti e le storie di famiglia?", a: "Fotografi con il telefono le foto vecchie e gli atti di stato civile e li aggiungi al profilo di ogni persona, con anno e luogo. Le storie si scrivono o si registrano con la voce dei nonni. Tutto resta privato, solo per i parenti invitati, e si scarica in ogni momento." },
    { q: "Posso regalare un albero genealogico a un matrimonio o a un anniversario?", a: "Sì. Puoi regalare un anno Basic a una persona cara, con un biglietto da stampare o da mandare su WhatsApp, e gli sposi possono regalare agli invitati il Pacchetto matrimonio: ogni famiglia invitata riceve un codice per un anno, su un cartoncino con QR sul tavolo." },
  ],
  de: [
    { q: "Wie bewahre ich alte Fotos, Urkunden und Familiengeschichten auf?", a: "Sie fotografieren alte Bilder und Standesamtsurkunden mit dem Handy und fügen sie dem Profil jeder Person hinzu, mit Jahr und Ort. Geschichten schreiben Sie auf oder nehmen sie mit der Stimme der Großeltern auf. Alles bleibt privat, nur für eingeladene Verwandte, und lässt sich jederzeit herunterladen." },
    { q: "Kann ich einen Stammbaum zur Hochzeit oder zum Jubiläum schenken?", a: "Ja. Sie können einem lieben Menschen ein Basic-Jahr schenken, mit einer Karte zum Ausdrucken oder per WhatsApp, und ein Brautpaar kann seinen Gästen das Hochzeitspaket schenken: Jede eingeladene Familie bekommt einen Code für ein Jahr, auf einem Kärtchen mit QR-Code am Tisch." },
  ],
  nl: [
    { q: "Hoe bewaar ik oude foto’s, akten en familieverhalen?", a: "Je fotografeert oude foto’s en akten van de burgerlijke stand met je telefoon en voegt ze toe aan het profiel van elke persoon, met jaar en plaats. Verhalen schrijf je op of neem je op met de stem van je grootouders. Alles blijft privé, alleen voor uitgenodigde familie, en is altijd te downloaden." },
    { q: "Kan ik een stamboom cadeau geven bij een bruiloft of jubileum?", a: "Ja. Je kunt iemand een jaar Basic geven, met een kaart om te printen of via WhatsApp te sturen, en een bruidspaar kan zijn gasten het Bruiloftspakket geven: elke gastfamilie krijgt een code voor een jaar, op een kaartje met QR-code op tafel." },
  ],
  pt: [
    { q: "Como guardo fotos antigas, certidões e histórias da família?", a: "Fotografas com o telemóvel as fotos antigas e as certidões do registo civil e juntas-as ao perfil de cada pessoa, com o ano e o lugar. As histórias escrevem-se ou gravam-se com a voz dos avós. Tudo fica privado, só para os familiares convidados, e pode ser descarregado a qualquer momento." },
    { q: "Posso oferecer uma árvore genealógica num casamento ou aniversário?", a: "Sim. Podes oferecer um ano Basic a alguém querido, com um cartão para imprimir ou enviar pelo WhatsApp, e os noivos podem oferecer aos convidados o Pacote de casamento: cada família convidada recebe um código para um ano, num cartão com QR na mesa." },
  ],
  hu: [
    { q: "Hogyan őrizzem meg a régi fotókat, iratokat és családi történeteket?", a: "A régi fotókat és anyakönyvi iratokat lefényképezed a telefonoddal, és minden ember adatlapjához csatolod, évvel és hellyel. A történeteket leírod, vagy felveszed a nagyszülők hangján. Minden privát marad, csak a meghívott rokonoknak, és bármikor letölthető." },
    { q: "Ajándékozhatok családfát esküvőre vagy évfordulóra?", a: "Igen. Ajándékozhatsz egy Basic évet egy szerettednek, nyomtatható vagy WhatsAppon küldhető kártyával, a jegyespár pedig az Esküvői csomagot adhatja a vendégeknek: minden vendégcsalád egy évre szóló kódot kap, egy QR-kódos kártyán az asztalon." },
  ],
  he: [
    { q: "איך שומרים תמונות ישנות, מסמכים וסיפורי משפחה?", a: "מצלמים בטלפון את התמונות הישנות ואת תעודות הרישום האזרחי ומוסיפים אותן לפרופיל של כל אדם, עם השנה והמקום. את הסיפורים כותבים או מקליטים בקולם של סבא וסבתא. הכול נשאר פרטי, רק לקרובים המוזמנים, ואפשר להוריד הכול בכל רגע." },
    { q: "אפשר לתת עץ משפחה במתנה לחתונה או ליום נישואין?", a: "כן. אפשר להעניק שנת Basic לאדם יקר, עם כרטיס להדפסה או לשליחה בוואטסאפ, וזוג מתחתן יכול לתת לאורחים את חבילת החתונה: כל משפחה מוזמנת מקבלת קוד לשנה אחת, על כרטיס עם קוד QR שמונח על השולחן." },
  ],
  el: [
    { q: "Πώς κρατάω παλιές φωτογραφίες, έγγραφα και οικογενειακές ιστορίες;", a: "Φωτογραφίζεις με το κινητό τις παλιές φωτογραφίες και τα ληξιαρχικά έγγραφα και τα προσθέτεις στο προφίλ κάθε προσώπου, με τη χρονιά και τον τόπο. Τις ιστορίες τις γράφεις ή τις ηχογραφείς με τη φωνή του παππού και της γιαγιάς. Όλα μένουν ιδιωτικά, μόνο για τους καλεσμένους συγγενείς, και κατεβαίνουν οποτεδήποτε." },
    { q: "Μπορώ να χαρίσω γενεαλογικό δέντρο σε γάμο ή επέτειο;", a: "Ναι. Μπορείς να χαρίσεις έναν χρόνο Basic σε κάποιον αγαπημένο, με κάρτα για εκτύπωση ή για αποστολή στο WhatsApp, και το ζευγάρι μπορεί να δώσει στους καλεσμένους το Πακέτο γάμου: κάθε οικογένεια καλεσμένων παίρνει κωδικό για έναν χρόνο, σε καρτελάκι με QR στο τραπέζι." },
  ],
  sv: [
    { q: "Hur sparar jag gamla foton, handlingar och familjeberättelser?", a: "Du fotograferar gamla bilder och folkbokföringshandlingar med mobilen och lägger dem på varje persons profil, med år och plats. Berättelserna skriver du ner eller spelar in med far- och morföräldrarnas röst. Allt är privat, bara för inbjudna släktingar, och kan laddas ner när som helst." },
    { q: "Kan jag ge ett släktträd i present till bröllop eller jubileum?", a: "Ja. Du kan ge någon ett år Basic, med ett kort att skriva ut eller skicka på WhatsApp, och ett brudpar kan ge sina gäster Bröllopspaketet: varje gästfamilj får en kod för ett år, på ett kort med QR-kod på bordet." },
  ],
  da: [
    { q: "Hvordan gemmer jeg gamle fotos, dokumenter og familiehistorier?", a: "Du fotograferer gamle billeder og kirkebogsattester med mobilen og lægger dem på hver persons profil, med år og sted. Historierne skriver du ned eller optager med bedsteforældrenes stemme. Alt er privat, kun for inviterede slægtninge, og kan downloades når som helst." },
    { q: "Kan jeg give et stamtræ i gave til bryllup eller jubilæum?", a: "Ja. Du kan give én, du holder af, et år Basic med et kort til print eller WhatsApp, og et brudepar kan give gæsterne Bryllupspakken: hver gæstefamilie får en kode til et år på et kort med QR-kode på bordet." },
  ],
  nb: [
    { q: "Hvordan tar jeg vare på gamle bilder, dokumenter og familiehistorier?", a: "Du fotograferer gamle bilder og attester fra folkeregisteret med mobilen og legger dem på profilen til hver person, med år og sted. Historiene skriver du ned eller tar opp med besteforeldrenes stemme. Alt er privat, bare for inviterte slektninger, og kan lastes ned når som helst." },
    { q: "Kan jeg gi et slektstre i gave til bryllup eller jubileum?", a: "Ja. Du kan gi noen et år Basic, med et kort til utskrift eller WhatsApp, og et brudepar kan gi gjestene Bryllupspakken: hver gjestefamilie får en kode for ett år, på et kort med QR-kode på bordet." },
  ],
  uk: [
    { q: "Як зберегти старі фото, документи й родинні історії?", a: "Ви фотографуєте телефоном старі знімки та документи РАЦС і додаєте їх до профілю кожної людини, з роком і місцем. Історії записуєте текстом або голосом бабусі й дідуся. Усе лишається приватним, лише для запрошених родичів, і завантажується будь-коли." },
    { q: "Чи можна подарувати родовід на весілля або річницю?", a: "Так. Можна подарувати рік Basic близькій людині, з карткою для друку чи надсилання у WhatsApp, а молодята можуть подарувати гостям Весільний пакет: кожна родина гостей отримує код на рік на картці з QR-кодом на столі." },
  ],
  sr: [
    { q: "Kako da sačuvam stare fotografije, dokumenta i porodične priče?", a: "Stare fotografije i matična dokumenta fotografišete telefonom i dodajete ih na profil svake osobe, sa godinom i mestom. Priče zapisujete ili snimate glasom bake i deke. Sve ostaje privatno, samo za pozvane rođake, i može se preuzeti u svakom trenutku." },
    { q: "Mogu li da poklonim porodično stablo za venčanje ili godišnjicu?", a: "Da. Možete pokloniti godinu Basic dragoj osobi, uz karticu za štampu ili slanje preko WhatsAppa, a mladenci mogu gostima pokloniti Svadbeni paket: svaka porodica gostiju dobija kod za godinu dana, na kartici sa QR kodom na stolu." },
  ],
  bg: [
    { q: "Как да запазя стари снимки, документи и семейни истории?", a: "Снимате с телефона старите снимки и актовете за гражданско състояние и ги добавяте към профила на всеки човек, с година и място. Историите записвате с текст или с гласа на баба и дядо. Всичко остава лично, само за поканените роднини, и се изтегля по всяко време." },
    { q: "Мога ли да подаря родословно дърво за сватба или годишнина?", a: "Да. Можете да подарите година Basic на близък човек, с картичка за печат или за изпращане по WhatsApp, а младоженците могат да подарят на гостите Сватбения пакет: всяко семейство гости получава код за една година на картичка с QR код на масата." },
  ],
  tr: [
    { q: "Eski fotoğrafları, belgeleri ve aile hikâyelerini nasıl saklarım?", a: "Eski fotoğrafları ve nüfus kayıtlarını telefonla çekip her kişinin profiline yılı ve yeriyle eklersiniz. Hikâyeleri yazar ya da büyükanne ve büyükbabanın sesiyle kaydedersiniz. Her şey gizli kalır, yalnızca davet edilen akrabalar görür ve istediğiniz zaman indirilebilir." },
    { q: "Düğün ya da yıl dönümü için soy ağacı hediye edebilir miyim?", a: "Evet. Sevdiğiniz birine kartla bir yıllık Basic hediye edebilirsiniz; kart yazdırılır ya da WhatsApp’tan gönderilir. Gelin ve damat da konuklara Düğün paketini verebilir: her konuk aile, masadaki QR kodlu bir kartta bir yıllık bir kod alır." },
  ],
};
