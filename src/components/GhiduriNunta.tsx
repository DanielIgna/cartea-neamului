import Link from "next/link";
import { localizedPath, type Locale } from "@/i18n/locales";

/**
 * Caseta „Ghiduri pentru nuntă” de pe paginile de invitații și accesorii (Daniel, 03.12.2026, strategia de nunți): leagă
 * magazinul de ghidurile de nuntă și de pachetul de nuntă, în limba paginii. Fără prețuri.
 */
type Item = { href: string; label: string; lang?: string };
const RO: Item[] = [
  { href: "/pachet-nunta", label: "Mărturii de nuntă: un an în arborele familiei pentru fiecare familie invitată" },
  { href: "/ghid/calendarul-nuntii", label: "Calendarul nunții: ce faci cu 12 luni înainte" },
  { href: "/ghid/traditii-de-nunta-pe-regiuni", label: "Tradiții de nuntă pe regiuni" },
  { href: "/ghid/lista-de-invitati-pe-familii", label: "Lista de invitați pe familii" },
  { href: "/ghid/marturii-de-nunta", label: "Idei de mărturii de nuntă" },
  { href: "/ghid/cadou-pentru-invitati-la-nunta", label: "Cel mai potrivit cadou pentru invitați" },
  { href: "/ghid/marturii-digitale-de-nunta", label: "Mărturii digitale de nuntă" },
  { href: "/ghid/nunta-in-romania-cu-invitati-din-diaspora", label: "Nunta în România pentru mirii din diaspora" },
];
const GUIDE: Partial<Record<Locale, Item>> = {
  it: { href: "/ghid/matrimonio-rumeno-tradizioni", label: "Matrimonio rumeno: tradizioni e consigli", lang: "it" },
  es: { href: "/ghid/boda-rumana-tradiciones", label: "Boda rumana: tradiciones y consejos", lang: "es" },
  de: { href: "/ghid/rumaenische-hochzeit-traditionen", label: "Rumänische Hochzeit: Bräuche und Tipps", lang: "de" },
  fr: { href: "/ghid/mariage-roumain-traditions", label: "Mariage roumain : traditions et conseils", lang: "fr" },
  pt: { href: "/ghid/casamento-romeno-tradicoes", label: "Casamento romeno: tradições e conselhos", lang: "pt" },
  nl: { href: "/ghid/roemeense-bruiloft-tradities", label: "Roemeense bruiloft: tradities en tips", lang: "nl" },
  hu: { href: "/ghid/roman-lakodalom-hagyomanyai", label: "Román lakodalom: szokások és tanácsok", lang: "hu" },
  el: { href: "/ghid/romaniko-gamos-ethima", label: "Ρουμανικός γάμος: έθιμα και συμβουλές", lang: "el" },
  sv: { href: "/ghid/rumanskt-brollop-traditioner", label: "Rumänskt bröllop: traditioner och råd", lang: "sv" },
  da: { href: "/ghid/rumaensk-bryllup-traditioner", label: "Rumænsk bryllup: traditioner og råd", lang: "da" },
  nb: { href: "/ghid/rumensk-bryllup-tradisjoner", label: "Rumensk bryllup: tradisjoner og råd", lang: "nb" },
  uk: { href: "/ghid/rumunske-vesillia-zvychai", label: "Румунське весілля: звичаї та поради", lang: "uk" },
  sr: { href: "/ghid/rumunsko-vencanje-obicaji", label: "Rumunsko venčanje: običaji i saveti", lang: "sr" },
  bg: { href: "/ghid/rumanska-svatba-obichai", label: "Румънска сватба: обичаи и съвети", lang: "bg" },
  tr: { href: "/ghid/romen-dugunu-gelenekleri", label: "Romen düğünü: gelenekler ve öneriler", lang: "tr" },
  he: { href: "/ghid/chatuna-romanit-minhagim", label: "חתונה רומנית: מנהגים ועצות", lang: "he" },
};
const EN_GUIDE: Item = { href: "/ghid/romanian-wedding-traditions", label: "Romanian wedding traditions", lang: "en" };
const TITLE: Partial<Record<Locale, string>> = { ro: "Ghiduri pentru nuntă", it: "Per il vostro matrimonio", es: "Para vuestra boda", de: "Für Ihre Hochzeit", fr: "Pour votre mariage", pt: "Para o vosso casamento", nl: "Voor jullie bruiloft", hu: "Az esküvőjükhöz", el: "Για τον γάμο σας", sv: "Till ert bröllop", da: "Til jeres bryllup", nb: "Til bryllupet deres", uk: "Для вашого весілля", sr: "Za vaše venčanje", bg: "За вашата сватба", tr: "Düğününüz için", he: "לחתונה שלכם" };
const PACK: Partial<Record<Locale, string>> = {
  it: "Bomboniere: un anno di albero genealogico per ogni famiglia invitata", es: "Detalles de boda: un año de árbol genealógico para cada familia invitada",
  de: "Gastgeschenke: ein Jahr Stammbaum für jede eingeladene Familie", fr: "Cadeaux d'invités : un an d'arbre généalogique pour chaque famille invitée",
};

export default function GhiduriNunta({ locale }: { locale: Locale }) {
  const items: Item[] = locale === "ro" ? RO : [
    { href: localizedPath("/pachet-nunta", locale), label: PACK[locale] ?? "Wedding favours: a year of family tree for every guest family" },
    GUIDE[locale] ?? EN_GUIDE,
  ];
  return (
    <div className="card">
      <h2 style={{ marginTop: 0 }}>{TITLE[locale] ?? "For your wedding"}</h2>
      <ul style={{ marginBottom: 0 }}>{items.map((i) => <li key={i.href} lang={i.lang}><Link href={i.href}>{i.label}</Link></li>)}</ul>
    </div>
  );
}
