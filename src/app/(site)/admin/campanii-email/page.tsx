import Link from "next/link";
import { db } from "@/db";
import { requireAdmin } from "@/lib/admin-access";
import { automationSwitches } from "@/lib/autonomie";
import {
  MEMENTO_DAYS, SEASONS, SEASON_LABEL, buildMail, campaignSettings, campaignStats, isSeason, offersConsentCount, planCampaigns, upcomingSeasons,
  type Planned,
} from "@/lib/campanii-email";
import { emailReady } from "@/lib/email";
import { planSettings } from "@/lib/plans";
import { stripeReady } from "@/lib/plati";
import { SITE_URL } from "@/lib/site-url";
import { AdminNav, Status, day } from "@/components/admin/ui";
import { addOffer, changeOffer, saveSettings, sendSample } from "./actions";

export const dynamic = "force-dynamic";
export const metadata = { title: "Emailuri către neplătitori · Admin" };

const KIND_LABEL = { memento: "Memento", sezon: "Sezon", partener: "Partener" } as const;
const label = (k: string) => {
  const [kind, key] = k.split(":");
  if (kind === "memento") return `Memento, ziua ${key} după probă`;
  if (kind === "sezon") { const s = key.replace(/-\d{4}$/, ""); return `Sezon: ${isSeason(s) ? SEASON_LABEL[s].title : s} ${key.slice(-4)}`; }
  return `Ofertă partener (${key})`;
};
const fmt = (d: Date) => new Intl.DateTimeFormat("ro-RO", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" }).format(d);

/**
 * Admin → Emailuri către neplătitori (src/lib/campanii-email.ts): ce e pornit, cine ar primi ce azi (fără să trimită),
 * calendarul de sezon cu codurile, mementourile, ofertele partenerilor și un exemplu trimis doar adminului.
 */
export default async function AdminCampanii({ searchParams }: { searchParams: Promise<Record<string, string | undefined>> }) {
  const me = await requireAdmin("/admin/campanii-email");
  const q = await searchParams;
  const now = new Date();
  const [s, sw, ps, stats, consents] = await Promise.all([campaignSettings(db), automationSwitches(db), planSettings(db), campaignStats(db), offersConsentCount(db)]);
  const plan = await planCampaigns(db, now, s);
  const byKey = new Map<string, number>();
  for (const p of plan.planned) byKey.set(`${p.kind}:${p.key}`, (byKey.get(`${p.kind}:${p.key}`) ?? 0) + 1);
  const calendar = upcomingSeasons(now, 13);
  // Previzualizarea unui email ales (cu numele adminului și date de probă).
  const vezi = q.vezi ?? "sezon:craciun";
  const [vk, vkey] = vezi.split(":");
  const locale = q.limba === "en" ? "en-GB" : "ro";
  const offer = vk === "partener" ? s.offers.find((o) => o.id === vkey) : undefined;
  const okPreview = vk === "memento" ? (MEMENTO_DAYS as readonly number[]).includes(Number(vkey)) : vk === "sezon" ? isSeason(vkey) : !!offer;
  const pct = vk === "memento" ? (s.memento.code.includes(Number(vkey)) ? s.memento.percent : 0) : vk === "sezon" ? s.sezon[vkey]?.percent ?? 0 : 0;
  const preview = okPreview ? await buildMail({ userId: me.id, name: me.name ?? "", email: me.email, locale, kind: vk as Planned["kind"],
    key: vk === "sezon" ? `${vkey}-${now.getUTCFullYear()}` : vkey, ref: "exemplu", percent: pct, codeUntil: null, facts: { persons: 24, treeId: null, ions: 3 }, offer },
    ps, pct ? { code: "CNXXXXXXXX", percent: pct, expiresAt: new Date(now.getTime() + 7 * 86_400_000) } : null, SITE_URL) : null;
  const choices = [
    ...MEMENTO_DAYS.map((d) => ({ v: `memento:${d}`, t: `Memento, ziua ${d}${s.memento.code.includes(d) ? ` (cu cod −${s.memento.percent}%)` : ""}` })),
    ...SEASONS.map((x) => ({ v: `sezon:${x}`, t: `Sezon: ${SEASON_LABEL[x].title}${s.sezon[x]?.percent ? ` (cu cod −${s.sezon[x].percent}%)` : ""}` })),
    ...s.offers.map((o) => ({ v: `partener:${o.id}`, t: `Partener: ${o.partner} — ${o.subject}` })),
  ];
  return (
    <section className="stack">
      <AdminNav active="campanii-email" />
      {q.salvat && <p className="pay-ok" role="status">Salvat.</p>}
      {q.eroare && <p className="err" role="alert">{q.eroare}</p>}

      <div className="card">
        <h2 style={{ marginTop: 0 }}>Ce e pornit</h2>
        <ul className="plain">
          <li><Status ok={sw["campanii-email"]}>Emailurile: {sw["campanii-email"] ? "pornite" : "oprite"}</Status> — se pornesc din <Link href="/admin/autonomie">Admin → Autonomie</Link>, „Email: neplătitori”. Rulează o dată pe zi.</li>
          <li><Status ok={ps.on}>Plățile: {ps.on ? "pornite" : "oprite"}</Status> — fără ele nimeni nu e „fără plan”, deci nu pleacă mementouri și sezon.</li>
          <li><Status ok={emailReady()}>Resend: {emailReady() ? "cheia e pusă" : "lipsește RESEND_API_KEY"}</Status></li>
          <li><Status ok={stripeReady()} warn>Stripe: {stripeReady() ? "cheia e pusă" : "lipsește STRIPE_SECRET_KEY"}</Status> — fără ea emailurile pleacă fără cod de reducere.</li>
          <li><Status ok={consents > 0} warn>Acord pentru ofertele partenerilor: {consents} {consents === 1 ? "cont" : "conturi"}</Status> — îl dau din „Datele mele” → „Oferte de la parteneri”.</li>
        </ul>
        <p className="muted small" style={{ marginBottom: 0 }}>Conturile neplătite rămân: nu se șterge niciun cont și niciun arbore. După zilele gratuite arborele se vede; adăugarea, invitațiile și cartea se deschid cu un plan. Cine se dezabonează (o singură legătură, aceeași ca la emailurile din zilele gratuite) nu mai primește nici mementouri, nici sezon.</p>
      </div>

      <div className="card">
        <h2 style={{ marginTop: 0 }}>Azi (dacă ar fi pornite)</h2>
        <p style={{ marginTop: 0 }}>{plan.observed} conturi văzute · <b>{plan.planned.length}</b> ar primi un email azi{plan.waiting ? ` · ${plan.waiting} așteaptă pauza de ${s.gapDays} zile sau au primit azi alt email` : ""}. Cel mult {s.dailyLimit} pe zi.</p>
        {byKey.size > 0 ? (
          <div className="tbl-wrap"><table className="tbl">
            <thead><tr><th>Email</th><th>Câți</th></tr></thead>
            <tbody>{[...byKey].map(([k, c]) => <tr key={k}><td>{label(k)}</td><td>{c}</td></tr>)}</tbody>
          </table></div>
        ) : <p className="muted">Nimeni nu are azi un email de primit.</p>}
        {plan.planned.length > 0 && (
          <details><summary>Primii {Math.min(30, plan.planned.length)}</summary>
            <ul>{plan.planned.slice(0, 30).map((p) => <li key={p.ref}>{p.name || "—"} ({p.email}) · {KIND_LABEL[p.kind]} · {label(`${p.kind}:${p.key}`)}{p.percent ? ` · cod −${p.percent}%` : ""}</li>)}</ul>
          </details>
        )}
      </div>

      <div className="card">
        <h2 style={{ marginTop: 0 }}>Vezi și trimite-ți un exemplu</h2>
        <form method="get" className="form">
          <label>Emailul <select name="vezi" defaultValue={vezi}>{choices.map((c) => <option key={c.v} value={c.v}>{c.t}</option>)}</select></label>
          <label>Limba <select name="limba" defaultValue={locale === "ro" ? "ro" : "en"}><option value="ro">română</option><option value="en">engleză (și celelalte limbi)</option></select></label>
          <div className="actions"><button className="btn">Arată</button></div>
        </form>
        {q.trimis && <p role="status" className={q.trimis === "1" ? "pay-ok" : "err"}>{q.trimis === "1" ? `Trimis la ${me.email}.` : "Nu s-a trimis (Resend lipsește sau emailul nu există)."}</p>}
        {preview && (
          <>
            <p>Subiect: „{preview.subject}”</p>
            <iframe title="Previzualizare email" srcDoc={preview.html} sandbox="" style={{ width: "100%", height: 560, border: "1px solid var(--line, #ddd)", borderRadius: 8, background: "#fff" }} />
            <form action={sendSample} className="actions">
              <input type="hidden" name="ce" value={vezi} />
              <input type="hidden" name="limba" value={locale === "ro" ? "ro" : "en"} />
              <button className="btn">Trimite-mi-l pe email ({me.email})</button>
            </form>
            <p className="muted small">Cu numele tău, 24 de persoane în arbore și un cod de probă (CNXXXXXXXX). Codul adevărat se face în Stripe, personal, când pleacă emailul.</p>
          </>
        )}
      </div>

      <form action={saveSettings} className="stack">
        <div className="card">
          <h2 style={{ marginTop: 0 }}>Calendarul de sezon</h2>
          <p className="muted" style={{ marginTop: 0 }}>Fiecare campanie pleacă o singură dată pe an, în fereastra ei, celor fără plan (după zilele gratuite și emailurile lor). Procentul = cod personal la Basic, primul an (doar celor care n-au plătit niciodată), valabil până la sfârșitul ferestrei; 0 = fără cod.</p>
          <div className="tbl-wrap"><table className="tbl">
            <thead><tr><th>Pornită</th><th>Campania</th><th>Ideea emailului</th><th>Cod (%)</th></tr></thead>
            <tbody>{SEASONS.map((x) => (
              <tr key={x}>
                <td><input type="checkbox" name={`s_on_${x}`} defaultChecked={s.sezon[x]?.on} aria-label={`Pornită: ${SEASON_LABEL[x].title}`} /></td>
                <td>{SEASON_LABEL[x].title}</td>
                <td className="small">{SEASON_LABEL[x].idea}</td>
                <td><input type="number" name={`s_pct_${x}`} min={0} max={90} defaultValue={s.sezon[x]?.percent ?? 0} style={{ width: 70 }} /></td>
              </tr>
            ))}</tbody>
          </table></div>
          <h3>Datele, în următoarele 13 luni</h3>
          <ul>{calendar.map((c) => <li key={`${c.season}-${c.year}`}>{fmt(c.start)} – {fmt(c.end)}: <b>{SEASON_LABEL[c.season].title}</b>{s.sezon[c.season]?.on ? "" : " (oprită)"}</li>)}</ul>
        </div>

        <div className="card">
          <h2 style={{ marginTop: 0 }}>Mementouri după probă</h2>
          <p className="muted" style={{ marginTop: 0 }}>Doar celor care n-au avut niciodată un an plătit. Zilele se socotesc de la sfârșitul zilelor gratuite. Dacă pornești târziu, pleacă doar ultimul memento ajuns (nu toate cele vechi deodată).</p>
          <div className="tbl-wrap"><table className="tbl">
            <thead><tr><th>Ziua</th><th>Pornit</th><th>Cu cod</th></tr></thead>
            <tbody>{MEMENTO_DAYS.map((d) => (
              <tr key={d}><td>{d}</td>
                <td><input type="checkbox" name={`m_on_${d}`} defaultChecked={s.memento.on.includes(d)} aria-label={`Memento ziua ${d} pornit`} /></td>
                <td><input type="checkbox" name={`m_code_${d}`} defaultChecked={s.memento.code.includes(d)} aria-label={`Memento ziua ${d} cu cod`} /></td></tr>
            ))}</tbody>
          </table></div>
          <label>Reducerea (%) <input type="number" name="m_percent" min={5} max={90} defaultValue={s.memento.percent} style={{ width: 80 }} /></label>
          <label>Cât ține codul (ore) <input type="number" name="m_hours" min={24} max={720} defaultValue={s.memento.hours} style={{ width: 90 }} /></label>
        </div>

        <div className="card">
          <h2 style={{ marginTop: 0 }}>Reguli</h2>
          <label>Încep după sfârșitul probei (zile) <input type="number" name="afterTrialDays" min={7} max={60} defaultValue={s.afterTrialDays} style={{ width: 80 }} /></label>
          <label>Pauza minimă între două emailuri de aici (zile) <input type="number" name="gapDays" min={7} max={60} defaultValue={s.gapDays} style={{ width: 80 }} /></label>
          <label>Cel mult pe zi <input type="number" name="dailyLimit" min={1} max={1000} defaultValue={s.dailyLimit} style={{ width: 90 }} /></label>
          <p className="muted small">În plus: cel mult un email de marketing pe zi de la noi pentru fiecare om (se socotesc și emailurile din zilele gratuite, sfaturile, CRM-ul), lista „nu contacta” e verificată la fiecare trimitere.</p>
          <div className="actions"><button className="btn primary">Salvează calendarul, mementourile și regulile</button></div>
        </div>
      </form>

      <div className="card" id="oferte">
        <h2 style={{ marginTop: 0 }}>Ofertele partenerilor</h2>
        <p className="muted" style={{ marginTop: 0 }}>Le scrii tu, le trimitem noi, doar celor care au ales „Oferte de la parteneri” în „Datele mele” ({consents} acum). Partenerul nu primește nicio adresă. Fiecare ofertă pleacă o singură dată fiecărui om, în perioada aleasă, cu dezabonare separată.</p>
        {s.offers.length > 0 && (
          <div className="tbl-wrap"><table className="tbl">
            <thead><tr><th>Partener</th><th>Subiect</th><th>Perioada</th><th>Limba</th><th>Stare</th><th /></tr></thead>
            <tbody>{s.offers.map((o) => (
              <tr key={o.id}><td>{o.partner}</td><td>{o.subject}</td><td>{o.start} – {o.end}</td><td>{o.lang === "ro" ? "doar română" : "toate"}</td>
                <td>{o.on ? "pornită" : "oprită"}</td>
                <td><form action={changeOffer} className="actions">
                  <input type="hidden" name="rid" value={o.id} />
                  <button className="btn" name="ce" value="comuta">{o.on ? "Oprește" : "Pornește"}</button>
                  <button className="btn" name="ce" value="sterge">Șterge</button>
                </form></td></tr>
            ))}</tbody>
          </table></div>
        )}
        <form action={addOffer} className="form">
          <h3>Ofertă nouă</h3>
          <label>Partenerul <input name="partner" required maxLength={80} placeholder="de ex. PropManage" /></label>
          <label>Subiectul emailului <input name="subject" required maxLength={120} /></label>
          <label>Textul (paragrafele, cu un rând gol între ele) <textarea name="body" required rows={6} maxLength={2000} /></label>
          <label>Butonul <input name="button" required maxLength={40} placeholder="Vezi oferta" /></label>
          <label>Legătura (https://…) <input name="url" type="url" required placeholder="https://" /></label>
          <label>De la <input name="start" type="date" required /></label>
          <label>Până la <input name="end" type="date" required /></label>
          <label>Cui <select name="lang" defaultValue="ro"><option value="ro">doar celor cu site-ul în română</option><option value="toate">tuturor (textul e cel de aici)</option></select></label>
          <label className="check"><input type="checkbox" name="on" /> Pornită de acum (altfel o pornești după ce vezi exemplul)</label>
          <div className="actions"><button className="btn primary">Adaugă oferta</button></div>
        </form>
      </div>

      <div className="card">
        <h2 style={{ marginTop: 0 }}>Ce a plecat</h2>
        {stats.length ? (
          <div className="tbl-wrap"><table className="tbl">
            <thead><tr><th>Email</th><th>Trimise</th><th>Ultimul</th></tr></thead>
            <tbody>{stats.map((x) => <tr key={x.key}><td>{label(x.key)}</td><td>{x.count}</td><td>{day(x.last, true)}</td></tr>)}</tbody>
          </table></div>
        ) : <p className="muted">Încă nimic.</p>}
        <p className="muted small">Plățile venite din aceste emailuri se văd în <Link href="/admin/analiza">Analiză</Link> (campaniile „memento-…” și „sezon-…”) și la codurile folosite, în <Link href="/admin/conversie">Din gratuit în plătit</Link>.</p>
      </div>
    </section>
  );
}
