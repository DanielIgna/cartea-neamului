"use client";
import { useActionState, useState } from "react";
import { studioAction, type StudioState } from "@/app/studiouri-actions";

/** Formularul „Scrie-ne despre spațiul tău” (/studiouri-partenere). Bifa de acord e nebifată implicit. */
export default function StudioForm({ kinds, categories, consent, designConsent, defaultKind, defaultCategory }: { kinds: [string, string][]; categories: [string, string][]; consent: string; designConsent: string; defaultKind?: string; defaultCategory?: string }) {
  const [state, action, pending] = useActionState<StudioState, FormData>(studioAction, null);
  const [tip, setTip] = useState(defaultKind ?? kinds[0][0]);
  if (state?.ok) return <p className="cc-ok" role="status">Mulțumim! Am primit cererea și îți răspundem pe email, de obicei în 1–2 zile lucrătoare.</p>;
  return (
    <form action={action} className="form" data-cat-ev="lead" data-cat-ref={tip === "design" ? "serviciu:design-tematic" : "studio:retea"} style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))", gap: 12 }}>
      <label>Cine ești<select name="categorie" defaultValue={defaultCategory ?? categories[0][0]} required>{categories.map(([k, l]) => <option key={k} value={k}>{l}</option>)}</select></label>
      <label>Ce cale ți se potrivește<select name="tip" defaultValue={defaultKind ?? kinds[0][0]} onChange={(e) => setTip(e.target.value)} required>{kinds.map(([k, l]) => <option key={k} value={k}>{l}</option>)}</select></label>
      <label>Numele locului, al firmei sau al tău<input name="nume" required maxLength={200} autoComplete="organization" /></label>
      <label>Orașul sau localitatea<input name="localitate" required maxLength={120} /></label>
      <label>Județul (opțional)<input name="judet" maxLength={60} /></label>
      <label>Rolul tău (opțional)<input name="rol" maxLength={120} placeholder="de pildă: proprietar, manager, fotograf" /></label>
      <label>Email<input name="email" type="email" required maxLength={200} autoComplete="email" /></label>
      <label>Telefon (opțional)<input name="telefon" type="tel" maxLength={40} autoComplete="tel" /></label>
      <label style={{ gridColumn: "1/-1" }}>Site sau pagina de Facebook / Instagram (opțional)<input name="site" maxLength={200} inputMode="url" /></label>
      <label style={{ gridColumn: "1/-1" }}>Spune-ne pe scurt (opțional)<textarea name="mesaj" rows={4} maxLength={2000} placeholder="ce loc ai sau ce fotografiezi, câte familii vin la tine, ce temă ți-ar plăcea" /></label>
      <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ position: "absolute", left: "-9999px" }} />
      <label style={{ gridColumn: "1/-1", display: "flex", gap: 8, alignItems: "flex-start" }}>
        <input type="checkbox" name="consent" required style={{ marginTop: 4 }} /> <span>{consent}</span>
      </label>
      <label style={{ gridColumn: "1/-1", display: "flex", gap: 8, alignItems: "flex-start" }}>
        <input type="checkbox" name="acordDesign" defaultChecked={tip === "design"} key={tip} style={{ marginTop: 4 }} /> <span>{designConsent}</span>
      </label>
      {state?.error && <p role="alert" style={{ gridColumn: "1/-1", color: "var(--red)", margin: 0 }}>{state.error}</p>}
      <div style={{ gridColumn: "1/-1" }}><button className="btn primary" disabled={pending}>{pending ? "Se trimite..." : "Trimite"}</button></div>
    </form>
  );
}
