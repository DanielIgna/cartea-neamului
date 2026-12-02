"use client";
import { useActionState } from "react";
import { offerAction, type OfferState } from "@/app/pachet-nunta-actions";
import type { BundleTexts } from "@/lib/pachet-nunta-texte";
import { OFFER_WHO } from "@/lib/pachet-nunta";

/** Formularul „Cereți o ofertă personalizată” de pe /pachet-nunta. Bifa de acord e nebifată implicit. */
export default function PachetNuntaOferta({ t, partner }: { t: BundleTexts["offer"]; partner?: string | null }) {
  const [state, action, pending] = useActionState<OfferState, FormData>(offerAction, null);
  if (state?.ok) return <p className="cc-ok" role="status">{t.ok}</p>;
  const err = state?.error ? t.errors[state.error as keyof typeof t.errors] ?? t.errors["1"] : null;
  return (
    <form action={action} className="form" data-cat-ev="lead" data-cat-ref="serviciu:pachet-nunta" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))", gap: 12 }}>
      {partner && <input type="hidden" name="p" value={partner} />}
      <label>{t.who}<select name="cine" defaultValue="miri" required>{OFFER_WHO.map((k) => <option key={k} value={k}>{t.whoOpts[k]}</option>)}</select></label>
      <label>{t.name}<input name="nume" required maxLength={200} autoComplete="name" /></label>
      <label>{t.email}<input name="email" type="email" required maxLength={254} autoComplete="email" /></label>
      <label>{t.phone}<input name="telefon" type="tel" maxLength={40} autoComplete="tel" /></label>
      <label>{t.city}<input name="localitate" maxLength={120} /></label>
      <label>{t.families}<input name="familii" type="number" min={1} max={100000} inputMode="numeric" /></label>
      <label>{t.date}<input name="data" type="date" /></label>
      <label style={{ gridColumn: "1/-1" }}>{t.message}<textarea name="mesaj" rows={3} maxLength={2000} placeholder={t.messagePh} /></label>
      <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ position: "absolute", left: "-9999px" }} />
      <label style={{ gridColumn: "1/-1", display: "flex", gap: 8, alignItems: "flex-start" }}>
        <input type="checkbox" name="acord" required style={{ marginTop: 4 }} /> <span>{t.consent}</span>
      </label>
      {err && <p role="alert" style={{ gridColumn: "1/-1", color: "var(--red)", margin: 0 }}>{err}</p>}
      <div style={{ gridColumn: "1/-1" }}><button className="btn primary" disabled={pending}>{pending ? t.sending : t.button}</button></div>
    </form>
  );
}
