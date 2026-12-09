import { db } from "@/db";
import { requireAdmin } from "@/lib/admin-access";
import { AdminNav } from "@/components/admin/ui";
import { ensureSchema } from "@/lib/bootstrap";
import { emailReady } from "@/lib/email";
import { SITE_URL } from "@/lib/site-url";
import { answers, nonPayers, parereLink, parereMessage, PARERE_TEXT, REASONS } from "@/lib/parere";
import { adminMarkParere, adminSendParere } from "@/app/parere-actions";

export const dynamic = "force-dynamic";
export const metadata = { title: "Părerea neplătitorilor · Admin" };

const day = (d: Date) => new Intl.DateTimeFormat("ro-RO", { dateStyle: "medium", timeZone: "Europe/Bucharest" }).format(d);

/**
 * Admin → Părerea neplătitorilor (Daniel, 09.12.2026): fiecare cont real care n-a plătit niciodată (fără test și fără „Acces gratuit”),
 * cu un mesaj personal gata scris spre formularul scurt /parere. Daniel îl trimite de pe site sau din emailul lui; o cerere pe om.
 * Sus, răspunsurile primite și câte sunt pe fiecare motiv. Nu pleacă nimic singur.
 */
export default async function AdminParere() {
  await requireAdmin("/admin/parere");
  await ensureSchema();
  const [people, got] = await Promise.all([nonPayers(db), answers(db)]);
  const asked = people.filter((p) => p.askedAt).length;
  const withTree = people.filter((p) => p.persons > 0).length;
  const ro = PARERE_TEXT.ro.reasons;
  return (
    <section className="stack">
      <AdminNav active="parere" />
      <div className="card">
        <h2 style={{ marginTop: 0 }}>Părerea neplătitorilor</h2>
        <p className="muted" style={{ maxWidth: "80ch" }}>
          Conturile reale care n-au plătit niciodată (fără conturile de test și fără „Acces gratuit”). Fiecare are un mesaj personal, de la tine,
          spre un formular de 20 de secunde: un motiv (preț, neclar, timp, lipsește ceva, problemă la plată, îmi ajunge gratuitul, altceva) și câteva cuvinte.
          Mesajul nu are prețuri și nici reduceri, e o întrebare. O singură cerere pe om. Nu pleacă nimic singur.
          {emailReady() ? "" : " Fără RESEND_API_KEY butonul „Trimite de pe site” nu trimite; folosește „Deschide în email”."}
        </p>
        <div className="stats">
          <div className="stat"><div className="stat-label">N-au plătit</div><div className="stat-value">{people.length}</div></div>
          <div className="stat"><div className="stat-label">Cu arbore pornit</div><div className="stat-value">{withTree}</div></div>
          <div className="stat"><div className="stat-label">Întrebați</div><div className="stat-value">{asked}</div></div>
          <div className="stat"><div className="stat-label">Răspunsuri</div><div className="stat-value">{got.items.length}</div></div>
        </div>
      </div>

      <div className="card">
        <h2 style={{ marginTop: 0 }}>Ce răspund</h2>
        {got.items.length === 0 ? <p className="muted">Încă niciun răspuns.</p> : (
          <>
            <div className="tbl-wrap"><table className="tbl">
              <thead><tr><th>Motivul</th><th>Câți</th></tr></thead>
              <tbody>{REASONS.filter((r) => got.byReason[r] > 0).sort((a, b) => got.byReason[b] - got.byReason[a]).map((r) => (
                <tr key={r}><td>{ro[r]}</td><td className="tight">{got.byReason[r]}</td></tr>
              ))}</tbody>
            </table></div>
            <ul className="small" style={{ paddingLeft: 18 }}>
              {got.items.map((a) => (
                <li key={a.id} style={{ margin: "8px 0" }}><b>{a.name}</b> <span className="muted">({a.email}, {day(a.createdAt)})</span>: {ro[a.reason]}
                  {a.message && <div style={{ whiteSpace: "pre-wrap" }}>„{a.message}”</div>}</li>
              ))}
            </ul>
          </>
        )}
      </div>

      {people.length === 0 && <p className="muted">Nu e niciun cont real fără plată.</p>}
      {people.map((p) => {
        const m = parereMessage(p.name, p.locale, p.persons, parereLink(SITE_URL, p.id));
        return (
          <details key={p.id} className="card">
            <summary style={{ cursor: "pointer" }}>
              <b>{p.name}</b> <span className="muted small">{p.email} · cont din {day(p.createdAt)} · {p.trees} {p.trees === 1 ? "arbore" : "arbori"}, {p.persons} persoane
                · {p.last ? `ultima intrare ${day(p.last)}` : "fără intrare"}{p.locale !== "ro" ? ` · limba ${p.locale}` : ""}</span>{" "}
              {p.answers > 0 ? <span className="pill ok">a răspuns</span> : p.askedAt ? <span className="pill">întrebat {day(p.askedAt)}</span> : null}
            </summary>
            {p.askedAt ? <p className="muted small">I-ai cerut deja părerea pe {day(p.askedAt)}. O singură cerere pe om.</p> : (
              <>
                <form action={adminSendParere} className="form">
                  <input type="hidden" name="userId" value={p.id} />
                  <label>Subiect<input name="subject" defaultValue={m.subject} maxLength={140} required /></label>
                  <label>Mesaj (schimbă-l cum vrei; legătura spre formular rămâne și ca buton sub mesaj)
                    <textarea name="body" rows={9} defaultValue={m.body} maxLength={3000} required /></label>
                  <div className="actions">
                    <button className="btn primary">Trimite de pe site</button>
                    <a className="btn" href={`mailto:${encodeURIComponent(p.email)}?subject=${encodeURIComponent(m.subject)}&body=${encodeURIComponent(m.body)}`}>Deschide în email</a>
                  </div>
                </form>
                <form action={adminMarkParere} className="form" style={{ marginTop: 6 }}>
                  <input type="hidden" name="userId" value={p.id} />
                  <button className="btn small">Am trimis din emailul meu</button>
                </form>
                <p className="muted small" style={{ marginBottom: 0 }}>{p.news ? "A spus „Da” la sfaturile pe email." : "N-a spus „Da” la sfaturile pe email: e doar o întrebare personală, o dată, fără reclamă."} Răspunsul la email vine la adresa ta.</p>
              </>
            )}
          </details>
        );
      })}
    </section>
  );
}
