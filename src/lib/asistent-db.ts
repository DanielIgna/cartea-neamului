/**
 * Asistentul de creare a arborelui: citirea arborelui (oamenii și legăturile părinte–copil) și sesiunea fiecărui om.
 * Logica e în src/lib/asistent.ts (pură, testată).
 */
import { and, desc, eq, inArray } from "drizzle-orm";
import type { Db } from "@/db";
import { asistentSesiune, person, pista, relationship } from "@/db/schema";
import { isPlaceholder } from "./family";
import { isFocus, isStep, type Focus, type Legatura, type Om, type Step } from "./asistent";

const an = (d: string | null) => (d ? Number(d.slice(0, 4)) || null : null);

export async function oameniDinArbore(db: Pick<Db, "select">, treeId: string) {
  const rows = await db.select({
    id: person.id, givenName: person.givenName, surname: person.surname, birthSurname: person.birthSurname, sex: person.sex,
    birthFrom: person.birthFrom, birthPlace: person.birthPlace, living: person.living, discreet: person.discreet, claimedBy: person.claimedByUserId,
  }).from(person).where(eq(person.treeId, treeId));
  const rels = await db.select({ parent: relationship.personA, child: relationship.personB }).from(relationship)
    .where(and(eq(relationship.treeId, treeId), eq(relationship.type, "parent_child")));
  const oameni = new Map<string, Om>(rows.map((r) => [r.id, {
    id: r.id, givenName: r.givenName, surname: r.surname, birthSurname: r.birthSurname, sex: r.sex, birthYear: an(r.birthFrom),
    birthPlace: r.birthPlace, living: r.living, placeholder: isPlaceholder(r.givenName), discreet: r.discreet,
  }]));
  const legaturi: Legatura[] = rels;
  return { oameni, legaturi, claimed: new Map(rows.filter((r) => r.claimedBy).map((r) => [r.claimedBy!, r.id])) };
}

export type Sesiune = { step: Step; focus: Focus };

export async function sesiune(db: Pick<Db, "select">, userId: string, treeId: string): Promise<Sesiune | null> {
  const [r] = await db.select({ step: asistentSesiune.step, focus: asistentSesiune.focus }).from(asistentSesiune)
    .where(and(eq(asistentSesiune.userId, userId), eq(asistentSesiune.treeId, treeId)));
  return r ? { step: isStep(r.step) ? r.step : 1, focus: isFocus(r.focus) ? r.focus : "tata" } : null;
}

/** Unde a rămas omul: pasul și spița. Un singur rând pe om și arbore. */
export async function salveazaSesiune(db: Pick<Db, "insert">, userId: string, treeId: string, s: Sesiune, now = new Date()) {
  await db.insert(asistentSesiune).values({ userId, treeId, step: s.step, focus: s.focus, updatedAt: now })
    .onConflictDoUpdate({ target: [asistentSesiune.userId, asistentSesiune.treeId], set: { step: s.step, focus: s.focus, updatedAt: now } });
}

/* ---------- Pistele (Etapa 2) ---------- */

export type PistaRow = typeof pista.$inferSelect;

export async function pisteDinArbore(db: Pick<Db, "select">, treeId: string): Promise<PistaRow[]> {
  return db.select().from(pista).where(eq(pista.treeId, treeId)).orderBy(desc(pista.createdAt)).limit(200);
}

/** Câte ciorne încă neconfirmate au trecut această persoană în arbore (semnul „de verificat” din fișă). */
export async function deVerificatPentru(db: Pick<Db, "select">, treeId: string, personId: string): Promise<number> {
  const rows = await db.select({ id: pista.id }).from(pista)
    .where(and(eq(pista.treeId, treeId), eq(pista.personId, personId), eq(pista.kind, "persoana"), inArray(pista.status, ["de-verificat", "nu-se-potriveste"])));
  return rows.length;
}

export async function pistaDin(db: Pick<Db, "select">, treeId: string, id: string): Promise<PistaRow | null> {
  const [r] = await db.select().from(pista).where(and(eq(pista.id, id), eq(pista.treeId, treeId)));
  return r ?? null;
}
