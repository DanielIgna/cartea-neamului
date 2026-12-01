import type { Country, CountryExtra, Faq, Lang } from "./tipuri";

/**
 * Întrebările frecvente făcute din datele verificate ale paginii, pentru limbile în care țara nu are întrebări scrise de mână
 * (01.12.2026: engleza; apoi italiana, spaniola, germana și franceza, limbile țărilor cu cele mai mari comunități). Răspunsurile
 * folosesc doar ce e deja pe pagină: cifra comunității (`size`), ambasada și consulatele (`missions`) și pașii generali pentru
 * acte, aceiași ca în întrebările scrise de mână în română.
 */

/** Orașele scrise românește în lista misiunilor, cu numele lor în limba paginii (unde diferă). */
const CITY: Partial<Record<Lang, Record<string, string>>> = {
  en: {
    Atena: "Athens", Belgrad: "Belgrade", Berna: "Bern", Bruxelles: "Brussels", Cernăuți: "Chernivtsi", Copenhaga: "Copenhagen", Haga: "The Hague",
    Kiev: "Kyiv", Lisabona: "Lisbon", Luxemburg: "Luxembourg", Marsilia: "Marseille", Milano: "Milan", München: "Munich", Roma: "Rome",
    Salonic: "Thessaloniki", Torino: "Turin", Viena: "Vienna", Vârșeț: "Vršac", Zaicear: "Zaječar",
  },
  de: { Viena: "Wien", Berna: "Bern", Bruxelles: "Brüssel", Haga: "Den Haag", Luxemburg: "Luxemburg" },
  fr: { Berna: "Berne", Marsilia: "Marseille", Viena: "Vienne", Haga: "La Haye", Luxemburg: "Luxembourg" },
  es: { Berna: "Berna", Marsilia: "Marsella", Viena: "Viena" },
  it: { Marsilia: "Marsiglia", Viena: "Vienna", Berna: "Berna" },
};

type Tpl = {
  and: string;
  howMany: (w: string) => string; sizeNote: string;
  embassyQ: (w: string) => string;
  embassyA: (city: string, addr: string, others: string[], list: string) => string;
  birthQ: (w: string) => string; birthA: string;
  recordsQ: string; recordsA: string;
  kidsQ: string; kidsA: string;
};

