import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { db } from "@/db";
import { isLocale, type Locale } from "@/i18n/locales";
import { PRIVATE_ROBOTS } from "@/lib/page-metadata";
import { activareUrl, isExpired } from "@/lib/coduri-activare";
import { BUNDLE_MANAGE_PATH, CARD_CHOICES, cardChoiceLabel, whatsappText, whatsappUrl } from "@/lib/pachet-nunta";
import { bundleText } from "@/lib/pachet-nunta-texte";
import { bundleByToken, bundleCodes } from "@/lib/pachet-nunta-server";
import { resendBundleAction, updateBundleAction } from "@/app/pachet-nunta-actions";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Pachetul de nuntă", robots: PRIVATE_ROBOTS };

type Props = { params: Promise<{ token: string }>; searchParams: Promise<Record<string, string | undefined>> };

/**
 * Linkul privat al mirilor (02.12.2026): ce scrie pe cartonașe (nume, mesaj, limbă, data nunții), tiparul cartonașelor,
 * lista codurilor cu starea lor și butonul WhatsApp la fiecare, CSV-ul și retrimiterea emailului. Fără cont: tokenul e cheia.
 */
export default async function BundleManage({ params, searchParams }: Props) {
  const { token } = await params;
  const q = await searchParams;
  const b = await bundleByToken(db, token);
  if (!b) notFound();
  const locale: Locale = isLocale(b.locale) ? b.locale : "ro";
  const t = bundleText(locale);
  const codes = await bundleCodes(db, b.id);
  const used = codes.filter((c) => c.status === "folosit").length;
  const fmt = (d: Date) => new Intl.DateTimeFormat(locale, { dateStyle: "long", timeZone: "Europe/Bucharest" }).format(d);
  const base = `${BUNDLE_MANAGE_PATH}/${token}`;
  const msg = q.salvat ? t.mSaved : q.eroare === "data" ? t.mDateErr : q.trimis === "ok" ? t.mResent : q.trimis === "limit" ? t.mResendLimit : q.trimis ? t.mResendErr : null;
  return (
    <section className="stack pn" style={{ maxWidth: 900, margin: "0 auto" }}>
      <div className="card">
        <div className="section-label" style={{ marginTop: 0 }}>{t.crumb}</div>
        <h1>{q.nou ? t.doneTitle : t.mTitle}</h1>
        <p>{t.mLead}</p>
        <p className="muted"><small>{t.mKeep}</small></p>
        <p className="pn-stat"><b>{t.mUsed.replace("{used}", String(used)).replace("{size}", String(b.size))}</b> {t.mUntil.replace("{date}", fmt(b.codesExpireAt))}</p>
        {msg && <p className={q.eroare || (q.trimis && q.trimis !== "ok") ? "err" : "cc-ok"} role="status">{msg}</p>}
        <p style={{ display: "flex", flexWrap: "wrap", gap: 10, marginBottom: 0 }}>
          <Link className="btn primary" href={`${base}/tipar`}>{t.mPrint}</Link>
          <a className="btn" href={`${base}/csv`}>{t.mCsv}</a>
        </p>
        <p className="muted" style={{ marginBottom: 0 }}><small>{t.mPrintHint}</small></p>
      </div>

      <div className="card">
        <h2 style={{ marginTop: 0 }}>{t.mDetails}</h2>
        <form action={updateBundleAction} className="form">
          <input type="hidden" name="token" value={token} />
          <div className="pn-two">
            <label>{t.fCouple}<input name="miri" maxLength={80} defaultValue={b.couple} placeholder={t.fCouplePh} /></label>
            <label>{t.fDate}<input type="date" name="data" defaultValue={b.eventDate} required /></label>
          </div>
          <div className="pn-two">
            <label>{t.fLang}
              <select name="limba" defaultValue={b.cardLang}>
                {CARD_CHOICES.map((c) => <option key={c} value={c}>{cardChoiceLabel(c)}</option>)}
              </select>
            </label>
            <label>{t.fMessage}<input name="mesaj" maxLength={160} defaultValue={b.message} placeholder={t.fMessagePh} /></label>
          </div>
          <div className="actions"><button className="btn">{t.mSave}</button></div>
        </form>
      </div>

      <div className="card">
        <h2 style={{ marginTop: 0 }}>{t.mCodes}</h2>
        <div style={{ overflowX: "auto" }}>
          <table className="plain pn-codes">
            <thead><tr><th>#</th><th>{t.mCode}</th><th>{t.mState}</th><th></th></tr></thead>
            <tbody>
              {codes.map((c, i) => {
                const st = c.status === "nefolosit" && isExpired(c) ? "expirat" : (c.status as keyof typeof t.st);
                const link = activareUrl(c.cod);
                const wa = whatsappUrl(whatsappText({ couple: b.couple, cod: c.cod, link, until: c.expiresAt ?? b.codesExpireAt, cardLang: b.cardLang }));
                return (
                  <tr key={c.id}>
                    <td>{i + 1}</td>
                    <td><code>{c.cod}</code></td>
                    <td>{t.st[st] ?? c.status}</td>
                    <td style={{ whiteSpace: "nowrap" }}>
                      {st === "nefolosit" && <><a className="btn small" href={wa} target="_blank" rel="noopener">{t.mWhatsapp}</a> <a href={link} title={t.mCopy}>↗</a></>}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      <div className="card">
        <form action={resendBundleAction}>
          <input type="hidden" name="token" value={token} />
          <button className="btn">{t.mResend}</button>
        </form>
        <p className="muted" style={{ marginBottom: 0 }}><small>{t.mHelp} <Link href="/contact">→</Link></small></p>
      </div>
    </section>
  );
}
