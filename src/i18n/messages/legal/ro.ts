/**
 * Paginile legale: Politica de confidențialitate (/confidentialitate) și Termenii (/termeni). Textul în română e cel oficial;
 * celelalte limbi sunt traduceri ca oamenii să înțeleagă (nota de sus, `LegalNote`, spune asta).
 *
 * Fiecare secțiune are `h` (titlul) și, în ordine: `p…` (paragrafe), `l…` (rânduri de listă, adunate într-o listă) și `beta`
 * (doar cât site-ul e în probă). Etichetele din texte: <b>, <mail> (adresa de contact), <terms>, <privacy>, <data>,
 * <dataPartners>, <partners>, <pm> (propmanage.ro), <anspdcp>, <code>. Valorile: {name}, {address}, {cui}, {regCom} și {euid} ale firmei care
 * răspunde de date, {email}, {phone} (telefonul și WhatsApp-ul, din src/lib/contact.ts), {minAge}, {consent} (textul bifei pentru parteneri, din `Partners.checkbox`).
 * Când se schimbă ceva important, se schimbă și data din src/lib/legal.ts.
 */
import type { Widen } from "../types";

export const roLegal = {
  Legal: {
    updated: "Ultima schimbare: {date}",
    contactTitle: "Contact",
    contactLine: "{name}, cu sediul în {address} (CUI {cui}, Nr. Reg. Com. {regCom}, EUID {euid}). Email: <mail>{email}</mail>. Telefon și WhatsApp: {phone}.",
    Privacy: {
      metaTitle: "Politica de confidențialitate",
      metaDescription: "Ce date păstrăm în arborele familiei, de ce, cine le vede și cum le descarci sau le ștergi. Fără reclame; contul se poate șterge oricând.",
      label: "Politica de confidențialitate",
      title: "Cum avem grijă de datele familiei tale",
      sections: {
        intro: {
          p1: "Cartea Neamului e un loc în care familiile își construiesc împreună arborele, își păstrează amintirile și își fac cartea neamului în PDF. Aici scrie, pe scurt și fără cuvinte grele, ce date păstrăm, de ce, cine le vede și cum le descarci sau le ștergi. Pe scurt: arborii sunt privați, tu alegi cine îți vede amintirile, nu vindem nimic și nu facem reclame. Partenerului nostru, PropManage, îi dăm doar adresa ta de email și doar dacă bifezi asta. Dacă ceri contul gratuit PropManage și bifezi acordul pentru el, îi dăm și numele tău.",
        },
        controller: {
          h: "Cine răspunde de date",
          p1: "De datele din Cartea Neamului răspunde, ca operator după Regulamentul general privind protecția datelor (Regulamentul UE 2016/679, „GDPR”), <b>{name}</b>, cu sediul în {address} (CUI {cui}, Nr. Reg. Com. {regCom}, EUID {euid}). Pentru orice întrebare sau cerere despre datele tale ne scrii la <mail>{email}</mail>. Tot el răspunde și de cererile trimise din pagina partenerilor pentru design tematic: Irene’s World Interior Design Studio și Cartea Neamului sunt două mărci ale aceluiași operator. Datele ajung la Irene’s World doar dacă bifezi asta în formular, iar la specialiștii care lucrează la amenajare doar după ce începe un proiect.",
          beta: "Acum, Cartea Neamului e în probă: o folosesc doar familia și prietenii apropiați, ca să ne spună ce merge și ce nu. Și în probă, datele voastre sunt păstrate și păzite cum scrie aici.",
        },
        data: {
          h: "Ce date păstrăm",
          l1: "<b>Contul:</b> numele, adresa de email și parola (păstrată doar ca amprentă criptată, pe care nici noi n-o putem citi). Dacă intri cu Google, identificatorul contului Google și poza lui de profil. Pentru siguranța contului, sesiunile în care ești conectat, cu adresa IP și felul browserului.",
          l2: "<b>Arborii:</b> ce scrii tu și rudele tale despre oameni: nume, date și locuri de naștere și de deces, unde locuiesc cei în viață, ocupația, biografia, notele, pozele, actele scanate și legăturile de rudenie. Ținem minte și cine a făcut fiecare schimbare, ca greșelile să se poată îndrepta.",
          l3: "<b>Lada cu amintiri și autobiografia:</b> amintirile scrise sau spuse cu glasul (înregistrări audio), pozele lor, întrebările lăsate de rude și răspunsurile. Când o rudă înregistrează „la bunici” poveștile cuiva fără cont, păstrăm și acordul lui, uneori cu glasul lui.",
          l4: "<b>Credința:</b> ce scrii în capitolul „Credința” arată convingerile tale religioase. Legea le socotește date dintr-o categorie specială (art. 9 GDPR), așa că le păstrăm doar cu acordul tău explicit, pe care ți-l cerem chiar acolo, înainte de primul răspuns.",
          l5: "<b>Mesajele</b> pe care și le scriu rudele între ele.",
          l6: "<b>„Ești deja într-un arbore?”:</b> numele și data nașterii pe care le scrii ca să-ți găsești fișa. După căutare păstrăm doar numele de familie căutat și dacă s-a găsit ceva, ca să limităm căutările (așa nimeni nu poate ghici data nașterii cuiva încercând zi după zi).",
          l7: "<b>„Din aceleași locuri”:</b> doar dacă proprietarul arborelui o pornește, satele strămoșilor decedați, numele lor de familie și anii, ca să-și găsească neamurile alte familii cu rădăcini în aceleași sate. Păstrăm și cererile de legătură și răspunsurile la ele.",
          l8: "<b>Cât folosești site-ul</b>, doar dacă spui „Bine” la întrebarea pe care ți-o punem o singură dată: pe zile, cât timp ai stat în fiecare parte a site-ului (de pildă „Arborele · Copac” sau „Harta neamului”), de câte ori ai deschis-o și cât din timp a fost pe telefon sau în aplicația de pe telefon. Numărăm doar timpul în care pagina e în față și faci ceva în ea. Nu păstrăm adresa paginii, ce scrii sau pe ce apeși.",
          l9: "<b>Beneficii de la parteneri</b>, doar dacă bifezi asta (la crearea contului sau în „Datele mele”): fiecare „da” și fiecare „nu”, cu data, versiunea textului bifat, limba și locul de unde ai ales.",
          l10: "<b>Casa bătrânească:</b> ce scrii despre casa familiei pe pagina unei persoane (adresa sau satul, cine a construit-o, anul, poze și povestea ei). O vede doar cine alegi tu, ca la amintiri.",
          l13: "<b>Pozele propuse pentru prima pagină</b>, doar dacă alegi tu să propui una din albumul familiei: o copie a pozei, rândul scris sub ea, cine a propus-o, când, în ce limbă și versiunea acordului bifat. Cât timp nu e aprobată, o vedem doar noi.",
          l14: "<b>Când ne scrii</b> din pagina Contact: numele, adresa de email (ca să-ți putem răspunde) și mesajul. Nu le păstrăm în site: pleacă direct în căsuța noastră de email. Dacă ne scrii pe WhatsApp, vedem numărul tău de telefon, numele tău din WhatsApp și ce ne scrii.",
          l15: "<b>Plățile și darurile:</b> ce ai plătit, cât, când și ce plan ai ales (fără datele cardului, pe care nu le vedem), acordul tău pentru începerea imediată, anul dăruit (numele celui care îl primește și biletul tău, dacă le scrii), zilele în plus primite când aduci o rudă care plătește și emailurile prin care îți amintim că se termină anul. Ținem minte și până când ai Păstrarea arborelui. Când activezi un card cadou cumpărat dintr-un magazin partener, ținem minte codul cardului, ziua activării și contul pe care l-ai pus; magazinul nu primește datele tale. Ca să oprim ghicirea codurilor, pe pagina de activare păstrăm doar o amprentă a adresei IP (nu adresa), cel mult o zi. Dacă primești cardul pe telefon, de la magazin, ținem minte numele și biletul scrise de magazin pe card (dacă le scrie) și pe ce cale l-a trimis; numărul tău de telefon sau emailul nu ajung la noi, mesajul pleacă din telefonul magazinului. Dacă ajungi pe site din afișul unui magazin partener (legătura /r/…), ținem minte 60 de zile, într-un cookie (<code>cn-recomandat</code>), doar codul magazinului, iar dacă îți faci cont în acest timp, contul e trecut pe acel magazin, pentru comisionul lui.",
          l15b: "<b>Abonamentul:</b> dacă plătești cu reînnoire automată, ținem minte identificatorul clientului și al abonamentului din Stripe, perioada (lunar, trimestrial, anual), suma următoarei plăți, dacă reînnoirea e pornită și când ți-am trimis emailul de dinainte de plată. Cardul îl păstrează Stripe, nu noi, doar ca să facă reînnoirile; îl poți schimba din pagina Plată, iar după ce oprești reînnoirea nu se mai ia nimic de pe el.",
          l16: "<b>Siguranța contului:</b> dacă pornești verificarea în 2 pași, cheia aplicației de coduri și codurile de rezervă (criptate). Pentru fiecare încercare de intrare (reușită sau cu parola ori codul greșit): emailul scris, adresa IP, felul browserului și orașul aproximativ după adresa IP, ca să oprim pe cine încearcă să ghicească parole și să te anunțăm pe email când intri de pe un telefon sau calculator nou. De aceea ținem minte și o amprentă a fiecărui dispozitiv pe care ai intrat. Le păstrăm 90 de zile (dispozitivele, cât ai contul); temeiul e interesul nostru legitim de a păzi conturile (art. 6 alin. 1 lit. f). Dacă e pornită căsuța „nu sunt robot” de la contul nou, ea vine de la Cloudflare (SUA), care vede adresa IP și browserul doar ca să deosebească oamenii de roboți.",
          l17: "<b>Vizitele, numărate anonim:</b> la fiecare pagină deschisă, browserul ne spune adresa paginii (la arbori și la celelalte pagini private, doar începutul ei, fără nume sau coduri), site-ul din care ai venit, eticheta de campanie din link, dacă există, lățimea ecranului și limba paginii; serverul adaugă ora, țara, regiunea (la noi, județul) și orașul aproximativ după adresa IP și felul dispozitivului. Adresa IP n-o păstrăm: din ea și din browser facem o amprentă scurtă, amestecată cu un cod care se schimbă și se șterge în fiecare zi, așa că a doua zi nu mai poate fi legată de tine. Nu folosim cookie-uri pentru asta, nu ținem nimic în browserul tău și nu folosim alte firme. Dacă ai pornit „Do Not Track” sau „Global Privacy Control” în browser, nu te numărăm deloc. Le păstrăm 13 luni. Când îți faci cont, pornești un arbore, apeși un buton de început (de pildă „Începe arborele”) sau plătești, notăm separat, fără nicio legătură cu contul tău, doar de unde venise vizita: sursa, campania și prima pagină. Așa știm ce pagini îi ajută pe oameni, fără să știm cine sunt. La fel, fără cookie-uri și fără legătură cu tine, numărăm ce produse și servicii se văd, unde apar, când se începe o plată, clicurile spre studiourile partenere și ce se caută în site (textul căutat, fără diacritice, cifre lungi sau adrese); rândurile se șterg după 90 de zile, iar totalurile pe zi după 13 luni.",
          l18: "<b>Sfaturile pe email</b>, doar dacă spui „Da” la întrebarea pe care ți-o punem o singură dată sau din „Datele mele”: alegerea ta, cu data și versiunea textului, și ce emailuri din șir ți-am trimis (4–5 emailuri în primele trei săptămâni). Te dezabonezi dintr-un clic din orice email sau din „Datele mele”.",
          l19: "<b>Invitațiile:</b> codul legăturii tale personale de invitație, de câte ori a fost deschisă (doar numărul, pe zile, fără cine a deschis-o) și, dacă ți-ai făcut cont printr-o invitație, cine te-a invitat, când și dacă ați primit zilele gratuite. Cine te-a invitat vede în „Invitațiile mele” doar prenumele tău și stadiul invitației. Ca nimeni să nu se poată invita singur, la contul nou comparăm adresa de email, telefonul sau calculatorul (după semnul <code>cn_dispozitiv</code>) și adresa IP cu cele ale celui care invită; din verificare păstrăm doar motivul, dacă invitația nu se socotește. Veștile din cont („Ai primit 7 zile gratuite…”) le păstrăm până îți ștergi contul.",
          l20: "<b>Emailurile din zilele gratuite:</b> când a plecat fiecare (cel mult 6, din ziua 1 până în ziua 14), dacă a fost deschis (o poză mică din email) și dacă ai apăsat pe un buton din el; codul tău de reducere, dacă l-ai primit, și dacă l-ai folosit. Le ținem cât ai contul și nu le dăm nimănui.",
          l20b: "<b>Emailurile de după zilele gratuite și ofertele partenerilor:</b> ce amintire sau campanie de sezon ți-am trimis și când, codul tău de reducere, dacă l-ai primit, și alegerea ta pentru ofertele partenerilor (da sau nu, cu data). Le ținem cât ai contul și nu le dăm nimănui.",
          lsursa: "<b>De unde ai venit, la crearea contului:</b> dacă ai ales „Accept” la cookie-urile de analiză, prima și ultima sursă din care ai venit în cele 30 de zile dinainte (eticheta linkului, de pildă „?src=…” sau „utm_…”, ori site-ul din care ai apăsat, cum ar fi facebook.com sau Google), pagina pe care ai intrat, felul dispozitivului (telefon sau calculator) și țara după adresa IP (doar codul țării; adresa IP n-o păstrăm). Fără acord nu păstrăm nimic din acestea. Păstrăm, dacă îl dai, răspunsul tău la întrebarea opțională „De unde ai aflat de noi?” și, dacă ți-ai făcut contul prin legătura de invitație a cuiva, faptul că ai venit printr-o recomandare. Le vede doar administratorul site-ului, le păstrăm cât ai contul și se șterg odată cu el.",
          l11: "<b>În browserul tău</b>, pe lângă cookie-urile de la capătul paginii, câteva alegeri ținute doar pe telefonul sau calculatorul tău, ca să nu le faci de fiecare dată: spițele pe care ai ales să le vezi, ce ai ales ultima dată în „Istoria umanității”, „Genealogii vechi” și „Libertatea de a crede”, fișele pe care le-ai marcat că nu sunt dubluri, dacă ai ascuns cardul de instalare a aplicației și dacă ai văzut deja cardul partenerului de după descărcarea cărții. Dacă ai spus „Bine” la măsurarea timpului, și ultimul minut numărat, cel mult o oră, ca să ajungă la noi și când închizi pagina în grabă.",
          l12: "<b>Jurnalele tehnice</b> ale serverului (adresa IP, pagina cerută, ora), păstrate pentru scurt timp, ca să putem repara erorile.",
        },
        why: {
          h: "De ce și pe ce temei",
          l1: "Ca să meargă ce ne ceri: contul, arborii, lada cu amintiri, mesajele și cartea. Temeiul e contractul dintre noi, adică acești <terms>Termeni</terms> (art. 6 alin. 1 lit. b GDPR).",
          l2: "Ca să păzim conturile și arborii: sesiunile, jurnalul schimbărilor și limitarea căutărilor. Temeiul e interesul nostru legitim de a ține site-ul în siguranță (art. 6 alin. 1 lit. f).",
          l3: "Ca să vedem ce folosesc oamenii și ce trebuie îmbunătățit: cifrele despre conturi și arbori din panoul de administrare, fără ce scrieți. Temeiul e interesul nostru legitim de a face site-ul mai bun (art. 6 alin. 1 lit. f).",
          l8: "Ca să știm ce pagini sunt de folos, de unde vin oamenii și ce campanii merg: vizitele numărate anonim, fără cookie-uri. Temeiul e interesul nostru legitim de a face site-ul mai bun și de a-l face cunoscut (art. 6 alin. 1 lit. f); te poți opune pornind „Do Not Track” sau „Global Privacy Control” în browser.",
          l4: "Pentru rudele în viață pe care le treci în arbore, temeiul e interesul legitim al familiei de a-și păstra istoria, cu grijă: arborii sunt privați, iar cei în viață se văd doar în arborele lor, niciodată la alte familii. Oricine e trecut într-un arbore poate cere să-i îndreptăm sau să-i ștergem datele.",
          l5: "Pe baza acordului tău, pe care îl poți retrage oricând: capitolul „Credința” (art. 9 alin. 2 lit. a), poveștile înregistrate „la bunici”, „Din aceleași locuri”, cât folosești site-ul, beneficiile de la parteneri și pozele propuse pentru prima pagină (art. 6 alin. 1 lit. a). Retragerea nu schimbă ce s-a făcut înainte cu acordul dat.",
          l6: "Ca să-ți răspundem când ne scrii (din pagina Contact, pe email sau pe WhatsApp). Temeiul e interesul nostru legitim de a răspunde celor care ne caută (art. 6 alin. 1 lit. f) sau, când ne scrii despre contul tău, contractul dintre noi (lit. b).",
          l7: "Ca să respectăm legea: facturile, evidența contabilă și dovada acordului tău pentru începerea imediată a conținutului digital. Temeiul e obligația legală (art. 6 alin. 1 lit. c GDPR).",
          l9: "Ca să-ți trimitem sfaturi pe email în primele săptămâni: doar pe baza acordului tău (art. 6 alin. 1 lit. a GDPR), pe care îl retragi oricând, dintr-un clic. Emailurile pleacă prin Resend.",
          l10: "Ca să te ajutăm în zilele gratuite: din ce faci în cont (câte persoane ai trecut, câte rude ai invitat, câte poze și amintiri ai pus, când ai intrat ultima oară) socotim un scor simplu, după reguli scrise de noi, fără decizii automate și fără să-l legăm de vizitele anonime. Îl vedem doar noi, în panoul de administrare; un mesaj pe baza lui îți trimitem doar dacă ai spus „Da” la sfaturile pe email. Temeiul e interesul nostru legitim de a-ți arăta cum să folosești ce ai început (art. 6 alin. 1 lit. f); te poți opune oricând, scriindu-ne.",
          l11: "Ca să dăm zilele gratuite din invitații: contractul dintre noi (art. 6 alin. 1 lit. b GDPR). Verificările ca nimeni să nu se invite singur: interesul nostru legitim de a preveni abuzurile (art. 6 alin. 1 lit. f).",
          l12: "Ca să-ți trimitem cele câteva emailuri din zilele gratuite (bun venit, sfaturi, planurile, sfârșitul zilelor gratuite, o reducere și o ultimă reamintire) și să vedem care sunt de folos. Temeiul e interesul nostru legitim de a le scrie celor care și-au făcut cont despre serviciul început (art. 6 alin. 1 lit. f GDPR; art. 12 alin. 2 din Legea 506/2004). Îți spunem asta la crearea contului, iar fiecare email are dezabonare dintr-un clic; după ea nu mai primești niciunul. Emailurile pleacă prin Resend, iar codul de reducere se face în Stripe.",
          l12b: "Ca să-ți scriem și după zilele gratuite, cel mult o dată la două săptămâni: amintiri că arborele te așteaptă și campanii de sezon (Crăciun, Anul Nou, 1 Iunie și altele), uneori cu un cod de reducere doar pentru tine. Temeiul e același interes legitim, pentru servicii asemănătoare celui început (art. 6 alin. 1 lit. f GDPR; art. 12 alin. 2 din Legea 506/2004); dezabonarea din oricare dintre ele le oprește pe toate.",
          l12c: "Ca să-ți trimitem oferte de la partenerii noștri, doar dacă ai ales asta separat în „Datele mele” (art. 6 alin. 1 lit. a GDPR). Le trimitem noi: partenerul nu primește adresa ta de email și nimic din arbore. Retragi acordul oricând, din „Datele mele” sau din legătura din email.",
          lsursa: "Ca să știm din ce postări, grupuri și campanii vin conturile noi: cookie-urile de analiză și sursa pusă pe cont, doar cu acordul tău (art. 6 alin. 1 lit. a GDPR), pe care ți-l retragi oricând din alegerea de la secțiunea „Cookie-uri”; răspunsul la „De unde ai aflat de noi?” îl dai doar dacă vrei. Contul făcut prin legătura de invitație a cuiva îl notăm ca recomandare pe temeiul interesului nostru legitim de a ține evidența invitațiilor (art. 6 alin. 1 lit. f).",
        },
        who: {
          h: "Cine vede datele",
          l1: "<b>Arborii sunt privați.</b> Îi văd doar membrii pe care îi invită proprietarul sau pe care îi primește după o cerere. Fiecare are un rol: vizitatorul doar vede, contributorul adaugă, editorul îndreaptă, proprietarul hotărăște cine intră.",
          l2: "<b>Cei în viață</b> se văd doar în arborele lor. Nu apar la „Din aceleași locuri” și nici la alte familii. Singurul care își poate găsi fișa din afara arborelui e chiar omul, cu numele și data nașterii lui întreagă; atunci proprietarul arborelui hotărăște dacă îl primește, iar până atunci cel care caută nu află nici măcar ce arbore e.",
          l3: "<b>Amintirile</b> le vede doar cine alege cel care le scrie: doar el (ciornă), cel care a întrebat, familia apropiată până la un grad de rudenie sau tot arborele. În Cartea neamului intră doar cele bifate pentru carte.",
          l4: "<b>Mesajele</b> le văd doar cei doi care și le scriu.",
          l7: "<b>Pozele de pe prima pagină</b> le vede oricine deschide site-ul: sunt pozele alese de noi și cele propuse de voi, după ce le aprobăm. Pe cele propuse de tine le poți retrage oricând, din „Filmul vieții” de pe pagina ta din arbore; atunci ies de pe prima pagină și copia lor se șterge.",
          l5: "<b>Noi</b> vedem în panoul de administrare doar ce ne trebuie ca să ținem site-ul în picioare: liste și cifre despre conturi (nume, email, când și de pe ce fel de dispozitiv au intrat), despre arbori (nume, câte persoane și fișiere au), la fiecare cont cât a adăugat (câte persoane, amintiri, poze, invitații și mesaje) și, la cei care au spus „Bine”, cât timp stau în fiecare parte a site-ului. Mai vedem istoricul schimbărilor din fișele arborilor (cine a schimbat, ce nume, date sau locuri și când), ca să putem anula o ștergere sau o greșeală și să oprim pe cineva care strică un arbore, și pozele propuse pentru prima pagină, ca să le aprobăm. Tot acolo putem ține o notă scurtă despre cont, de pildă că are primul an gratuit. Amintirile și mesajele nu le citim, iar din capitolul „Credința” nu numărăm nimic; ne uităm la ele doar dacă ne ceri tu ajutorul sau dacă ne obligă legea.",
          l6: "Nu vindem date, nu facem reclame și nu le dăm nimănui altcuiva în afară de furnizorii de mai jos, de partenerul PropManage (doar emailul celor care au bifat, cum scrie mai jos) și de autorități, când legea ne obligă. Pentru contul gratuit PropManage, doar dacă bifezi, primește și numele tău.",
          l8: "<b>Contabilul nostru</b> și <b>ANAF</b> (autoritatea fiscală din România) văd doar datele de pe facturi: numele, emailul, ce ai plătit, cât și când, cum cere legea fiscală.",
        },
        vendors: {
          h: "Furnizorii care ne ajută",
          p1: "Lucrăm cu câțiva furnizori, care prelucrează datele doar ca să meargă site-ul, după contracte care îi obligă să le păzească:",
          l1: "<b>Vercel Inc.</b> (SUA) găzduiește site-ul. Aplicația rulează pe serverele lor din Frankfurt (Germania, UE), lângă baza de date; paginile ajung la tine prin rețeaua lor, care poate trece și prin alte țări, ca să se încarce repede.",
          l2: "<b>Neon</b> (Databricks Inc., SUA) păstrează baza de date, pozele, actele și înregistrările, într-un centru de date din Frankfurt (Germania, UE).",
          l3: "<b>Google</b>, doar dacă alegi „Continuă cu Google”, îți confirmă identitatea la intrare.",
          l4: "<b>OpenStreetMap</b> (Fundația OpenStreetMap, Marea Britanie) dă bucățile de hartă din „Harta neamului”. Browserul tău le cere direct de la ei, așa că ei văd adresa IP de la care le ceri.",
          l5: "<b>FormSubmit</b> (formsubmit.co, SUA) ne aduce pe email mesajele din pagina Contact doar ca rezervă, când emailul prin Resend nu merge. <b>WhatsApp</b> (WhatsApp Ireland Ltd., din grupul Meta), doar dacă alegi să ne scrii acolo, după propriile lor reguli de confidențialitate. <b>Stripe</b> (Stripe Payments Europe Ltd., Irlanda), doar dacă plătești ceva, primește plata cu cardul pe pagina lui; noi nu vedem datele cardului, ci doar ce s-a plătit, cât și când (păstrate pentru contabilitate cât cere legea).",
          l6: "<b>Resend</b> (Resend Inc., SUA) trimite emailurile site-ului: ne aduce mesajele din pagina Contact și cererile „Vreau un test ADN” (numele, emailul, ce ai scris și, la ADN, telefonul și orașul) și îți trimite confirmarea că le-am primit, confirmarea plății, legătura pentru o parolă nouă și aducerea aminte, cu 14 zile înainte, că se termină anul plătit; primește doar adresa ta de email și textul mesajului.",
          p2: "Vercel, Neon, Google, Stripe și Resend lucrează după contracte de prelucrare a datelor; pentru transferurile în afara Uniunii Europene se sprijină pe cadrul UE–SUA privind protecția datelor, acolo unde sunt certificați, și pe clauzele contractuale standard aprobate de Comisia Europeană. FormSubmit nu are un astfel de contract cu noi: mesajul tău trece prin serverele lui din SUA doar ca să ajungă la noi, pentru că ne-ai cerut să ți-l trimitem; dacă nu vrei asta, scrie-ne direct la <mail>{email}</mail>.",
        },
        partner: {
          h: "Partenerul nostru, PropManage",
          p1: "PropManage (<pm>propmanage.ro</pm>) e o platformă pentru proprietarii de locuințe și e partenerul Cartea Neamului. Îl găsești doar în pagina <partners>Parteneri</partners>; în arbore, în amintiri, în cronologie, pe hartă și în carte nu sunt reclame.",
          l1: "<b>Ce primește:</b> doar adresa ta de email, și doar dacă ai bifat „{consent}”. Bifa e separată, nu e bifată de la sine și nimic din site nu depinde de ea. PropManage nu primește niciodată nimic despre arborele tău, despre oamenii din el, despre rudele pe care le-ai invitat, despre sate, amintiri, poze sau glas. Rudele invitate și oamenii din arbore nu primesc niciodată mesaje de la PropManage.",
          l2: "<b>Temeiul:</b> acordul tău (art. 6 alin. 1 lit. a GDPR). Din momentul în care primește adresa, PropManage răspunde de ea ca operator separat, după propria lui politică de confidențialitate, și o folosește doar ca să-ți trimită din când în când beneficii pentru casa ta.",
          l3: "<b>Cât timp:</b> cât timp acordul tău e dat. Lista pe care o primește PropManage o facem din nou de fiecare dată din acordurile de acum, așa că, după ce îl retragi, adresa ta nu mai ajunge la el. Îi cerem să-ți șteargă adresa când află că ți-ai retras acordul.",
          l4: "<b>Cum îl retragi:</b> dintr-un clic, din <dataPartners>Datele mele</dataPartners> (comutatorul „Beneficii de la parteneri”), sau din legătura de dezabonare din orice email primit, fără să intri în cont. Retragerea nu schimbă nimic în contul sau în arborele tău.",
          l5: "Linkurile spre PropManage din site (din pagina Parteneri, de lângă casa bătrânească și de după descărcarea cărții) sunt simple legături: arată doar că vii de la Cartea Neamului, fără vreo dată despre tine.",
          l6: "<b>Cine e PropManage:</b> platforma propmanage.ro aparține firmei VINTAGE FURNITURE SRL (CUI 35250247, Nr. Reg. Com. J2015003534120, sediul în Aleea Negoiu nr. 8D, Cluj-Napoca, România). Are același administrator ca PFA-ul care ține Cartea Neamului, Daniel Igna, dar e o firmă separată: primește doar adresa de email a celor care bifează și răspunde de ea ca operator separat. Pentru contul gratuit PropManage primește, tot doar cu bifa ta, și numele, sursa „Cartea Neamului” și magazinul de la care e cardul.",
          // DE VERIFICAT DE AVOCAT (14.11.2026): contul gratuit PropManage, nume + email doar cu bifa, retragerea.
          l7: "<b>Contul gratuit PropManage:</b> după ce activezi un card cadou (sau din <dataPartners>Datele mele</dataPartners>) îți putem face un cont gratuit pe PropManage. Doar dacă bifezi „Sunt de acord ca numele și emailul meu să fie transmise către PropManage pentru crearea contului” și apeși „Vreau contul gratuit”, îi trimitem lui PropManage numele și emailul tău, mențiunea că vii de la Cartea Neamului și, dacă ai venit cu un card, magazinul sau firma care l-a vândut. Nimic din arbore. Ținem minte data, ora și textul exact pe care l-ai bifat. Temeiul e acordul tău (art. 6 alin. 1 lit. a GDPR). După trimitere, de cont răspunde PropManage, ca operator separat, după Termenii și Confidențialitatea lui. Acordul îl retragi oricând scriindu-ne la <mail>{email}</mail>: dacă linkul de înregistrare nu a fost folosit încă, îi cerem lui PropManage să-ți șteargă numele și emailul; dacă ți-ai făcut deja contul, îl ștergi din PropManage sau îl rugăm noi. Retragerea nu schimbă nimic în contul tău de pe Cartea Neamului sau la card.",
        },
        // DE VERIFICAT DE AVOCAT: formularul „Vreau un test ADN” (temei, păstrare, fără date genetice).
        dna: {
          h: "Cererea „Vreau un test ADN”",
          p1: "Pe pagina <res>Resurse gratuite pentru genealogie</res> ne poți cere informații despre testele ADN. Păstrăm doar ce scrii în formular (nume, email, telefonul dacă îl dai, orașul și mesajul) și data la care ți-ai dat acordul, doar ca să-ți răspundem; temeiul e acordul tău. Nu sunt date genetice: nu primim, nu păstrăm și nu transmitem fișiere, rezultate sau potriviri ADN. Nu trimitem cererea la laboratoare și nu primim comision. Cererea o vede doar cel care ține site-ul; o ștergem când ne ceri, la <mail>{email}</mail>, sau după ce nu mai e nevoie de ea.",
          p2: "Cererea o păstrăm cel mult 12 luni după ce ți-am răspuns, apoi o ștergem.",
        },
        problems: {
          h: "Când ne spui de o problemă",
          p1: "Din meniul contului, „Raportează o problemă”, ne poți scrie ce nu merge, cu până la 3 poze ale ecranului. Păstrăm ce scrii, pozele, pagina din site din care ai venit (și, dacă e cazul, arborele și fișa de acolo), felul telefonului sau al calculatorului și mărimea ecranului, ca să putem vedea și repara problema. Temeiul e contractul dintre noi (art. 6 alin. 1 lit. b GDPR).",
          p2: "Pozele ecranului pot arăta date ale familiei tale. Le vedem doar tu și noi, nu le arătăm nimănui și le folosim doar ca să reparăm problema. Când primim o problemă nouă și când îți răspundem, emailul de anunț pleacă prin Resend (dacă e pornit).",
          p3: "Păstrăm problema până la un an după ce am rezolvat-o, apoi o ștergem, cu pozele ei. Se șterge și odată cu contul tău, iar o găsești în descărcarea din <data>Datele mele</data>.",
        },
        keep: {
          h: "Cât timp păstrăm datele",
          p1: "Cât timp ai cont. Ce ștergi tu dispare imediat din site, iar copiile de siguranță ale bazei de date se rescriu singure în cel mult 30 de zile. Când îți ștergi contul, pleacă tot ce e al tău: contul, amintirile din lada ta, mesajele, ce ai scris altora și acordurile. Arborii rămân ai familiei: un arbore cu alți membri trece la unul dintre ei, iar unul în care ești singur se șterge cu totul. Fișa ta din arbori rămâne, ca să nu se rupă arborele, fără legătura cu contul; dacă vrei, se golește și de datele tale. Cât folosești site-ul păstrăm cel mult 13 luni; dacă spui „Nu mai vreau”, se șterge imediat.",
          p4arch: "<b>După anul plătit</b> (conturile făcute din {archiveFrom}): originalele pozelor și ale actelor scanate le păstrăm întregi încă {archiveFree, plural, one {un an} other {# ani}} după sfârșitul anului, apoi doar în mic, dacă nimeni din arbore nu reînnoiește și nu ia Păstrarea. Cu cartea PDF a arborelui, le păstrăm comprimate în arhiva sigilată {archiveSeal, plural, one {un an} other {# ani}} de la cumpărare, în același loc privat ca restul fișierelor. Te anunțăm pe email înainte (cu 30 și 7 zile înainte de mutare, cu 90, 30 și 7 zile înainte de micșorare), iar tu le poți descărca sau șterge oricând, gratuit; ștergerea cuprinde și arhiva. Temeiul e contractul cu tine (art. 6 alin. 1 lit. b GDPR), iar termenele scrise țin de regula păstrării limitate (art. 5 alin. 1 lit. e).",
          p2: "Pozele propuse pentru prima pagină le păstrăm până le retragi sau până îți ștergi contul; una pe care n-o alegem rămâne doar la noi și nu se vede public. Mesajele primite din pagina Contact sau pe WhatsApp le păstrăm cât e nevoie ca să lămurim ce ne-ai scris; dacă vrei să le ștergem mai devreme, spune-ne.",
          p3: "Plățile, facturile și acordul pentru începerea imediată le păstrăm cât cere legea contabilității (Legea nr. 82/1991), de regulă până la 10 ani, chiar dacă îți ștergi contul; rămân fără legătura cu contul. Jurnalele tehnice ale serverului se șterg singure în cel mult 30 de zile. Când îți ștergi contul, păstrăm doar o amprentă a emailului (un cod din care emailul nu se poate citi înapoi), ca zilele gratuite să se dea o singură dată pe email.",
        },
        rights: {
          h: "Drepturile tale",
          p1: "Poți afla ce date avem despre tine, le poți îndrepta, le poți șterge, le poți lua cu tine, poți cere să nu le mai folosim într-un anume fel și îți poți retrage oricând acordul dat. Multe le faci singur, din pagina <data>Datele mele</data>: descarci tot ce ține de contul tău, îți retragi acordul pentru „Credința” sau pentru beneficiile de la parteneri, oprești măsurarea timpului petrecut în site sau îți ștergi contul. Pentru restul ne scrii la <mail>{email}</mail>; îți răspundem în cel mult o lună.",
          p2: "Dacă socotești că nu ți-am respectat drepturile, poți face plângere la Autoritatea Națională de Supraveghere a Prelucrării Datelor cu Caracter Personal (ANSPDCP), B-dul G-ral. Gheorghe Magheru nr. 28-30, sector 1, București, <anspdcp>www.dataprotection.ro</anspdcp>.",
          p3: "Nu luăm despre tine decizii automate cu efecte juridice și nu facem profilare. Te poți opune oricând prelucrărilor făcute pe temeiul interesului legitim (art. 21 GDPR); atunci ne oprim, în afară de cazul în care avem motive legitime mai puternice sau ne trebuie datele ca să apărăm un drept în justiție.",
        },
        kids: {
          h: "Copiii, cei în viață și cei care nu mai sunt",
          l1: "Contul e pentru cei care au cel puțin {minAge} ani. Copiii pot fi trecuți în arbore de părinții lor.",
          l2: "Oricine e trecut în viață într-un arbore poate cere proprietarului arborelui sau nouă să-i îndreptăm, să-i ascundem sau să-i ștergem datele.",
          l3: "Legea datelor personale nu se aplică celor care nu mai sunt, dar amintirea lor o păstrăm cu același respect.",
          l4: "Celor trecuți în arbore de alte rude nu le scriem fiecăruia în parte (ar fi un efort peste măsură, art. 14 alin. 5 lit. b GDPR); de aceea arborii sunt privați, iar ei pot oricând să afle ce scrie despre ei, să ceară îndreptarea sau ștergerea și să se opună.",
          l5: "Pentru copiii în viață se trece doar ce e nevoie (de obicei numele și anul nașterii). Părinții pot cere oricând proprietarului arborelui sau nouă să scoatem pozele sau datele copilului.",
        },
        cookies: {
          h: "Cookie-uri",
          p1: "Cookie-urile fără de care site-ul n-ar merge nu cer acordul tău. Pe cele două de analiză le punem doar dacă alegi „Accept” pe anunțul despre cookie-uri sau din butoanele de mai sus, de unde îți schimbi oricând alegerea. Cele necesare sunt:",
          l1: "<code>better-auth.session_token</code> (pe conexiunea criptată, cu <code>__Secure-</code> în față), care te ține conectat în cont, cel mult 7 zile de când ai folosit ultima dată site-ul, și <code>better-auth.session_data</code>, o copie semnată a lui, ținută 5 minute, ca paginile să se deschidă mai repede. Amândouă dispar când ieși din cont;",
          l2: "<code>limba</code>, cu limba în care ai ales să citești site-ul pe acest telefon sau calculator (de pildă „ro” sau „de”), păstrat un an;",
          l5: "<code>limba_intrebare</code>, doar dacă închizi cu ✕ întrebarea despre limba site-ului, ca să nu te mai întrebăm, păstrat un an;",
          l3: "<code>tema</code>, cu tema aleasă (luminoasă, întunecată sau automată), păstrat un an;",
          l6: "<code>cn-cookie-uri</code>, cu alegerea ta din anunțul despre cookie-uri („Accept” sau „Doar cele necesare”), ca să nu-l mai vezi, păstrat un an;",
          l7: "<code>cn-pastrare-anunt</code>, după ce apeși „Am înțeles” pe anunțul despre Păstrare, ca să nu-l mai vezi, păstrat un an;",
          l4: "<code>cn-parteneri</code>, doar dacă bifezi beneficiile de la parteneri când îți faci contul: ține minte bifa cel mult 30 de minute, cât să ajungă alegerea ta la contul nou (și când îl faci cu Google), apoi dispare.",
          l8: "<code>cn_dispozitiv</code>, un număr la întâmplare care recunoaște telefonul sau calculatorul pe care ai intrat, ca să te anunțăm când cineva intră de pe unul nou, păstrat 2 ani; <code>better-auth.two_factor</code>, doar dacă ai verificarea în 2 pași, cele câteva minute dintre parolă și cod; <code>better-auth.trust_device</code>, doar dacă bifezi „Ține minte acest telefon sau calculator”, 30 de zile.",
          l9: "<code>cn-invitat</code>, doar dacă deschizi legătura de invitație a cuiva: ține minte codul acelei legături 30 de zile, ca la contul nou să știm cine te-a invitat și să primiți amândoi zilele gratuite.",
          l10: "<code>cn-cod</code>, doar dacă deschizi linkul unui cod de reducere (de pildă de la o organizație): ține minte codul 30 de zile, ca să se pună singur la plata primului an.",
          lsursa2: "<code>cn-de-unde</code>, doar dacă răspunzi la „De unde ai aflat de noi?” când îți faci contul: ține minte răspunsul cel mult 30 de minute, cât să ajungă la contul nou (și când îl faci cu Google), apoi dispare.",
          panaliza: "Cookie-urile de analiză, doar dacă alegi „Accept”:",
          lsursa1: "<code>cn-sursa</code> și <code>cn-sursa-ultima</code>: prima și ultima sursă din care ai venit pe site (eticheta linkului sau site-ul din care ai apăsat, de pildă facebook.com) și pagina pe care ai intrat, păstrate 30 de zile, ca să știm, dacă îți faci cont, de unde a venit. Sunt doar ale noastre, nu le citește altcineva și nu te urmăresc pe alte site-uri. Dacă alegi „Doar cele necesare”, se șterg.",
          p2: "Nu folosim cookie-uri de reclamă sau de rețele sociale, iar site-ul nu încarcă scripturi de la alte firme. Singurele lucruri pe care browserul tău le cere direct de la alții sunt bucățile de hartă de la OpenStreetMap și, dacă ai intrat cu Google, poza contului tău Google.",
          p3: "Când plătești, pagina de plată e la Stripe, pe adresa lor; acolo Stripe pune propriile cookie-uri, de pildă împotriva fraudei, după politica lui de confidențialitate.",
        },
        safety: {
          h: "Siguranța",
          p1: "Legătura cu site-ul e criptată, parolele le păstrăm doar ca amprentă, iar pozele, actele și înregistrările stau într-un loc privat: se deschid doar prin legături care expiră după câteva minute, după ce verificăm că ai voie să le vezi.",
          p2: "Verificarea în 2 pași o pornești, dacă vrei, din pagina „Siguranța contului”. După prea multe parole sau coduri greșite, intrarea se oprește pentru câteva minute, iar când cineva intră în contul tău de pe un dispozitiv nou îți scriem pe email.",
        },
        changes: {
          h: "Schimbări",
          p1: "Dacă schimbăm ceva important în ce păstrăm sau cui arătăm, te anunțăm în site înainte ca schimbarea să intre în vigoare.",
        },
      },
    },
    Terms: {
      metaTitle: "Termeni de utilizare",
      metaDescription: "Ce înseamnă un cont în Cartea Neamului: ce poți adăuga în arbore, al cui este și ce promitem. Regulile, pe înțelesul tuturor, fără litere mici.",
      label: "Termeni de utilizare",
      title: "Ce înseamnă să ai cont în Cartea Neamului",
      sections: {
        intro: {
          p1: "Cartea Neamului e un loc în care familiile își construiesc împreună arborele, își păstrează amintirile și își fac cartea neamului în PDF. Când îți faci cont, ești de acord cu acești termeni și cu <privacy>Politica de confidențialitate</privacy>.",
          beta: "Acum, Cartea Neamului e în probă: e deschisă doar familiei și prietenilor apropiați, ca să ne spună ce merge și ce nu. Se poate schimba des și uneori poate greși, așa că păstrează-ți și tu o copie a ce contează: o descarci oricând din „Datele mele”.",
        },
        account: {
          h: "1. Contul",
          l1: "Contul e pentru cei care au cel puțin {minAge} ani. Copiii pot fi trecuți în arbore de părinții lor.",
          l2: "Un cont e al unui singur om. Parola o păstrezi doar pentru tine; ce se face din contul tău e în grija ta.",
          l3: "Contul de demonstrație are o parolă publică, deci e al tuturor: nu pune în el nimic din familia ta.",
          l4: "Plățile le face doar cine are cel puțin 18 ani.",
        },
        content: {
          h: "2. Ce pui în site",
          l1: "Pui doar ce ai dreptul să pui: poze și acte ale familiei, texte scrise de tine, înregistrări făcute cu acordul celui care vorbește.",
          l2: "Despre rudele în viață scrii cu grijă și cu bun-simț. Dacă cineva îți cere să-i scoți datele din arbore, i le scoți sau ne scrii nouă.",
          l3: "Nu pui nimic ilegal, jignitor sau care îndeamnă la ură, nici datele altora fără drept.",
          l4: "Putem ascunde sau șterge ce încalcă acești termeni sau legea și îți spunem de ce.",
          l5: "Când propui o poză pentru prima pagină, ne asiguri că ești în ea sau că ai acordul tuturor celor din ea (pentru copii, al părinților lor) și ne dai voie s-o arătăm public pe prima pagină cât timp nu o retragi. Putem alege să n-o punem sau s-o scoatem oricând.",
          l6: "Dacă anul se termină și nu plătești, nu se șterge nimic: arborii tăi rămân, numele, datele, legăturile și textele se văd în continuare, iar arborele întreg îl poți descărca oricând (GEDCOM și <data>Datele mele</data>), doar că nu mai poți adăuga sau schimba nimic până plătești. Pozele încărcate de alte rude se văd atunci doar în mic, iar glasurile și actele lor nu se mai deschid online, până când tu (titularul) plătești un an sau Păstrarea. Ce ai încărcat tu se deschide și se descarcă mereu întreg și gratuit. La fel, pe un plan mai mic, ce e peste plafoanele lui rămâne și se vede; se opresc doar adăugările noi.",
        },
        owner: {
          h: "3. Al cui e ce pui",
          p1: "Ce pui rămâne al tău și al familiei tale. Nouă ne dai doar voie să-l păstrăm, să-l arătăm celor pe care i-ai ales și să-l punem în cartea pe care o ceri, ca să meargă site-ul. Nu-l folosim în alt scop și nu-l vindem.",
        },
        trees: {
          h: "4. Arborii și amintirile",
          l1: "Proprietarul arborelui hotărăște cine intră și ce drepturi are: vizitatorul doar vede, contributorul adaugă, editorul îndreaptă fișele.",
          l2: "O amintire e a celui care o scrie: doar el alege cine o vede și doar el o schimbă sau o șterge.",
          l3: "Capitolul „Credința” al autobiografiei e doar pentru cei în viață, care răspund ei înșiși, cu acordul lor.",
        },
        // DE VERIFICAT DE AVOCAT (actualizat 18.11.2026: cartea PDF separată, modelul înainte de plată, fără carte tipărită, „Acces gratuit”;
        // 13.11.2026: l6 și l10 = Păstrarea): cele trei planuri (Basic, Familie, Premium) și plafoanele lor, cartea PDF inclusă/separat, trecerea pro rata pe un plan mai scump, ce se întâmplă la expirare, renunțarea la dreptul de retragere
        // (art. 16 lit. m și c din OUG 34/2014) și ANPC/SAL.
        price: {
          h: "5. Prețul și planurile",
          p1: "Când îți faci cont ai {trialDays} zile gratuite. În ele ai un singur arbore (persoane: {trialPersons}; poze: {trialPhotos}; înregistrări cu glasul: {trialAudio}; acte și documente: {trialDocs}), iar rudele le poți invita doar să vadă. După ele, ca să adaugi și să schimbi în continuare, alegi un plan, plătit lunar, trimestrial sau anual. Prețurile sunt în lei; în celelalte limbi ale site-ului, în euro.",
          p1b: "După zilele gratuite, fără un plan, nu se șterge nimic: arborele rămâne de văzut și îl poți descărca oricând (GEDCOM și <data>Datele mele</data>), dar adăugarea și schimbarea persoanelor și invitațiile noi se deschid din nou cu un plan. Zilele gratuite se dau o singură dată pentru un email: un cont făcut din nou cu același email, după ștergere, nu le mai primește. După zilele gratuite îți putem trimite o singură dată un cod de reducere la prima plată anuală, valabil câteva ore și bun o singură dată. Reducerile se pun doar la prima plată anuală (nu la plata lunară sau trimestrială), pentru un an: codul NEAM90 și celelalte coduri scrise de tine sau venite prin linkul unei organizații merg doar la planul Basic; codul clasei se pune singur, dacă ai venit prin linkul școlii. Reînnoirea e la prețul de reînnoire, fără reducere. La o plată se pune o singură reducere: reducerile nu se cumulează.",
          l1: "<b>Basic</b>, {priceLei} lei ({priceEur} €) pe an: arbori: {basicTrees}; într-un arbore, persoane: {basicPersons}; poze: {basicPhotos}; înregistrări cu glasul: {basicAudio}; acte și documente: {basicDocs}; cine scrie, cu titularul: {basicWriters}. O rudă care scrie în arborele altcuiva are zilele ei gratuite, apoi își plătește anul: {invitePriceLei} lei ({invitePriceEur} €). {basicBook, select, yes {Cartea PDF e inclusă la arborii tăi cât ai anul plătit.} other {Cartea PDF se cumpără separat.}}",
          l2: "<b>Familie</b>, {familieLei} lei ({familieEur} €) pe an: arbori: {familieTrees}; într-un arbore, persoane: {familiePersons}; poze: {familiePhotos}; înregistrări cu glasul: {familieAudio}; acte și documente: {familieDocs}; cine scrie, cu titularul: {familieWriters}, iar rudele care scriu nu plătesc separat. {familieBook, select, yes {Cartea PDF e inclusă la arborii tăi cât ai anul plătit.} other {Cartea PDF se cumpără separat.}}",
          l3: "<b>Premium</b>, {premiumLei} lei ({premiumEur} €) pe an: arbori: {premiumTrees}; într-un arbore, persoane: {premiumPersons}; poze: {premiumPhotos}; înregistrări cu glasul: {premiumAudio}; acte și documente: {premiumDocs}; cine scrie, cu titularul: {premiumWriters}, fără plată separată. {premiumBook, select, yes {Cartea PDF e inclusă la arborii tăi cât ai anul plătit.} other {Cartea PDF se cumpără separat.}}",
          lrenew: "<b>Prețul de reînnoire, din al doilea an:</b> după primul an, anul costă mai puțin, fiindcă arborele e deja făcut: Basic {basicRenewLei} lei ({basicRenewEur} €), Familie {familieRenewLei} lei ({familieRenewEur} €), Premium {premiumRenewLei} lei ({premiumRenewEur} €) pe an. Se aplică la reînnoirea anuală și oricui a mai avut un an la noi (plătit, dăruit sau primul an gratuit).",
          l4: "Plafoanele unui arbore vin din planul celui care l-a pornit. Cei care doar văd arborele sunt nelimitați pe orice plan. Cine avea cont înainte să pornim plățile primește primul an gratuit, cu plafoanele planului Familie.",
          l5: "Poți trece oricând pe un plan mai mare: plătești doar diferența de preț pentru zilele rămase din perioada plătită (cel puțin 1 leu sau 1 €), iar perioada se termină la aceeași dată; abonamentul se reînnoiește apoi pe planul nou. Pe un plan mai mic sau pe altă perioadă de plată treci la reînnoire, fără să plătești acum.",
          lsub: "<b>Abonamentul și reînnoirea automată.</b> Familie și Premium se pot plăti lunar ({familieMonthLei} lei / {familieMonthEur} € și {premiumMonthLei} lei / {premiumMonthEur} €), trimestrial ({familieQuarterLei} lei / {familieQuarterEur} € și {premiumQuarterLei} lei / {premiumQuarterEur} €) sau anual; Basic se plătește doar anual. La sfârșitul fiecărei perioade planul se reînnoiește automat, la prețul arătat la plată, de pe cardul păstrat de Stripe, până oprești reînnoirea. O oprești oricând, dintr-un clic, din pagina Plată: păstrezi planul până la sfârșitul perioadei plătite și după aceea nu mai plătești nimic; perioada începută nu se rambursează. Pentru plata anuală și trimestrială îți scriem pe email cu 7 zile înainte de fiecare plată. Dacă plata nu trece, Stripe o mai încearcă de câteva ori; dacă nu reușește, abonamentul se oprește, iar arborele rămâne ca la sfârșitul anului (nu se șterge nimic). Prețul abonamentului tău rămâne cel de la pornire; dacă vrem vreodată să-l schimbăm, îți scriem cu cel puțin 30 de zile înainte și poți opri reînnoirea. Cine a plătit un an o singură dată, înainte de abonamente, nu e trecut singur pe abonament: anul lui nu se reînnoiește decât dacă pornește el reînnoirea.",
          l6: "Dacă anul se termină și nu plătești, nu se șterge nimic: arborii tăi rămân, îi vezi și îi poți descărca oricând (GEDCOM și <data>Datele mele</data>), doar că nu mai poți adăuga sau schimba nimic până plătești. La fel, pe un plan mai mic, ce e peste plafoanele lui rămâne și se vede; se opresc doar adăugările noi.",
          // Arhiva sigilată (Daniel, 2026-11-14): se arată doar când regulile sunt pornite din Admin → Arhivă, în locul lui l6.
          // DE VERIFICAT DE AVOCAT.
          l6arch: "<b>După anul plătit</b> (pentru conturile făcute din {archiveFrom}): arborii rămân de văzut și îi poți descărca oricând, gratuit (GEDCOM, <data>Datele mele</data> și pagina „Arhiva mea”), doar că nu mai poți adăuga sau schimba nimic până plătești. Originalele pozelor și ale actelor scanate le păstrăm întregi încă {archiveFree, plural, one {un an} other {# ani}} după sfârșitul anului. Dacă până atunci nimeni din arbore nu reînnoiește și nu ia Păstrarea, rămân doar pozele în mic; glasurile, actele PDF, numele, datele și textele rămân. Cu <b>cartea PDF</b> a arborelui, originalele trec comprimate în <b>arhiva sigilată</b>, păstrată {archiveSeal, plural, one {un an} other {# ani}} de la cumpărare; se deschid din nou întregi când reînnoiești sau iei Păstrarea. Îți scriem pe email cu 30 și 7 zile înainte de mutarea în arhivă și cu 90, 30 și 7 zile înainte de micșorare. Pentru conturile făcute înainte de {archiveFrom} rămâne regula de atunci: nu se șterge nimic. Pe un plan mai mic, ce e peste plafoanele lui rămâne și se vede; se opresc doar adăugările noi.",
          l7: "<b>Cardurile cadou</b> cumpărate dintr-un magazin partener se plătesc la magazin. Le activezi pe pagina <b>/activeaza</b>, o singură dată, după ce magazinul a marcat cardul ca vândut; primești planul și durata scrise pe card, iar dacă ai deja un an plătit, durata se adaugă după el.",
          l8: "<b>Cartea neamului în PDF</b>, când nu e inclusă în plan, costă {bookLei} lei ({bookEur} €) pentru un arbore. Înainte de plată vezi doar un model, cu o familie închipuită; după plată, cartea se face din datele arborelui și o poți reface și descărca de câte ori vrei timp de 12 luni. O poți tipări singur, pentru familia ta; noi nu vindem carte tipărită. Conturile cu „Acces gratuit”, dat doar de noi, au cartea fără plată. Cine avea cont înainte de pornirea plăților are cartea PDF fără plată doar în primul an gratuit; după el, cartea se cumpără ca mai sus.",
          l10: "<b>Păstrarea</b>, {keepLei} lei ({keepEur} €) pe an, aceeași la orice plan, pentru cine a avut un an (plătit sau primul an gratuit): după anul plătit, toată familia vede și ascultă tot online (poze mari, glasuri, acte), fără adăugări noi. La fiecare plată primești pe email legătura spre arhiva completă (pagina „Arhiva mea”). Cu cartea PDF a unui arbore, pachetul costă {keepBookLei} lei ({keepBookEur} €). Păstrarea, cartea PDF și anul dăruit se plătesc o singură dată și nu se reînnoiesc singure.",
          // DE VERIFICAT DE AVOCAT (14.11.2026): contul gratuit PropManage, dar al partenerului, separat de card.
          l11: "<b>Contul gratuit PropManage</b>, oferit uneori după activarea unui card cadou, e un dar al partenerului nostru PropManage (propmanage.ro, VINTAGE FURNITURE SRL), separat de Cartea Neamului: nu costă nimic, nu e o condiție pentru card și se face doar dacă bifezi acordul. Contul se folosește după Termenii PropManage; noi nu răspundem de serviciile lui. Cum se trimit numele și emailul și cum îți retragi acordul scrie în <privacy>Confidențialitate</privacy>.",
          l12: "<b>Invitațiile de nuntă</b> (pagina /invitatii-nunta) se cumpără fără cont, la prețul arătat pe pagina modelului. Primești imediat un link de descărcare, valabil 30 de zile, cu fișierele (PDF de printat și PDF editabil). Licența e pentru o singură nuntă: poți printa câte exemplare vrei și poți trimite invitația pe telefon, dar nu poți revinde, împărți sau publica șablonul. Fiind conținut digital livrat imediat, după ce bifezi acordul nu mai ai cele 14 zile de retragere; dacă fișierele nu merg cum am promis, ne scrii și le îndreptăm sau îți dăm banii înapoi.",
          p2: "Prețul arătat la plată e prețul final. Plătești cu cardul, prin Stripe; noi nu vedem datele cardului. Vânzătorul e {name}, CUI {cui}, Nr. ORC {regCom}, cu sediul în {address}.",
          p3: "<b>Cum se încheie contractul:</b> alegi planul sau cartea pe pagina Plată, vezi prețul final, bifezi acordul pentru începerea imediată și apeși butonul de plată; plătești pe pagina Stripe, iar contractul e încheiat când plata e primită. Până la plată poți reveni oricând și îndrepta alegerea. Confirmarea, cu factura și acordul tău, vine pe email. Contractul se încheie în limba română (celelalte limbi sunt traduceri); acești Termeni rămân pe site și îi poți salva sau tipări oricând.",
        },
        withdrawal: {
          h: "6. Dreptul de retragere",
          p1: "Ca și consumator, ai de obicei 14 zile în care poți renunța la o cumpărare fără să spui de ce (OUG nr. 34/2014).",
          l1: "<b>Anul în Cartea Neamului și cartea PDF</b> sunt conținut digital pe care îl primești imediat după plată. Înainte să plătești, bifezi că vrei să începi imediat și că știi că astfel pierzi dreptul de retragere (art. 16 lit. m din OUG nr. 34/2014). Fără bifă nu se poate plăti. Păstrăm acordul tău, cu data, iar confirmarea plății o primești pe email.",
          l3: "Dacă ceva plătit nu merge cum am promis, ne scrii la <mail>{email}</mail> și îndreptăm lucrurile sau îți dăm banii înapoi. Drepturile pe care ți le dă legea ca și consumator rămân.",
          l4: "<b>Garanția legală de conformitate:</b> ce plătești trebuie să meargă cum am promis cât ai anul plătit (cartea PDF, timp de 12 luni). Dacă nu merge, ai dreptul să îl aducem la conformitate fără cost și, dacă nu putem, la o reducere de preț sau la încetarea contractului, cu banii înapoi (OUG nr. 141/2021).",
          p2: "Cu o reclamație ne poți scrie oricând. Dacă nu ne înțelegem, te poți adresa Autorității Naționale pentru Protecția Consumatorilor (<anpc>ANPC</anpc>) sau unei entități de soluționare alternativă a litigiilor (<sal>SAL</sal>).",
        },
        reliability: {
          h: "7. Cât de sigur merge site-ul",
          p1: "Ne străduim ca site-ul să meargă bine și să nu se piardă nimic, dar nu putem promite că nu va avea niciodată întreruperi sau greșeli. Păstrează și tu o copie: arborele ca GEDCOM, cartea ca PDF și datele tale din <data>Datele mele</data>.",
        },
        end: {
          h: "8. Încheierea",
          p1: "Îți poți șterge contul oricând, din <data>Datele mele</data>. Putem suspenda un cont care încalcă grav acești termeni, după ce îi scriem omului și îi spunem de ce.",
        },
        liability: {
          h: "9. Răspunderea",
          p1: "În limitele legii, nu răspundem pentru pagube indirecte din folosirea site-ului. Nimic din acești termeni nu-ți ia drepturile pe care ți le dă legea ca consumator.",
        },
        law: {
          h: "10. Legea",
          p1: "Acestor termeni li se aplică legea română. O neînțelegere încercăm întâi s-o lămurim prin bună înțelegere; dacă nu se poate, o judecă instanțele din România.",
          p2: "Dacă ești consumator și locuiești în alt stat, alegerea legii române nu îți ia protecția pe care ți-o dau regulile obligatorii din țara ta, iar ne poți chema în judecată și la instanța de la domiciliul tău.",
        },
        changes: {
          h: "11. Schimbări",
          p1: "Dacă schimbăm ceva important în acești termeni, te anunțăm în site înainte ca schimbarea să intre în vigoare.",
          p2: "Anul deja plătit rămâne la prețul și cu plafoanele pe care le-ai plătit. Dacă nu ești de acord cu o schimbare, îți poți descărca datele și închide contul înainte să intre în vigoare.",
        },
        dsa: {
          h: "12. Conținut ilegal și punct de contact",
          p1: "Adresa <mail>{email}</mail> e punctul nostru unic de contact, pentru oameni, pentru autoritățile statelor UE și pentru Comisia Europeană (Regulamentul UE 2022/2065 privind serviciile digitale). Ne poți scrie în română sau în engleză.",
          l1: "Dacă vezi în site ceva ce crezi că e ilegal (de pildă o poză pusă fără drept sau date despre tine scrise fără acordul tău), ne scrii la această adresă: unde e (legătura sau numele arborelui și al fișei), de ce crezi că e ilegal, numele și emailul tău (afară de cazurile în care legea îți dă voie să rămâi anonim) și că scrii cu bună-credință.",
          l2: "Îți confirmăm primirea, ne uităm cu atenție, fără întârziere, și îți spunem ce am hotărât.",
          l3: "Dacă ascundem sau ștergem ce ai pus, îți spunem de ce și pe ce temei. Poți contesta hotărârea scriindu-ne la aceeași adresă, iar un om o va revedea; îți rămân și calea instanței și plângerea la ANCOM, coordonatorul serviciilor digitale din România.",
        },
      },
    },
  },
};

export type LegalCatalog = Widen<typeof roLegal>;