const T: Partial<Record<Lang, Tpl>> = {
  en: {
    and: "and",
    howMany: (w) => `How many Romanians live ${w}?`, sizeNote: "The figures are rounded; the exact data comes from the official statistics of the country.",
    embassyQ: (w) => `Where is the Romanian embassy ${w}?`,
    embassyA: (city, addr, o, l) => `The Embassy of Romania is in ${city}${addr}.${o.length ? ` Romania also has ${o.length === 1 ? "a consulate" : "consulates"} in ${l}.` : ""} Appointments for documents are booked on econsulat.ro.`,
    birthQ: (w) => `Can I get a Romanian birth certificate while living ${w}?`,
    birthA: "Yes. Request it through the Romanian consulate that covers your area (appointments on econsulat.ro), which asks the town hall in Romania for it, or give a power of attorney, signed at the consulate, to a relative who collects it from the town hall. It usually takes a few weeks.",
    recordsQ: "Where are my grandparents' and great-grandparents' records?",
    recordsA: "Civil records younger than 100 years are at the town hall where they were registered. Older ones and the parish registers are at the Romanian National Archives, in the county branch of the village. On Cartea Neamului, every locality page shows which commune and county the village belongs to.",
    kidsQ: "Can my children see the family tree in English?",
    kidsA: "Yes. The site works in English and in other languages, and every family member sees the same tree in their own language. Grandparents in Romania can fill it in Romanian.",
  },
  it: {
    and: "e",
    howMany: (w) => `Quanti romeni vivono ${w}?`, sizeNote: "Le cifre sono arrotondate; i dati esatti sono quelli delle statistiche ufficiali del paese.",
    embassyQ: (w) => `Dove si trova l'ambasciata di Romania ${w}?`,
    embassyA: (city, addr, o, l) => `L'Ambasciata di Romania è a ${city}${addr}.${o.length ? ` La Romania ha ${o.length === 1 ? "anche un consolato" : "anche consolati"} a ${l}.` : ""} Gli appuntamenti per i documenti si prenotano su econsulat.ro.`,
    birthQ: (w) => `Posso ottenere un certificato di nascita romeno vivendo ${w}?`,
    birthA: "Sì. Si chiede tramite il consolato romeno competente per la tua zona (appuntamento su econsulat.ro), che lo richiede al comune in Romania, oppure con una procura firmata al consolato per un parente che lo ritira in comune. Di solito servono alcune settimane.",
    recordsQ: "Dove si trovano gli atti dei nonni e dei bisnonni?",
    recordsA: "Gli atti di stato civile con meno di 100 anni sono al comune dove sono stati registrati. Quelli più vecchi e i registri parrocchiali sono agli Archivi Nazionali della Romania, nella sede del distretto (județ) del paese. Su Cartea Neamului ogni pagina di località indica il comune e il distretto a cui appartiene il paese.",
    kidsQ: "I miei figli possono vedere l'albero in italiano?",
    kidsA: "Sì. Il sito funziona in italiano e in altre lingue, e ogni membro della famiglia vede lo stesso albero nella propria lingua. I nonni in Romania possono compilarlo in romeno.",
  },
  es: {
    and: "y",
    howMany: (w) => `¿Cuántos rumanos viven ${w}?`, sizeNote: "Las cifras están redondeadas; los datos exactos son los de las estadísticas oficiales del país.",
    embassyQ: (w) => `¿Dónde está la embajada de Rumanía ${w}?`,
    embassyA: (city, addr, o, l) => `La Embajada de Rumanía está en ${city}${addr}.${o.length ? ` Rumanía tiene también ${o.length === 1 ? "un consulado" : "consulados"} en ${l}.` : ""} Las citas para documentos se piden en econsulat.ro.`,
    birthQ: (w) => `¿Puedo obtener un certificado de nacimiento rumano viviendo ${w}?`,
    birthA: "Sí. Se pide a través del consulado rumano que corresponde a tu zona (cita en econsulat.ro), que lo solicita al ayuntamiento en Rumanía, o con un poder firmado en el consulado para un familiar que lo recoge en el ayuntamiento. Suele tardar unas semanas.",
    recordsQ: "¿Dónde están las actas de los abuelos y bisabuelos?",
    recordsA: "Las actas del registro civil de menos de 100 años están en el ayuntamiento donde se registraron. Las más antiguas y los libros parroquiales están en los Archivos Nacionales de Rumanía, en la sede del distrito (județ) del pueblo. En Cartea Neamului cada página de localidad indica el municipio y el distrito al que pertenece el pueblo.",
    kidsQ: "¿Mis hijos pueden ver el árbol en español?",
    kidsA: "Sí. El sitio funciona en español y en otros idiomas, y cada miembro de la familia ve el mismo árbol en su propio idioma. Los abuelos en Rumanía pueden rellenarlo en rumano.",
  },
  de: {
    and: "und",
    howMany: (w) => `Wie viele Rumänen leben ${w}?`, sizeNote: "Die Zahlen sind gerundet; genaue Daten liefert die amtliche Statistik des Landes.",
    embassyQ: (w) => `Wo ist die rumänische Botschaft ${w}?`,
    embassyA: (city, addr, o, l) => `Die Botschaft von Rumänien ist in ${city}${addr}.${o.length ? ` Rumänien hat außerdem ${o.length === 1 ? "ein Konsulat" : "Konsulate"} in ${l}.` : ""} Termine für Dokumente bucht man über econsulat.ro.`,
    birthQ: (w) => `Bekomme ich eine rumänische Geburtsurkunde, wenn ich ${w} lebe?`,
    birthA: "Ja. Man beantragt sie über das für den Wohnort zuständige rumänische Konsulat (Termin über econsulat.ro), das sie beim Standesamt in Rumänien anfordert, oder man erteilt im Konsulat einem Verwandten eine Vollmacht, der sie beim Rathaus abholt. Das dauert meist einige Wochen.",
    recordsQ: "Wo liegen die Urkunden meiner Großeltern und Urgroßeltern?",
    recordsA: "Personenstandsurkunden, die jünger als 100 Jahre sind, liegen beim Standesamt der Gemeinde, in der sie eingetragen wurden. Ältere Urkunden und die Kirchenbücher liegen im Rumänischen Nationalarchiv, in der Kreisdirektion (județ) des Dorfes. Auf Cartea Neamului zeigt jede Ortsseite, zu welcher Gemeinde und welchem Kreis das Dorf gehört.",
    kidsQ: "Können meine Kinder den Stammbaum auf Deutsch sehen?",
    kidsA: "Ja. Die Seite funktioniert auf Deutsch und in weiteren Sprachen, und jedes Familienmitglied sieht denselben Stammbaum in seiner Sprache. Die Großeltern in Rumänien können ihn auf Rumänisch ausfüllen.",
  },
  fr: {
    and: "et",
    howMany: (w) => `Combien de Roumains vivent ${w} ?`, sizeNote: "Les chiffres sont arrondis ; les données exactes sont celles des statistiques officielles du pays.",
    embassyQ: (w) => `Où se trouve l'ambassade de Roumanie ${w} ?`,
    embassyA: (city, addr, o, l) => `L'Ambassade de Roumanie est à ${city}${addr}.${o.length ? ` La Roumanie a aussi ${o.length === 1 ? "un consulat" : "des consulats"} à ${l}.` : ""} Les rendez-vous pour les documents se prennent sur econsulat.ro.`,
    birthQ: (w) => `Puis-je obtenir un acte de naissance roumain en vivant ${w} ?`,
    birthA: "Oui. On le demande au consulat roumain compétent pour sa région (rendez-vous sur econsulat.ro), qui le réclame à la mairie en Roumanie, ou on donne au consulat une procuration à un proche qui le retire à la mairie. Il faut en général quelques semaines.",
    recordsQ: "Où sont les actes de mes grands-parents et arrière-grands-parents ?",
    recordsA: "Les actes d'état civil de moins de 100 ans sont à la mairie où ils ont été enregistrés. Les plus anciens et les registres paroissiaux sont aux Archives nationales de Roumanie, dans le service du département (județ) du village. Sur Cartea Neamului, chaque page de localité indique la commune et le département du village.",
    kidsQ: "Mes enfants peuvent-ils voir l'arbre en français ?",
    kidsA: "Oui. Le site fonctionne en français et dans d'autres langues, et chaque membre de la famille voit le même arbre dans sa langue. Les grands-parents en Roumanie peuvent le remplir en roumain.",
  },
};

