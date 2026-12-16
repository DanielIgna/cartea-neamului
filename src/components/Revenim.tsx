"use client";
import { useEffect, useState } from "react";
import { revenimFor } from "@/lib/revenim";

/**
 * Ecranul „Revenim în curând” (16.12.2026), arătat de error.tsx / global-error.tsx când ceva nu merge (de obicei baza de date
 * care nu răspunde), în locul ecranului de eroare. Limba vine din <html lang> al paginii; butonul încearcă din nou.
 */
export default function Revenim({ reset }: { reset?: () => void }) {
  const [lang, setLang] = useState<string | null>(null);
  useEffect(() => { setLang(document.documentElement.lang || navigator.language); }, []);
  const t = revenimFor(lang);
  return (
    <div className="card" role="alert" style={{ maxWidth: 520, margin: "48px auto", textAlign: "center" }}>
      <h1 style={{ marginTop: 0 }}>{t.title}</h1>
      <p>{t.text}</p>
      <div className="actions" style={{ justifyContent: "center", gap: 12, display: "flex", flexWrap: "wrap" }}>
        <button type="button" className="btn primary" onClick={() => (reset ? reset() : window.location.reload())}>{t.retry}</button>
        <a className="btn" href="/">{t.home}</a>
      </div>
    </div>
  );
}
