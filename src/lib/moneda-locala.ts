/**
 * Moneda locală (Daniel, 14.11.2026; Elveția adăugată 01.12.2026), fără nimic de server, ca s-o folosească și pagina din
 * browser (src/components/PreturiLocale.tsx): ce monedă are fiecare țară și cum se trece o sumă din euro în ea.
 * Plata (src/lib/plati.ts) și prețurile afișate folosesc aceleași reguli, ca omul să plătească exact ce a văzut.
 */
export type Currency = "ron" | "eur" | "usd" | "cad" | "gbp" | "chf" | "ils";
/** Țările cu prețuri în moneda lor: SUA, Canada, Marea Britanie, Elveția și Israel. Restul lumii plătește în euro. */
export const COUNTRY_CURRENCY: Record<string, Currency> = { US: "usd", CA: "cad", GB: "gbp", CH: "chf", IL: "ils" };
export const LOCALE_CURRENCY: Record<string, Currency> = { "en-US": "usd", "en-GB": "gbp", he: "ils" };

export type Rates = { rateUsd?: number; rateCad?: number; rateGbp?: number; rateChf?: number; rateIls?: number };
/** Cursul din euro al fiecărei monede (din Admin); leul și euro nu se convertesc. */
export function rateOf(cur: Currency, s: Rates): number {
  switch (cur) {
    case "usd": return s.rateUsd ?? 1;
    case "cad": return s.rateCad ?? 1;
    case "gbp": return s.rateGbp ?? 1;
    case "chf": return s.rateChf ?? 1;
    case "ils": return s.rateIls ?? 1;
    default: return 1;
  }
}
/** Suma în euro trecută în altă monedă: prețurile întregi rămân întregi (rotunjite în sus), restul la cenți. */
export function convertEur(v: number, rate: number): number {
  if (rate === 1) return v;
  const x = v * rate;
  return Number.isInteger(v) ? Math.ceil(x - 1e-9) : Math.round(x * 100) / 100;
}
/** Suma scrisă cum se scrie în limba omului: „$16”, „£13”, „CHF 14”, „3,43 $”. */
export function formatLocal(x: number, cur: Currency, locale: string): string {
  const d = Number.isInteger(x) ? 0 : 2;
  return new Intl.NumberFormat(locale, { style: "currency", currency: cur.toUpperCase(), minimumFractionDigits: d, maximumFractionDigits: d }).format(x);
}

/**
 * Pentru rapoartele din Admin: o plată în dolari, lire, franci sau șecheli se adună la „euro” cu cursul de pornire (aproximativ;
 * suma exactă primită e în Stripe). Așa venitul din diaspora nu lipsește din totaluri.
 */
export const REPORT_RATES: Record<string, number> = { usd: 1.1, cad: 1.58, gbp: 0.86, chf: 0.94, ils: 4 };
export function eurOf(amountMinor: number, currency: string): number {
  const c = currency.toLowerCase();
  return c === "eur" ? amountMinor : REPORT_RATES[c] ? Math.round(amountMinor / REPORT_RATES[c]) : 0;
}
/** Același lucru în SQL: suma în euro (unitatea mică) a unei coloane, cu moneda din altă coloană. */
export function eurSql(amount: string, currency: string): string {
  const cases = Object.entries(REPORT_RATES).map(([c, r]) => `when '${c}' then ${amount} / ${r}`).join(" ");
  return `(case ${currency} when 'eur' then ${amount} ${cases} else 0 end)`;
}
