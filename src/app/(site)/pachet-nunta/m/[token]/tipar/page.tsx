import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import QRCode from "qrcode";
import { db } from "@/db";
import { isLocale, type Locale } from "@/i18n/locales";
import PrintButton from "@/components/PrintButton";
import { Logo } from "@/components/Logo";
import { PRIVATE_ROBOTS } from "@/lib/page-metadata";
import { activareUrl, isExpired } from "@/lib/coduri-activare";
import { BUNDLE_MANAGE_PATH, CARD_TEXT, cardDate, cardLangs, fillText } from "@/lib/pachet-nunta";
import { bundleText } from "@/lib/pachet-nunta-texte";
import { bundleByToken, bundleCodes } from "@/lib/pachet-nunta-server";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Cartonașe de masă", robots: PRIVATE_ROBOTS };

/**
 * Cartonașele de masă ale pachetului de nuntă, gata de tipar (02.12.2026): 105×74 mm, câte 8 pe o foaie A4 (2 × 4), cu linii fine
 * de tăiere. Pe fiecare: numele mirilor, mesajul lor, darul, codul, QR-ul spre /activare?cod=… și termenul. La două limbi, textul
 * celei de-a doua stă dedesubt, mai mic. Codurile folosite, anulate sau expirate nu se tipăresc.
 */
export default async function BundlePrint({ params }: { params: Promise<{ token: string }> }) {
  const { token } = await params;
  const b = await bundleByToken(db, token);
  if (!b) notFound();
  const locale: Locale = isLocale(b.locale) ? b.locale : "ro";
  const t = bundleText(locale);
  const codes = (await bundleCodes(db, b.id)).filter((c) => c.status === "nefolosit" && !isExpired(c));
  const qrs = await Promise.all(codes.map((c) => QRCode.toString(activareUrl(c.cod), { type: "svg", margin: 0, errorCorrectionLevel: "M", color: { dark: "#2a1d17", light: "#ffffff" } })));
  const [main, second] = cardLangs(b.cardLang);
  const tm = CARD_TEXT[main];
  const t2 = second ? CARD_TEXT[second] : null;
  const message = b.message.trim() || tm.message;
  const pages: number[][] = [];
  for (let i = 0; i < codes.length; i += 8) pages.push(codes.slice(i, i + 8).map((_, k) => i + k));
  return (
    <section className="cc-print-wrap pn-print-wrap">
      <div className="cc-print-tools">
        <p><Link href={`${BUNDLE_MANAGE_PATH}/${token}`}>{t.pBack}</Link></p>
        <p className="muted">{t.pHint}</p>
        <PrintButton label={t.pButton} />
      </div>
      {pages.map((idx, p) => (
        <div className="cc-sheet pn-sheet" key={p}>
          {idx.map((i) => {
            const c = codes[i];
            const until = c.expiresAt ?? b.codesExpireAt;
            return (
              <article className="pn-card" key={c.id}>
                <div className="pn-card-text">
                  <small className="pn-card-kicker">{tm.title}{t2 ? ` · ${t2.title}` : ""}</small>
                  {b.couple && <div className="pn-card-couple">{b.couple}</div>}
                  <p className="pn-card-msg">{message}</p>
                  {t2 && !b.message.trim() && <p className="pn-card-msg pn-card-second">{t2.message}</p>}
                  <p className="pn-card-gift">{tm.gift}</p>
                  {t2 && <p className="pn-card-gift pn-card-second">{t2.gift}</p>}
                  <div className="pn-card-code"><span>{tm.code}</span> <code>{c.cod}</code></div>
                  <small className="pn-card-until">{fillText(tm.until, { date: cardDate(until, main) })}{t2 ? ` / ${fillText(t2.until, { date: cardDate(until, second!) })}` : ""}</small>
                </div>
                <div className="pn-card-side">
                  <div className="pn-card-qr" dangerouslySetInnerHTML={{ __html: qrs[i] }} />
                  <small>{tm.scan}</small>
                  <div className="pn-card-brand"><Logo size={14} /><b>Cartea Neamului</b></div>
                </div>
              </article>
            );
          })}
        </div>
      ))}
    </section>
  );
}
