import type { Country, CountryExtra, Faq } from "./tipuri";

/**
 * Întrebările frecvente în engleză pentru țările care au textul lărgit doar în română (01.12.2026). Pagina în engleză avea
 * afișări în Google („how many Romanians in Germany”) dar nicio secțiune de întrebări și nici FAQPage. Răspunsurile se fac
 * doar din ce e deja verificat pe pagină: cifra comunității (`size`), ambasada și consulatele (`missions`) și pașii generali
 * pentru acte, aceiași ca în întrebările scrise de mână în română.
 */

/** Orașele scrise românește în lista misiunilor, cu numele lor englezești. */
const CITY_EN: Record<string, string> = {
  Atena: "Athens", Belgrad: "Belgrade", Berna: "Bern", Bruxelles: "Brussels", Cernăuți: "Chernivtsi", Copenhaga: "Copenhagen", Haga: "The Hague",
  Kiev: "Kyiv", Lisabona: "Lisbon", Luxemburg: "Luxembourg", Marsilia: "Marseille", Milano: "Milan", München: "Munich", Roma: "Rome",
  Salonic: "Thessaloniki", Torino: "Turin", Viena: "Vienna", Vârșeț: "Vršac", Zaicear: "Zaječar", Chișinău: "Chișinău",
};
const cityEn = (c: string) => CITY_EN[c] ?? c;

const list = (xs: string[]) => (xs.length <= 1 ? xs.join("") : `${xs.slice(0, -1).join(", ")} and ${xs[xs.length - 1]}`);

export function autoFaqEn(c: Country, ex: CountryExtra): Faq[] {
  const where = c.where?.en;
  if (!where) return [];
  const out: Faq[] = [];
  const size = c.size?.en?.trim();
  if (size) out.push({ q: `How many Romanians live ${where}?`, a: `${size.charAt(0).toUpperCase()}${size.slice(1)}. The figures are rounded; the exact data comes from the official statistics of the country.` });
  const emb = ex.missions.find((m) => m.kind === "embassy");
  const others = ex.missions.filter((m) => m.kind === "cg" || m.kind === "consulate").map((m) => cityEn(m.city));
  if (emb) {
    out.push({
      q: `Where is the Romanian embassy ${where}?`,
      a: `The Embassy of Romania is in ${cityEn(emb.city)}${emb.address ? ` (${emb.address})` : ""}.${others.length ? ` Romania also has ${others.length === 1 ? "a consulate" : "consulates"} in ${list(others)}.` : ""} Appointments for documents are booked on econsulat.ro.`,
    });
  }
  out.push(
    { q: `Can I get a Romanian birth certificate while living ${where}?`, a: "Yes. Request it through the Romanian consulate that covers your area (appointments on econsulat.ro), which asks the town hall in Romania for it, or give a power of attorney, signed at the consulate, to a relative who collects it from the town hall. It usually takes a few weeks." },
    { q: "Where are my grandparents' and great-grandparents' records?", a: "Civil records younger than 100 years are at the town hall where they were registered. Older ones and the parish registers are at the Romanian National Archives, in the county branch of the village. On Cartea Neamului, every locality page shows which commune and county the village belongs to." },
    { q: "Can my children see the family tree in English?", a: "Yes. The site works in English and in other languages, and every family member sees the same tree in their own language. Grandparents in Romania can fill it in Romanian." },
  );
  return out;
}