/** Limbile în care știm să facem întrebările singuri. */
export const AUTO_FAQ_LANGS = Object.keys(T) as Lang[];

export function autoFaq(c: Country, ex: CountryExtra, l: Lang): Faq[] {
  const t = T[l], where = c.where?.[l];
  if (!t || !where) return [];
  const city = (x: string) => CITY[l]?.[x] ?? x;
  const list = (xs: string[]) => (xs.length <= 1 ? xs.join("") : `${xs.slice(0, -1).join(", ")} ${t.and} ${xs[xs.length - 1]}`);
  const out: Faq[] = [];
  const size = c.size?.[l]?.trim();
  if (size) out.push({ q: t.howMany(where), a: `${size.charAt(0).toUpperCase()}${size.slice(1)}. ${t.sizeNote}` });
  const emb = ex.missions.find((m) => m.kind === "embassy");
  const others = [...new Set(ex.missions.filter((m) => m.kind === "cg" || m.kind === "consulate").map((m) => city(m.city)))];
  if (emb) out.push({ q: t.embassyQ(where), a: t.embassyA(city(emb.city), emb.address ? ` (${emb.address})` : "", others, list(others)) });
  out.push({ q: t.birthQ(where), a: t.birthA }, { q: t.recordsQ, a: t.recordsA }, { q: t.kidsQ, a: t.kidsA });
  return out;
}

/** Păstrat pentru apelurile vechi. */
export const autoFaqEn = (c: Country, ex: CountryExtra) => autoFaq(c, ex, "en");
