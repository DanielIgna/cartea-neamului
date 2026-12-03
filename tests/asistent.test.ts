import { describe, expect, it } from "vitest";
import {
  goluri, intrebariInterviu, loculSpitei, numeleSpitei, parinti, peCineSaIntrebe, stramosi, sufixCunoscut, type Legatura, type Om,
} from "@/lib/asistent";
import { cautaNume, contextLoc, explicaNume } from "@/lib/asistent-nume";
import { Propusa, cereDovada, isStare, ordine, seAdauga, sexPropus, sugestii, sursaDinPista } from "@/lib/asistent-piste";

const om = (id: string, o: Partial<Om> = {}): Om => ({
  id, givenName: id, surname: "", birthSurname: null, sex: "U", birthYear: 1950, birthPlace: "Huedin", living: false,
  placeholder: false, discreet: false, ...o,
});

// Daniel → Avram (tata) + Floarea (mama); Avram → Ion Igna + Maria (n. Pop); Floarea → Iosif Todea + Ana.
const oameni = new Map<string, Om>([
  ["dan", om("dan", { sex: "M", surname: "Igna", birthYear: 1985, living: true })],
  ["avram", om("avram", { sex: "M", surname: "Igna", birthYear: 1955, living: true })],
  ["floarea", om("floarea", { sex: "F", surname: "Igna", birthSurname: "Todea", birthYear: 1960, living: true })],
  ["valeria", om("valeria", { sex: "F", surname: "Igna", discreet: true })],
  ["ion", om("ion", { sex: "M", surname: "Igna", birthYear: 1925, birthPlace: "Sâncraiu" })],
  ["maria", om("maria", { sex: "F", surname: "Igna", birthSurname: null, birthYear: null })],
  ["iosif", om("iosif", { sex: "M", surname: "Todea", birthPlace: null })],
  ["ana", om("ana", { sex: "F", surname: "Todea", birthSurname: "Pop" })],
  ["nec", om("nec", { givenName: "Necunoscut", sex: "M", placeholder: true })],
]);
const legaturi: Legatura[] = [
  { parent: "avram", child: "dan" }, { parent: "floarea", child: "dan" },
  { parent: "ion", child: "avram" }, { parent: "maria", child: "avram" },
  { parent: "iosif", child: "floarea" }, { parent: "ana", child: "floarea" },
  { parent: "nec", child: "ion" },
];

describe("asistentul: pasul 1", () => {
  it("strămoșii vin cu drumul lor, până la străbunici", () => {
    const st = stramosi("dan", legaturi, oameni);
    expect(st.map((s) => `${s.drum}:${s.om.id}`)).toEqual([":dan", "f:avram", "m:floarea", "ff:ion", "fm:maria", "mf:iosif", "mm:ana", "fff:nec"]);
  });

  it("dintre două mame o alege pe cea care nu e discretă", () => {
    const l = [...legaturi, { parent: "valeria", child: "dan" }];
    expect(parinti("dan", l, oameni).m?.id).toBe("floarea");
  });

  it("golurile: date lipsă, nume de fată și părinți lipsă sau „Necunoscut”, de la generațiile apropiate în sus", () => {
    const gs = goluri("dan", legaturi, oameni);
    const s = gs.map((g) => (g.kind === "date" ? `${g.om.id}:${g.lipsuri.join("+")}` : `parinte:${g.drum}${g.placeholder ? "?" : ""}${g.sex === "both" ? "=both" : ""}`));
    expect(s).toEqual(["maria:an+numeFata", "iosif:loc", "parinte:fff?", "parinte:ffm", "parinte:fmf=both", "parinte:mff=both", "parinte:mmf=both"]);
    // Nimeni nu e inventat: fiecare gol e despre un om care există sau despre un părinte care lipsește.
    expect(gs.every((g) => (g.kind === "date" ? oameni.has(g.om.id) : oameni.has(g.copil.id)))).toBe(true);
  });

  it("foaia de interviu are cel mult 10 întrebări despre goluri", () => {
    const qs = intrebariInterviu(goluri("dan", legaturi, oameni));
    expect(qs.length).toBeLessThanOrEqual(10);
    expect(qs[0]).toMatchObject({ key: "an", drum: "fm" });
  });

  it("pe cine să întrebe: cel mai în vârstă om în viață din partea aleasă, fără el", () => {
    const st = stramosi("dan", legaturi, oameni);
    expect(peCineSaIntrebe("dan", "tata", [...oameni.values()], st)?.id).toBe("avram");
    expect(peCineSaIntrebe("dan", "mama", [...oameni.values()], st)?.id).toBe("floarea");
    expect(peCineSaIntrebe("dan", null, [...oameni.values()], st)?.id).toBe("avram");
  });
});

