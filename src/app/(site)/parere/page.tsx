import Link from "next/link";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { user } from "@/db/schema";
import { sendParere } from "@/app/parere-actions";
import { checkParere, PARERE_TEXT, parereLang, REASONS } from "@/lib/parere";
import { PRIVATE_ROBOTS } from "@/lib/page-metadata";

export const dynamic = "force-dynamic";
export const metadata = { title: "Părerea ta · Cartea Neamului", robots: PRIVATE_ROBOTS };

/**
 * /parere?u=…&t=…: omul care n-a plătit spune, fără cont, ce l-a oprit (un motiv și, dacă vrea, câteva cuvinte).
 * Legătura vine în cererea trimisă din Admin → Părerea neplătitorilor (src/lib/parere.ts). În română sau în engleză, după contul lui.
 */
export default async function Parere({ searchParams }: { searchParams: Promise<Record<string, string | undefined>> }) {
  const q = await searchParams;
  const valid = !!q.u && !!q.t && checkParere(q.u, q.t);
  const [who] = valid ? await db.select({ locale: user.locale }).from(user).where(eq(user.id, q.u!)) : [];
  const tx = PARERE_TEXT[parereLang(who?.locale)];
  return (
    <section className="stack" style={{ maxWidth: 560, margin: "0 auto" }}>
      <div className="card">
        <h1 style={{ marginTop: 0 }}>{tx.title}</h1>
        {!valid || !who ? <p>{tx.bad} <Link href="/contact">/contact</Link></p>
          : q.gata === "1" ? <p role="status" className="pay-ok">{tx.thanks}</p>
          : (
            <form action={sendParere} className="form">
              <input type="hidden" name="u" value={q.u} />
              <input type="hidden" name="t" value={q.t} />
              <p className="muted" style={{ marginTop: 0 }}>{tx.lead}</p>
              <fieldset style={{ border: 0, padding: 0, margin: 0 }}>
                <legend><b>{tx.question}</b></legend>
                {REASONS.map((r) => (
                  <label key={r} className="check" style={{ margin: "8px 0" }}><input type="radio" name="reason" value={r} required /> <span>{tx.reasons[r]}</span></label>
                ))}
              </fieldset>
              {q.eroare === "motiv" && <p className="err">{tx.pick}</p>}
              <label>{tx.more}<textarea name="message" rows={4} maxLength={2000} placeholder={tx.morePh} /></label>
              <div className="actions"><button className="btn primary">{tx.send}</button></div>
            </form>
          )}
        <p style={{ marginBottom: 0 }}><Link href="/">{tx.back}</Link></p>
      </div>
    </section>
  );
}
