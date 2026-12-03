/**
 * Asistentul arborelui, Etapa 2 (Daniel, 03.12.2026): pistele de verificat și ciornele de persoane. Partea pură, testată în
 * tests/asistent.test.ts.
 *
 * O pistă e o sugestie sau o informație auzită, nu un fapt: rămâne „de verificat” până o confirmă cineva din familie
 * (cu numele celui care a spus) sau un act. O ciornă e o pistă cu o persoană propusă, care intră în arbore doar când omul
 * apasă „Adaug în arbore” (prin aceeași funcție ca orice rudă adăugată de mână, cu limitele planului).
 */
import { z } from "zod";
import type { Drum, Gol, Lipsa, Om } from "./asistent";

export const STARI = ["de-verificat", "confirmat-familie", "confirmat-document", "nu-se-potriveste"] as const;
export type Stare = (typeof STARI)[number];
export const isStare = (s: unknown): s is Stare => STARI.includes(s as Stare);
/** O stare confirmată cere dovada: cine a spus sau ce act. */
export const cereDovada = (s: Stare) => s === "confirmat-familie" || s === "confirmat-document";

export const FELURI = ["persoana", "intrebare", "sursa", "nota"] as const;
export type Fel = (typeof FELURI)[number];

/** Cum se leagă persoana propusă de cineva din arbore (aceleași legături ca la „+ Adaugă rudă”). */
export const LEGATURI = ["father", "mother", "child", "spouse", "sibling"] as const;
export type FelLegatura = (typeof LEGATURI)[number];

const t = (max: number) => z.string().trim().max(max).optional().default("");
/** Persoana propusă dintr-o pistă (ciorna). Prenumele e obligatoriu, restul se completează când se află. */
export const Propusa = z.object({
  anchorId: z.string().uuid(),
  kind: z.enum(LEGATURI),
  given: z.string().trim().min(1, "given").max(120),
  surname: t(120), birthSurname: t(120), birth: t(60), birthPlace: t(160),
  sex: z.enum(["M", "F", "U"]).optional().default("U"),
  /** „on” = e în viață (bifat în formular). */
  living: z.enum(["on", ""]).optional().default(""),
  /** Persoana deja trecută în arbore din această ciornă (după „Adaug în arbore”). */
  addedId: z.string().uuid().optional(),
});
export type Propusa = z.output<typeof Propusa>;

/** Sexul care rezultă din legătură: tatăl e bărbat, mama femeie; la celelalte, ce a ales omul. */
export const sexPropus = (p: Pick<Propusa, "kind" | "sex">): "M" | "F" | "U" => (p.kind === "father" ? "M" : p.kind === "mother" ? "F" : p.sex);

/** Textul „Sursa informației” pus pe persoana trecută în arbore dintr-o pistă. */
export function sursaDinPista(stare: Stare, dovada: string | null, text: string): string {
  const d = (dovada ?? "").trim();
  const base = d || text.trim();
  return (stare === "de-verificat" ? `De verificat (asistent): ${base}` : `Asistent: ${base}`).slice(0, 500);
}

/** Se poate trece în arbore: ciornă netrecută încă și care nu a fost respinsă. */
export function seAdauga(p: { kind: string; status: string; proposed: unknown }): boolean {
  if (p.kind !== "persoana" || p.status === "nu-se-potriveste") return false;
  const r = Propusa.safeParse(p.proposed);
  return r.success && !r.data.addedId;
}

/**
 * Sugestiile calculate din pasul 1 (nesalvate): fiecare părinte lipsă devine „Află cine e…”, iar un an sau un loc lipsă devine
 * o întrebare pentru familie. Omul le salvează ca piste cu „Urmăresc” sau trece direct la ciornă cu „Am aflat”.
 * Cheia (`rule`) împiedică dublurile: o sugestie deja urmărită nu mai apare.
 */
export type Sugestie =
  | { rule: string; kind: "parinte"; drum: Drum; copil: Om; legatura: "father" | "mother" | "both" }
  | { rule: string; kind: "date"; drum: Drum; om: Om; lipsuri: Lipsa[] };

export function sugestii(gs: Gol[], urmarite: Set<string>, max = 8): Sugestie[] {
  const out: Sugestie[] = [];
  for (const g of gs) {
    const s: Sugestie = g.kind === "parinte"
      ? { rule: `parinte:${g.copil.id}:${g.sex}`, kind: "parinte", drum: g.drum, copil: g.copil, legatura: g.sex === "M" ? "father" : g.sex === "F" ? "mother" : "both" }
      : { rule: `date:${g.om.id}:${g.lipsuri.join("+")}`, kind: "date", drum: g.drum, om: g.om, lipsuri: g.lipsuri };
    if (!urmarite.has(s.rule)) out.push(s);
  }
  return out.slice(0, max);
}

/** Ordinea pistelor în listă: întâi cele deschise, apoi cele confirmate, la urmă cele care nu se potrivesc; cele noi primele. */
export function ordine<T extends { status: string; createdAt: Date }>(xs: T[]): T[] {
  const rank = (s: string) => (s === "de-verificat" ? 0 : s === "nu-se-potriveste" ? 2 : 1);
  return [...xs].sort((a, b) => rank(a.status) - rank(b.status) || b.createdAt.getTime() - a.createdAt.getTime());
}