describe("asistentul: pasul 2", () => {
  const st = stramosi("dan", legaturi, oameni);

  it("spița tatălui urmează numele de la tată la fiu; numele de fată ale soțiilor vin separat", () => {
    expect(numeleSpitei(st, "tata")).toEqual({ spita: ["Igna"], prinCasatorie: [] });
  });

  it("spița mamei: numele ei de fată, apoi al tatălui ei; mama mamei aduce numele ei de fată", () => {
    expect(numeleSpitei(st, "mama")).toEqual({ spita: ["Todea"], prinCasatorie: ["Pop"] });
  });

  it("locul spiței e al celui mai vechi om de pe linie care îl are trecut", () => {
    expect(loculSpitei(st, "tata")?.om.id).toBe("ion");
    expect(loculSpitei(st, "mama")?.om.id).toBe("floarea");
  });

  it("numele din lista verificată se găsesc fără diacritice; celelalte nu sunt ghicite", () => {
    expect(cautaNume("igna")?.name).toBe("Igna");
    expect(explicaNume("Todea").kind).toBe("gasit");
    expect(explicaNume("Zzqxescu")).toEqual({ kind: "sufix", name: "Zzqxescu", sufix: "escu" });
    expect(explicaNume("Zzqx")).toEqual({ kind: "necunoscut", name: "Zzqx" });
  });

  it("terminațiile cunoscute, doar la nume destul de lungi", () => {
    expect(sufixCunoscut("Popescu")).toBe("escu");
    expect(sufixCunoscut("Munteanu")).toBe("eanu");
    expect(sufixCunoscut("Popovici")).toBe("ovici");
    expect(sufixCunoscut("Ianu")).toBeNull();
  });

  it("județul dă regiunea istorică și actele de acolo", () => {
    const cj = contextLoc("CJ");
    expect(cj?.county.name).toBe("Cluj");
    expect(cj?.regions.map((r) => r.key)).toContain("transilvania");
    expect(cj?.civil.join(" ")).toMatch(/1895/);
    expect(contextLoc("XX")).toBeNull();
  });
});

describe("asistent, Etapa 2: piste și ciorne", () => {
  const A = "11111111-1111-4111-8111-111111111111";
  const ciorna = (o: Record<string, unknown> = {}) => ({ anchorId: A, kind: "father", given: "Ion", ...o });

  it("stările: doar confirmările cer dovada", () => {
    expect(isStare("de-verificat")).toBe(true);
    expect(isStare("altceva")).toBe(false);
    expect(cereDovada("confirmat-familie")).toBe(true);
    expect(cereDovada("confirmat-document")).toBe(true);
    expect(cereDovada("nu-se-potriveste")).toBe(false);
  });

  it("ciorna cere prenumele și o legătură cunoscută; restul are valori goale", () => {
    expect(Propusa.safeParse(ciorna({ given: " " })).success).toBe(false);
    expect(Propusa.safeParse(ciorna({ kind: "cousin" })).success).toBe(false);
    const p = Propusa.parse(ciorna());
    expect(p).toMatchObject({ surname: "", birth: "", sex: "U", living: "" });
  });

  it("sexul vine din legătură la tată și mamă", () => {
    expect(sexPropus({ kind: "father", sex: "F" })).toBe("M");
    expect(sexPropus({ kind: "mother", sex: "U" })).toBe("F");
    expect(sexPropus({ kind: "sibling", sex: "F" })).toBe("F");
  });

  it("sursa arată dacă informația e încă de verificat și de unde se știe", () => {
    expect(sursaDinPista("de-verificat", null, "a zis mătușa")).toBe("De verificat (asistent): a zis mătușa");
    expect(sursaDinPista("confirmat-document", "certificat de naștere 1925", "x")).toBe("Asistent: certificat de naștere 1925");
    expect(sursaDinPista("de-verificat", null, "a".repeat(900)).length).toBe(500);
  });

  it("se adaugă doar o ciornă netrecută și nerespinsă", () => {
    expect(seAdauga({ kind: "persoana", status: "de-verificat", proposed: ciorna() })).toBe(true);
    expect(seAdauga({ kind: "persoana", status: "nu-se-potriveste", proposed: ciorna() })).toBe(false);
    expect(seAdauga({ kind: "persoana", status: "confirmat-familie", proposed: ciorna({ addedId: A }) })).toBe(false);
    expect(seAdauga({ kind: "nota", status: "de-verificat", proposed: null })).toBe(false);
  });

  it("sugestiile vin din goluri, fără cele deja urmărite", () => {
    const gs = goluri("dan", legaturi, oameni);
    const toate = sugestii(gs, new Set(), 100);
    expect(toate.length).toBe(gs.length);
    const prima = toate[0];
    const fara = sugestii(gs, new Set([prima.rule]), 100);
    expect(fara.length).toBe(toate.length - 1);
    expect(fara.some((s) => s.rule === prima.rule)).toBe(false);
    expect(sugestii(gs, new Set(), 2).length).toBeLessThanOrEqual(2);
    for (const s of toate) if (s.kind === "parinte") expect(["father", "mother", "both"]).toContain(s.legatura);
  });

  it("ordinea: deschise, confirmate, respinse; cele noi primele", () => {
    const d = (s: string, t: number) => ({ status: s, createdAt: new Date(t) });
    const r = ordine([d("nu-se-potriveste", 5), d("confirmat-familie", 4), d("de-verificat", 1), d("de-verificat", 3)]);
    expect(r.map((x) => `${x.status}:${x.createdAt.getTime()}`)).toEqual(["de-verificat:3", "de-verificat:1", "confirmat-familie:4", "nu-se-potriveste:5"]);
  });
});
