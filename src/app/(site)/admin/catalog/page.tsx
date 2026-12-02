import Link from "next/link";
import { inArray } from "drizzle-orm";
import { db } from "@/db";
import { crmOrganizations } from "@/db/schema";
import { requireAdmin } from "@/lib/admin-access";
import { AdminNav } from "@/components/admin/ui";
import StatusPill from "@/components/admin/InvitatieStare";
import { saveCatalogFieldsAction } from "@/app/catalog-actions";
import { SHOP_CATEGORIES } from "@/lib/invitatii-nunta";
import { MIN_INDEX, MOMENTS, OFFER_TYPES, PRICE_MODES, momentPath } from "@/lib/catalog/momente";
import { adminCatalogRows, catalogOffers, momentStats } from "@/lib/catalog/oferte";

export const dynamic = "force-dynamic";
export const metadata = { title: "Catalog · Admin" };

/**
 * Admin → Catalog (Daniel, 02.12.2026): momentele de familie cu câte oferte are fiecare (și dacă e în Google), toate ofertele
 * de pe site și, pentru fiecare produs din magazin, câmpurile de catalog. Textele, prețul și fișierul rămân în pagina categoriei.
 */
export default async function Page({ searchParams }: { searchParams: Promise<Record<string, string | undefined>> }) {
  await requireAdmin("/admin/catalog");
  const q = await searchParams;
  const [offers, rows, partners] = await Promise.all([
    catalogOffers(db),
    adminCatalogRows(db).catch(() => []),
    db.select({ id: crmOrganizations.id, nume: crmOrganizations.nume, localitate: crmOrganizations.localitate }).from(crmOrganizations)
      .where(inArray(crmOrganizations.tip, ["studio_tematic", "pensiune", "sala_evenimente", "fotograf", "alt_partener"])).limit(300).catch(() => []),
  ]);
  const stats = momentStats(offers);
  return (
    <section className="stack">
      <AdminNav active="catalog" />
      {q.ok && <p className="cc-ok" role="status">Am salvat câmpurile de catalog.</p>}
      {q.eroare && <p className="cc-err" role="alert">{q.eroare === "limbi" ? "Perechea de limbi nu e bună. Scrie de exemplu „ro+en”." : "Nu am găsit produsul."}</p>}
      <div className="card">
        <h2 style={{ marginTop: 0 }}>Momentele de familie</h2>
        <p className="muted">O pagină de moment intră în Google și în sitemap de la {MIN_INDEX} oferte. Paginile sunt deocamdată doar în română.</p>
        <div style={{ overflowX: "auto" }}>
          <table className="tbl">
            <thead><tr><th>Moment</th><th>Oferte</th><th>Google</th></tr></thead>
            <tbody>
              {stats.map((st) => (
                <tr key={st.moment.slug}>
                  <td><Link href={momentPath(st.moment)}>{st.moment.name}</Link></td>
                  <td>{st.n}</td>
                  <td>{st.indexed ? <span className="pill ok">indexat</span> : <span className="pill">sub prag</span>}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <div className="card">
        <h2 style={{ marginTop: 0 }}>Toate ofertele de pe site ({offers.length})</h2>
        <p className="muted">Planurile, cartea, darul și Păstrarea apar doar cât vânzările sunt pornite. Produsele apar doar publicate și cu rubrica pornită.</p>
        <div style={{ overflowX: "auto" }}>
          <table className="tbl">
            <thead><tr><th>Ofertă</th><th>Cheie</th><th>Tip</th><th>Preț</th><th>Momente</th><th>Cine oferă</th></tr></thead>
            <tbody>
              {offers.map((o) => (
                <tr key={o.ref}>
                  <td><Link href={o.href}>{o.title}</Link></td>
                  <td><code>{o.ref}</code></td>
                  <td>{OFFER_TYPES[o.offerType]}</td>
                  <td>{o.price ?? PRICE_MODES[o.priceMode]}</td>
                  <td>{o.moments.map((m) => MOMENTS.find((x) => x.slug === m)?.name ?? m).join(", ") || "–"}</td>
                  <td>{o.by}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <div className="card">
        <h2 style={{ marginTop: 0 }}>Produsele din magazin ({rows.length})</h2>
        <p className="muted">Fără momente bifate, produsul ia momentele categoriei lui (le vezi la „Acum apare în”). Un produs bilingv ajunge singur și la „Familia din diaspora”.</p>
        {rows.length === 0 && <p className="muted">Niciun produs încă.</p>}
        {rows.map((r) => (
          <form key={r.id} id={`p-${r.id}`} action={saveCatalogFieldsAction} className="card" style={{ marginTop: 12 }}>
            <input type="hidden" name="rid" value={r.id} />
            <h3 style={{ marginTop: 0 }}>
              <Link href={r.admin}>{r.name}</Link> <small className="muted">{SHOP_CATEGORIES[r.category].adminLabel} · <code>{r.slug}</code></small> <StatusPill status={r.status} />
            </h3>
            <fieldset style={{ border: 0, padding: 0, margin: "0 0 8px" }}>
              <legend>Momente de familie</legend>
              <p style={{ display: "flex", flexWrap: "wrap", gap: "4px 14px", margin: "4px 0" }}>
                {MOMENTS.map((m) => (
                  <label key={m.slug}><input type="checkbox" name="moments" value={m.slug} defaultChecked={r.moments.includes(m.slug)} /> {m.name}</label>
                ))}
              </p>
              <small className="muted">Acum apare în: {r.effective.map((m) => MOMENTS.find((x) => x.slug === m)?.name ?? m).join(", ") || "niciun moment"}</small>
            </fieldset>
            <div style={{ display: "grid", gap: 8, gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))" }}>
              <label>Tipul ofertei
                <select name="offerType" defaultValue={r.offerType}>{Object.entries(OFFER_TYPES).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</select>
              </label>
              <label>Felul prețului
                <select name="priceMode" defaultValue={r.priceMode}>{Object.entries(PRICE_MODES).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</select>
              </label>
              <label>Produs bilingv (ex. ro+en)
                <input name="bilingual" defaultValue={r.bilingual ?? ""} placeholder="gol = nu e bilingv" />
              </label>
              <label>Autor
                <input name="author" defaultValue={r.author ?? ""} placeholder="gol = Cartea Neamului" />
              </label>
              <label>Partener din CRM
                <select name="partnerOrgId" defaultValue={r.partnerOrgId ?? ""}>
                  <option value="">Cartea Neamului</option>
                  {partners.map((p) => <option key={p.id} value={p.id}>{p.nume}{p.localitate ? ` (${p.localitate})` : ""}</option>)}
                </select>
              </label>
            </div>
            <label style={{ display: "block", marginTop: 8 }}>Etichete pentru căutare și ghiduri (despărțite prin virgulă)
              <input name="tags" defaultValue={r.tags.join(", ")} placeholder="bunici, maramureș, școală" style={{ width: "100%" }} />
            </label>
            <button type="submit" className="btn primary" style={{ marginTop: 8 }}>Salvează</button>
          </form>
        ))}
      </div>
    </section>
  );
}
