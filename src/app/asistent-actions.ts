"use server";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { and, eq } from "drizzle-orm";
import { db } from "@/db";
import { person, pista, relationship } from "@/db/schema";
import { can, currentUser, roleIn } from "@/lib/access";
import { isAdminUser } from "@/lib/admin";
import { isPlaceholder } from "@/lib/family";
import { Propusa, cereDovada, isStare, sexPropus, seAdauga, sursaDinPista } from "@/lib/asistent-piste";
import { pistaDin } from "@/lib/asistent-db";
import { addRelative, updatePerson } from "./actions";

/**
 * Pistele și ciornele asistentului (Etapa 2, 03.12.2026). Formulare simple: fiecare acțiune scrie un rând și întoarce omul
 * pe pasul lui. Deocamdată doar pentru administratori, ca pagina; după lansare, oricine poate scrie în arbore.
 * „Adaug în arbore” trece prin addRelative / updatePerson, deci are aceleași verificări și limite ca adăugarea de mână.
 */
const UUID = /^[0-9a-f-]{36}$/i;
const str = (f: FormData, k: string, max = 500) => String(f.get(k) ?? "").trim().slice(0, max);
const back = (treeId: string, pas: number, extra = "") => redirect(`/arbore/${treeId}/asistent?pas=${pas}${extra}`);

async function poateScrie(treeId: string) {
  if (!UUID.test(treeId)) return null;
  const me = await currentUser();
  if (!me || !isAdminUser(me)) return null;
  const role = await roleIn(db, treeId, me.id);
  return can(role, "contributor") ? me : null;
}

/** „Urmăresc”: o sugestie din arbore devine pistă (o singură dată pentru aceeași regulă). */
export async function urmaresteSugestie(form: FormData) {
  const treeId = str(form, "treeId", 40);
  const me = await poateScrie(treeId);
  if (!me) back(treeId, 3);
  const rule = str(form, "rule", 120), text = str(form, "text");
  const kind = str(form, "kind", 20) === "sursa" ? "sursa" : "intrebare";
  const personId = UUID.test(str(form, "personId", 40)) ? str(form, "personId", 40) : null;
  if (rule && text) {
    const [exists] = await db.select({ id: pista.id }).from(pista).where(and(eq(pista.treeId, treeId), eq(pista.rule, rule)));
    if (!exists) await db.insert(pista).values({ treeId, personId, kind, text, rule, createdBy: me!.id });
  }
  revalidatePath(`/arbore/${treeId}/asistent`);
  back(treeId, 3);
}

/** „Am auzit ceva”: o pistă scrisă de om, fără persoană propusă. */
export async function adaugaNota(form: FormData) {
  const treeId = str(form, "treeId", 40);
  const me = await poateScrie(treeId);
  const text = str(form, "text");
  if (me && text) await db.insert(pista).values({ treeId, kind: "nota", text, createdBy: me.id });
  revalidatePath(`/arbore/${treeId}/asistent`);
  back(treeId, 3);
}

/** „Am aflat de o persoană”: ciorna, care intră în arbore abia la „Adaug în arbore”. */
export async function adaugaCiorna(form: FormData) {
  const treeId = str(form, "treeId", 40);
  const me = await poateScrie(treeId);
  if (!me) back(treeId, 4);
  const parsed = Propusa.safeParse(Object.fromEntries(["anchorId", "kind", "given", "surname", "birthSurname", "birth", "birthPlace", "sex", "living"].map((k) => [k, str(form, k, 160)])));
  if (!parsed.success) back(treeId, 4, "&eroare=ciorna");
  const p = parsed.data!;
  const [anchor] = await db.select({ id: person.id }).from(person).where(and(eq(person.id, p.anchorId), eq(person.treeId, treeId)));
  if (!anchor) back(treeId, 4, "&eroare=ciorna");
  const heard = str(form, "text");
  const name = [p.given, p.surname].filter(Boolean).join(" ");
  await db.insert(pista).values({ treeId, kind: "persoana", text: heard || name, proposed: { ...p, sex: sexPropus(p) }, createdBy: me!.id });
  revalidatePath(`/arbore/${treeId}/asistent`);
  back(treeId, 4);
}

/**
 * Schimbă starea unei piste. Confirmarea cere dovada (cine a spus sau ce act); se ține minte cine a confirmat și când.
 * Câte o acțiune pe buton (formAction): React nu trimite numele butonului apăsat odată cu formularul.
 */
export async function confirmaFamilie(form: FormData) { await schimbaStare(form, "confirmat-familie"); }
export async function confirmaDocument(form: FormData) { await schimbaStare(form, "confirmat-document"); }
export async function nuSePotriveste(form: FormData) { await schimbaStare(form, "nu-se-potriveste"); }
export async function redeschide(form: FormData) { await schimbaStare(form, "de-verificat"); }

