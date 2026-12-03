import { count, countDistinct, isNotNull, sql } from "drizzle-orm";
import { db } from "@/db";
import { asistentSesiune, pista } from "@/db/schema";
import { requireAdmin } from "@/lib/admin-access";
import { AdminNav } from "@/components/admin/ui";
import { ensureSchema } from "@/lib/bootstrap";
import { numeCerute } from "@/lib/asistent-nume";

export const dynamic = "force-dynamic";
export const metadata = { title: "Asistentul arborelui · Admin" };

const STARE: Record<string, string> = {
  "de-verificat": "De verificat", "confirmat-familie": "Confirmat de familie", "confirmat-document": "Confirmat de un act", "nu-se-potriveste": "Nu se potrivește",
};

/**
 * Admin → Asistentul arborelui (Etapa 3, 03.12.2026): cât e folosit (oameni, arbori, piste, persoane adăugate) și numele de
 * familie pe care oamenii le-au căutat, dar pentru care nu avem încă o explicație verificată (de scris în content/nume).
 * Nu arată arborii oamenilor, doar numărători și nume de familie.
 */
export default async function AdminAsistent() {
  await requireAdmin("/admin/asistent");
  await ensureSchema();
  const [[ses], stari, [adaugate], [confirmate], [cuPiste], cerute] = await Promise.all([
    db.select({ oameni: countDistinct(asistentSesiune.userId), arbori: countDistinct(asistentSesiune.treeId) }).from(asistentSesiune),
    db.select({ status: pista.status, n: count() }).from(pista).groupBy(pista.status),
    db.select({ n: count() }).from(pista).where(sql`${pista.kind} = 'persoana' and ${pista.proposed} ->> 'addedId' is not null`),
    db.select({ n: count() }).from(pista).where(isNotNull(pista.confirmedAt)),
    db.select({ n: countDistinct(pista.treeId) }).from(pista),
    numeCerute(db),
  ]);
  const nume = Object.values(cerute).sort((a, b) => b.count - a.count || b.last.localeCompare(a.last));
  const total = stari.reduce((s, x) => s + Number(x.n), 0);
  return (
    <section className="stack">
      <AdminNav active="asistent" />
      <div className="card">
        <h2 style={{ marginTop: 0 }}>Asistentul arborelui</h2>
        <p className="muted" style={{ maxWidth: "80ch" }}>
          Pagina cu 4 pași din fiecare arbore (/arbore/…/asistent): ce lipsește până la străbunici, originea numelui și locul, piste de verificat și
          adăugare în arbore. Fără AI: totul vine din arbore și din paginile verificate ale site-ului. Aici sunt doar numărători, nu arborii oamenilor.
        </p>
        <ul>
          <li><b>{Number(ses?.oameni ?? 0)}</b> oameni l-au deschis, în <b>{Number(ses?.arbori ?? 0)}</b> arbori.</li>
          <li><b>{total}</b> piste în <b>{Number(cuPiste?.n ?? 0)}</b> arbori: {stari.length === 0 ? "niciuna încă" : stari.map((x) => `${STARE[x.status] ?? x.status} ${x.n}`).join(" · ")}.</li>
          <li><b>{Number(confirmate?.n ?? 0)}</b> confirmate cu dovadă; <b>{Number(adaugate?.n ?? 0)}</b> persoane trecute în arbore din ciorne.</li>
        </ul>
      </div>
      <div className="card">
        <h3 style={{ marginTop: 0 }}>Nume de familie fără explicație</h3>
        <p className="muted" style={{ maxWidth: "80ch" }}>
          Numele pe care oamenii le au în spiță, dar pentru care nu avem încă o pagină verificată. Asistentul le-a spus cinstit „nu avem încă”.
          Cele de sus merită scrise primele în content/nume (apoi apar singure în asistent și pe /nume).
        </p>
        {nume.length === 0 ? <p className="muted">Niciunul încă.</p> : (
          <table className="tbl">
            <thead><tr><th>Nume</th><th>De câte ori</th><th>Ultima dată</th></tr></thead>
            <tbody>
              {nume.slice(0, 200).map((x) => (
                <tr key={x.name}><td>{x.name}</td><td>{x.count}</td><td>{x.last.slice(0, 10)}</td></tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </section>
  );
}
