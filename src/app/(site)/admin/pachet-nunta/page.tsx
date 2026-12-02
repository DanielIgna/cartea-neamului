import Link from "next/link";
import { db } from "@/db";
import { requireAdmin } from "@/lib/admin-access";
import { AdminNav } from "@/components/admin/ui";
import { BUNDLE_PATH, BUNDLE_SIZES, bundlePrice } from "@/lib/pachet-nunta";
import { bundleSettings, recentBundles } from "@/lib/pachet-nunta-server";
import { shopPaymentsReady } from "@/lib/invitatii-nunta-server";
import { saveBundleSettingsAction } from "@/app/pachet-nunta-actions";

export const dynamic = "force-dynamic";
export const metadata = { title: "Pachet de nuntă · Admin" };

const day = (d: Date | string) => new Intl.DateTimeFormat("ro", { dateStyle: "medium", timeZone: "Europe/Bucharest" }).format(typeof d === "string" ? new Date(`${d}T12:00:00Z`) : d);
const money = (minor: number, cur: string) => `${(minor / 100).toLocaleString("ro", { maximumFractionDigits: 2 })} ${cur === "ron" ? "lei" : cur.toUpperCase()}`;

/**
 * Admin → Pachet de nuntă (02.12.2026): pornit/oprit, prețurile celor trei pachete, pachetele vândute cu câte coduri s-au activat
 * și partenerul care l-a recomandat (sală, fotograf), cu comisionul socotit doar pentru raport: se plătește din afara site-ului
 * până la Etapa 4. Codurile apar și în Coduri de activare, la sursa „nunta”.
 */
export default async function AdminPachetNunta({ searchParams }: { searchParams: Promise<Record<string, string | undefined>> }) {
  await requireAdmin("/admin/pachet-nunta");
  const q = await searchParams;
  const [s, rows] = await Promise.all([bundleSettings(db), recentBundles(db)]);
  const byPartner = new Map<string, { n: number; lei: number; eur: number; com: number; comEur: number }>();
  for (const r of rows) {
    if (!r.partner) continue;
    const x = byPartner.get(r.partner) ?? { n: 0, lei: 0, eur: 0, com: 0, comEur: 0 };
    x.n++;
    if (r.currency === "ron") { x.lei += r.amount / 100; x.com += r.commission; } else { x.eur += r.amount / 100; x.comEur += r.commission; }
    byPartner.set(r.partner, x);
  }
  const codes = rows.reduce((a, r) => ({ sold: a.sold + r.size, used: a.used + r.used }), { sold: 0, used: 0 });
  return (
    <section className="stack">
      <AdminNav active="pachet-nunta" />
      {q.ok && <p className="cc-ok" role="status">Am salvat.</p>}
      <div className="card">
        <p className="muted" style={{ marginTop: 0, maxWidth: "80ch" }}>
          Mirii cumpără fără cont un pachet de coduri Basic pe 1 an pentru familiile invitate (<a href={BUNDLE_PATH} target="_blank">{BUNDLE_PATH}</a>).
          Codurile se pot activa pe /activare până la 90 de zile după nuntă și apar și în <Link href="/admin/coduri-activare?sursa=nunta">Coduri de activare</Link>, la sursa „nunta”.
          Sălile și fotografii recomandă pachetul cu legătura lor din <Link href="/admin/parteneri">City Partners</Link> (/r/&lt;cod&gt; sau {BUNDLE_PATH}?p=&lt;cod&gt;).
        </p>
        <p style={{ marginBottom: 0 }}><b>{rows.length}</b> pachete · <b>{codes.sold}</b> coduri vândute · <b>{codes.used}</b> activate
          {!shopPaymentsReady() && <span className="err"> · Stripe nu e gata în acest mediu (plățile sunt oprite aici)</span>}</p>
      </div>

      <div className="card">
        <h3 style={{ marginTop: 0 }}>Pornire și prețuri</h3>
        <form action={saveBundleSettingsAction} className="form">
          <label className="check"><input type="checkbox" name="on" defaultChecked={s.on} /> Comenzile sunt pornite</label>
          <div className="tbl-wrap">
            <table className="tbl">
              <thead><tr><th>Pachet</th><th>Lei</th><th>Euro</th><th>Pe cod</th></tr></thead>
              <tbody>
                {BUNDLE_SIZES.map((n) => (
                  <tr key={n}>
                    <td>{n} de coduri</td>
                    <td><input name={`lei_${n}`} inputMode="decimal" defaultValue={s.prices[`${n}`].lei} style={{ width: 90 }} /></td>
                    <td><input name={`eur_${n}`} inputMode="decimal" defaultValue={s.prices[`${n}`].eur} style={{ width: 90 }} /></td>
                    <td className="muted">{bundlePrice(s, n, "ro").perCode} · {bundlePrice(s, n, "en-GB").perCode}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="muted" style={{ margin: 0 }}>Scrie prețuri rotunde, fără zecimale (Daniel, 02.12.2026: 449 / 749 / 1.089 lei, 90 / 150 / 220 €). Basic costă 69 lei / 14 € pe an. PFA, fără TVA.</p>
          <div className="actions"><button className="btn primary">Salvează</button></div>
        </form>
      </div>

      {byPartner.size > 0 && (
        <div className="card">
          <h3 style={{ marginTop: 0 }}>Pe parteneri (comision de decontat în afara site-ului)</h3>
          <div className="tbl-wrap">
            <table className="tbl">
              <thead><tr><th>Partener</th><th>Pachete</th><th>Încasat</th><th>Comision</th></tr></thead>
              <tbody>
                {[...byPartner].map(([name, x]) => (
                  <tr key={name}><td>{name}</td><td>{x.n}</td><td>{x.lei ? `${x.lei} lei` : ""}{x.lei && x.eur ? " + " : ""}{x.eur ? `${x.eur} €` : ""}</td>
                    <td>{x.com ? `${x.com.toFixed(2)} lei` : ""}{x.com && x.comEur ? " + " : ""}{x.comEur ? `${x.comEur.toFixed(2)} €` : ""}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      <div className="card">
        <h3 style={{ marginTop: 0 }}>Pachetele</h3>
        {rows.length === 0 ? <p className="muted" style={{ marginBottom: 0 }}>Încă niciun pachet vândut.</p> : (
          <div className="tbl-wrap">
            <table className="tbl stacked">
              <thead><tr><th>Cumpărat</th><th>Miri</th><th>Nunta</th><th>Coduri</th><th>Activate</th><th>Plătit</th><th>Partener</th><th>Email</th></tr></thead>
              <tbody>
                {rows.map((r) => (
                  <tr key={r.id}>
                    <td data-label="Cumpărat">{day(r.createdAt)}</td>
                    <td data-label="Miri">{r.couple || "–"}</td>
                    <td data-label="Nunta">{day(r.eventDate)}</td>
                    <td data-label="Coduri">{r.size}</td>
                    <td data-label="Activate">{r.used}</td>
                    <td data-label="Plătit">{money(r.amount, r.currency)}</td>
                    <td data-label="Partener">{r.partner ? `${r.partner} (${r.commissionPct ?? 0}%)` : "–"}</td>
                    <td data-label="Email">{r.email}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </section>
  );
}
