import Link from "next/link";
import { getLocale, getT } from "@/i18n/server";
import { FOTOGRAFI_PATH, SALI_PATH } from "@/lib/studiouri";
import { partnerUrl, type partnerState } from "@/lib/partners";

/** Pagina în sine; `state` e acordul celui intrat în cont (null pentru vizitatori, și în varianta gata făcută din app/(public)). */
export default async function PartnersView({ state }: { state: Awaited<ReturnType<typeof partnerState>> | null }) {
  const [t, locale] = await Promise.all([getT("PartnersPage"), getLocale()]);
  const myData = (c: React.ReactNode) => <Link href="/datele-mele#parteneri">{c}</Link>;
  return (
    <section className="stack partners" style={{ maxWidth: 760, margin: "0 auto" }}>
      <div className="card">
        <h1 className="section-label" style={{ marginTop: 0 }}>{t("label")}</h1>
        <h2>{t("title")}</h2>
        <p>{t("lead")}</p>
      </div>
      <div className="card partner-item">
        <img src="/parteneri/propmanage.svg" alt={t("pmAlt")} width={200} height={47} className="partner-logo" />
        <div className="muted" style={{ fontSize: 14 }}>{t("pmWhat")}</div>
        <p>{t("pmLine1")}</p>
        <p>{t("pmLine2")}</p>
        <div className="actions">
          <a className="btn primary" href={partnerUrl("parteneri")} target="_blank" rel="noopener noreferrer">{t("pmCta")}</a>
        </div>
      </div>
      {/* Partenerii de nuntă (07.12.2026): paginile lor sunt doar în română, deci secțiunea apare doar în română. */}
      {locale === "ro" && (
        <div className="card">
          <div className="section-label" style={{ marginTop: 0 }}>Parteneri de nuntă</div>
          <h2>Fotografi, videografi și săli de evenimente</h2>
          <p>Lucrați cu miri? Puteți oferi pachetul de nuntă Cartea Neamului în oferta voastră: fiecare familie invitată primește un an în arborele familiei, iar voi aveți o legătură de partener și un portal cu pachetele aduse.</p>
          <div className="actions">
            <Link className="btn primary" href={FOTOGRAFI_PATH}>Pentru fotografi și videografi</Link>
            <Link className="btn" href={SALI_PATH}>Pentru săli de evenimente</Link>
          </div>
        </div>
      )}
      <div className="card">
        <div className="section-label" style={{ marginTop: 0 }}>{t("dataTitle")}</div>
        <p>{t("dataText")}</p>
        <p className="muted">
          {state ? t.rich(state.granted ? "stateOn" : "stateOff", { link: myData })
            : t.rich("stateGuest", { link: (c) => <Link href="/confidentialitate#parteneri">{c}</Link> })}
        </p>
      </div>
    </section>
  );
}