async function schimbaStare(form: FormData, status: string) {
  const treeId = str(form, "treeId", 40), id = str(form, "id", 40), pas = str(form, "pas", 1) === "4" ? 4 : 3;
  const me = await poateScrie(treeId);
  if (!me || !UUID.test(id) || !isStare(status)) back(treeId, pas);
  const dovada = str(form, "dovada");
  if (cereDovada(status as never) && !dovada) back(treeId, pas, `&eroare=dovada&pista=${id}`);
  const p = await pistaDin(db, treeId, id);
  if (!p) back(treeId, pas);
  const now = new Date();
  await db.update(pista).set(cereDovada(status as never)
    ? { status, dovada, confirmedBy: me!.id, confirmedAt: now, updatedAt: now }
    : { status, ...(status === "de-verificat" ? { confirmedBy: null, confirmedAt: null } : {}), updatedAt: now })
    .where(eq(pista.id, id));
  // Persoana trecută deja în arbore din această ciornă: „Sursa informației” urmează starea, dacă nu a rescris-o nimeni de mână.
  if (p!.kind === "persoana" && p!.personId && status !== "nu-se-potriveste") {
    const [x] = await db.select({ src: person.infoSource }).from(person).where(and(eq(person.id, p!.personId), eq(person.treeId, treeId)));
    const vechi = sursaDinPista(p!.status as never, p!.dovada, p!.text);
    if (x && (x.src ?? "") === vechi) {
      await db.update(person).set({ infoSource: sursaDinPista(status as never, cereDovada(status as never) ? dovada : null, p!.text) }).where(eq(person.id, p!.personId));
    }
  }
  revalidatePath(`/arbore/${treeId}/asistent`);
  if (p!.personId) revalidatePath(`/arbore/${treeId}/persoana/${p!.personId}`);
  back(treeId, pas);
}

/**
 * „Adaug în arbore”: ciorna devine persoană, prin aceeași funcție ca „+ Adaugă rudă” (drepturi, limite de plan, istoric).
 * Un părinte trecut doar „Necunoscut” se completează pe loc, în loc să apară un al doilea tată sau o a doua mamă.
 * Sursa informației arată de unde vine; o pistă încă neconfirmată lasă semnul „de verificat” pe fișă.
 */
export async function adaugaInArbore(form: FormData) {
  const treeId = str(form, "treeId", 40), id = str(form, "id", 40);
  const me = await poateScrie(treeId);
  if (!me || !UUID.test(id)) back(treeId, 4);
  const row = await pistaDin(db, treeId, id);
  if (!row || !seAdauga(row) || !isStare(row.status)) back(treeId, 4);
  const p = Propusa.parse(row!.proposed);
  const fields: Record<string, string> = {
    treeId, given: p.given, surname: p.surname, birthSurname: p.birthSurname, birth: p.birth, birthPlace: p.birthPlace,
    sex: sexPropus(p), living: p.living, infoSource: sursaDinPista(row!.status as never, row!.dovada, row!.text),
  };
  const fd = (extra: Record<string, string>) => { const f = new FormData(); for (const [k, v] of Object.entries({ ...fields, ...extra })) f.set(k, v); return f; };

  let placeholder: { id: string; notes: string | null } | undefined;
  if (p.kind === "father" || p.kind === "mother") {
    const parents = await db.select({ id: person.id, sex: person.sex, given: person.givenName, notes: person.notes }).from(relationship)
      .innerJoin(person, eq(person.id, relationship.personA))
      .where(and(eq(relationship.type, "parent_child"), eq(relationship.personB, p.anchorId), eq(relationship.treeId, treeId)));
    placeholder = parents.find((x) => x.sex === (p.kind === "father" ? "M" : "F") && isPlaceholder(x.given));
  }
  const res = placeholder
    ? { ...(await updatePerson(null, fd({ personId: placeholder.id, notes: placeholder.notes ?? "" }))), id: placeholder.id }
    : await addRelative(null, fd({ anchorId: p.anchorId, kind: p.kind }));
  if ("error" in res && res.error) back(treeId, 4, `&eroare=adaugare&msg=${encodeURIComponent(String(res.error).slice(0, 200))}`);
  const newId = (res as { id?: string }).id;
  if (newId) await db.update(pista).set({ proposed: { ...p, addedId: newId }, personId: newId, updatedAt: new Date() }).where(eq(pista.id, id));
  revalidatePath(`/arbore/${treeId}/asistent`);
  back(treeId, 4, newId ? `&adaugat=${newId}` : "");
}
