/**
 * Asistentul de creare a arborelui (Daniel, 03.12.2026), partea pură: fără bază de date, fără texte, testată în
 * tests/asistent.test.ts. Proiectul: https://claude.ai/artifact/UiwPD3C6d6bYofVFe92dKr
 *
 * Regula de bază: asistentul doar combină ce e scris în arbore; nu inventează persoane, ani sau locuri. Ce lipsește devine
 * o întrebare pentru familie, nu o ghicire.
 *
 * Pașii: 1 „Încep cu ce știu” (golurile pe generații și foaia de interviu), 2 „Numele și locul” (din conținutul verificat de
 * pe site), 3 „Piste de verificat” și 4 „Adaug în arbore” (Etapa 2).
 */

export const STEPS = [1, 2, 3, 4] as const;
export type Step = (typeof STEPS)[number];
export const isStep = (n: unknown): n is Step => STEPS.includes(Number(n) as Step);

/** Spița pe care lucrează omul: a tatălui sau a mamei (spița urmează linia bărbătească). */
export type Focus = "tata" | "mama";
export const isFocus = (s: unknown): s is Focus => s === "tata" || s === "mama";

/** Câte generații în sus caută asistentul: eu, părinții, bunicii, străbunicii. */
export const MAX_GEN = 3;
/** Câte întrebări are foaia de interviu despre goluri (plus cele generale). */
export const MAX_INTREBARI = 10;

export type Om = {
  id: string; givenName: string; surname: string; birthSurname: string | null; sex: "M" | "F" | "U";
  birthYear: number | null; birthPlace: string | null; living: boolean; placeholder: boolean; discreet: boolean;
};
/** Legătura părinte–copil, cum e în tabelul relationship (personA = părinte, personB = copil). */
export type Legatura = { parent: string; child: string };

/** Drumul de la om la strămoș: „” = eu, „f” = tata, „m” = mama, „fm” = mama tatălui, „mff” = tatăl tatălui mamei. */
export type Drum = string;
export type Lipsa = "an" | "loc" | "numeFata";
export type Gol =
  | { kind: "date"; drum: Drum; om: Om; lipsuri: Lipsa[] }
  /** Părintele nu e în arbore deloc (sau e trecut doar ca „Necunoscut”). */
  | { kind: "parinte"; drum: Drum; copil: Om; sex: "M" | "F" | "both"; placeholder?: Om };

export type Stramos = { drum: Drum; om: Om };

/** Părinții unui om: tata și mama. Dintre doi de același fel îl preferăm pe cel care nu e discret (fosta soție a tatălui). */
export function parinti(id: string, legaturi: Legatura[], oameni: Map<string, Om>): { f?: Om; m?: Om } {
  const ps = legaturi.filter((l) => l.child === id).map((l) => oameni.get(l.parent)).filter((x): x is Om => !!x)
    .sort((a, b) => Number(a.discreet) - Number(b.discreet));
  let f = ps.find((p) => p.sex === "M"), m = ps.find((p) => p.sex === "F");
  for (const p of ps) if (p.sex === "U") { if (!f) f = p; else if (!m) m = p; }
  return { ...(f ? { f } : {}), ...(m ? { m } : {}) };
}

/** Strămoșii până la străbunici, cu drumul fiecăruia; cei trecuți „Necunoscut” rămân în listă, dar marcați. */
export function stramosi(eu: string, legaturi: Legatura[], oameni: Map<string, Om>, maxGen = MAX_GEN): Stramos[] {
  const me = oameni.get(eu);
  if (!me) return [];
  const out: Stramos[] = [{ drum: "", om: me }];
  const seen = new Set([eu]);
  for (let i = 0; i < out.length; i++) {
    const { drum, om } = out[i];
    if (drum.length >= maxGen) continue;
    const { f, m } = parinti(om.id, legaturi, oameni);
    for (const [k, p] of [["f", f], ["m", m]] as const) {
      if (!p || seen.has(p.id)) continue;
      seen.add(p.id);
      out.push({ drum: drum + k, om: p });
    }
  }
  return out;
}

/** Ce lipsește din fișa unui om, din ce poate ști familia. Numele de fată se cere doar la femeile din generațiile de sus. */
export function lipsuri(om: Om, drum: Drum): Lipsa[] {
  const out: Lipsa[] = [];
  if (om.birthYear == null) out.push("an");
  if (!om.birthPlace?.trim()) out.push("loc");
  if (om.sex === "F" && drum.length > 0 && !om.birthSurname?.trim()) out.push("numeFata");
  return out;
}

/** Golurile arborelui pe generații: date lipsă la cei trecuți și părinți care lipsesc (până la bunici inclusiv). */
export function goluri(eu: string, legaturi: Legatura[], oameni: Map<string, Om>, maxGen = MAX_GEN): Gol[] {
  const out: Gol[] = [];
  for (const { drum, om } of stramosi(eu, legaturi, oameni, maxGen)) {
    if (!om.placeholder) {
      const l = lipsuri(om, drum);
      if (l.length) out.push({ kind: "date", drum, om, lipsuri: l });
    }
    if (drum.length >= maxGen) continue;
    const { f, m } = parinti(om.id, legaturi, oameni);
    // Lipsesc amândoi (și niciunul nu e trecut „Necunoscut”): un singur rând, „lipsesc părinții”, cu drumul tatălui.
    if (!f && !m) { out.push({ kind: "parinte", drum: drum + "f", copil: om, sex: "both" }); continue; }
    for (const [k, p, sex] of [["f", f, "M"], ["m", m, "F"]] as const) {
      if (!p) out.push({ kind: "parinte", drum: drum + k, copil: om, sex });
      else if (p.placeholder) out.push({ kind: "parinte", drum: drum + k, copil: om, sex, placeholder: p });
    }
  }
  // Întâi generațiile apropiate: ce știu părinții e mai ușor de aflat decât ce știau străbunicii.
  return out.sort((a, b) => a.drum.length - b.drum.length);
}

/** Generația unui drum (0 = eu) și partea (tata / mama) de unde vine. */
export const generatie = (drum: Drum) => drum.length;
export const parte = (drum: Drum): Focus | null => (drum.startsWith("f") ? "tata" : drum.startsWith("m") ? "mama" : null);

/**
 * Pe cine să întrebe omul: cel mai în vârstă dintre cei în viață din aceeași parte a familiei (fără el), apoi cel mai
 * în vârstă din tot arborele. Cine n-are an trecut vine după cei cu an. Fără nimeni în viață: null.
 */
export function peCineSaIntrebe(eu: string, focus: Focus | null, toti: Om[], stramosiList: Stramos[]): Om | null {
  const viu = (o: Om) => o.living && o.id !== eu && !o.placeholder;
  const varsta = (a: Om, b: Om) => (a.birthYear ?? 9999) - (b.birthYear ?? 9999);
  if (focus) {
    const dinParte = stramosiList.filter((s) => parte(s.drum) === focus).map((s) => s.om).filter(viu).sort(varsta);
    if (dinParte[0]) return dinParte[0];
  }
  return toti.filter(viu).sort(varsta)[0] ?? null;
}

/** O întrebare din foaia de interviu despre un gol anume: cheia textului și despre cine e. */
export type Intrebare = { key: "an" | "loc" | "numeFata" | "parinte"; drum: Drum; om: Om | null; copil?: Om; sex?: "M" | "F" | "both" };

/** Foaia de interviu: câte o întrebare pe gol, de la generațiile apropiate în sus, cel mult MAX_INTREBARI. */
export function intrebariInterviu(gs: Gol[], max = MAX_INTREBARI): Intrebare[] {
  const out: Intrebare[] = [];
  for (const g of gs) {
    if (g.kind === "parinte") out.push({ key: "parinte", drum: g.drum, om: null, copil: g.copil, sex: g.sex });
    else for (const l of g.lipsuri) out.push({ key: l, drum: g.drum, om: g.om });
  }
  return out.slice(0, max);
}

/**
 * Numele spiței alese, ca să le căutăm originea. Spița urmează linia bărbătească: la tata, numele tatălui, al bunicului și al
 * străbunicului; la mama, numele de fată al mamei și numele tatălui și bunicului ei. Numele venite prin căsătorie (numele de
 * fată ale soțiilor de pe linie) se arată separat. Fără dubluri, în ordinea generațiilor.
 */
export function numeleSpitei(stramosiList: Stramos[], focus: Focus): { spita: string[]; prinCasatorie: string[] } {
  const by = new Map(stramosiList.map((s) => [s.drum, s.om]));
  const spita: string[] = [], prin: string[] = [];
  const add = (list: string[], n: string | null | undefined) => {
    const v = (n ?? "").trim();
    if (v && !list.some((x) => same(x, v))) list.push(v);
  };
  const mama = by.get("m");
  if (focus === "mama" && mama && !mama.placeholder) add(spita, mama.birthSurname);
  // Bărbații de pe linie: „f”, „ff”, „fff” (la mama: „mf”, „mff”). Soția fiecăruia e mama copilului de pe linie: drumul fără
  // ultima literă + „m” („ff” → „fm”). Soția primului („m”, mama mea) are spița ei, așa că nu o punem aici.
  for (let d = focus === "tata" ? "f" : "mf"; d.length <= MAX_GEN; d += "f") {
    const om = by.get(d);
    if (om && !om.placeholder) add(spita, om.surname);
    const sotia = d.length > 1 ? by.get(d.slice(0, -1) + "m") : undefined;
    if (sotia && !sotia.placeholder) add(prin, sotia.birthSurname || sotia.surname);
  }
  return { spita, prinCasatorie: prin.filter((n) => !spita.some((s) => same(s, n))) };
}

const same = (a: string, b: string) => fold(a) === fold(b);
export const fold = (s: string) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().trim();

/**
 * Locul de origine al spiței: locul nașterii celui mai vechi om de pe linie care îl are trecut. Doar ce scrie în fișă.
 */
export function loculSpitei(stramosiList: Stramos[], focus: Focus): Stramos | null {
  const start = focus === "tata" ? "f" : "m";
  const linie = stramosiList.filter((s) => s.drum.startsWith(start) && /^[fm]f*$/.test(s.drum) && s.om.birthPlace?.trim() && !s.om.placeholder);
  return linie.sort((a, b) => b.drum.length - a.drum.length)[0] ?? null;
}

/**
 * Terminații de nume cu înțeles general cunoscut, arătate doar ca „orientativ” când numele nu e în lista noastră scrisă de
 * mână. Nu spun nimic despre o familie anume.
 */
export const SUFIXE = ["escu", "eanu", "ovici"] as const;
export type Sufix = (typeof SUFIXE)[number];
export function sufixCunoscut(nume: string): Sufix | null {
  const n = fold(nume);
  if (n.length < 6) return null;
  if (n.endsWith("escu")) return "escu";
  if (n.endsWith("eanu") || n.endsWith("anu")) return "eanu";
  if (n.endsWith("ovici") || n.endsWith("evici")) return "ovici";
  return null;
}
