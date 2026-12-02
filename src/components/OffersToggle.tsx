"use client";
import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { answerOffers } from "@/app/vesti-actions";

/**
 * Comutatorul „Oferte de la parteneri” din „Datele mele” (acordul separat `oferte`, src/lib/campanii-email.ts). Textele vin
 * gata traduse de pe server (namespace-ul PartnerOffers), ca să nu mai trimitem încă o parte din texte spre telefon.
 */
export default function OffersToggle({ granted, demo, t }: {
  granted: boolean; demo: boolean;
  t: { start: string; stop: string; pending: string; started: string; stopped: string; demo: string };
}) {
  const [pending, start] = useTransition();
  const [msg, setMsg] = useState<string | null>(null);
  const router = useRouter();
  if (demo) return <p className="muted">{t.demo}</p>;
  return (
    <div className="actions" style={{ marginTop: 6, alignItems: "center" }}>
      <button type="button" role="switch" aria-checked={granted} className={`switch${granted ? " on" : ""}`} disabled={pending}
        onClick={() => start(async () => {
          const r = await answerOffers(!granted);
          if (r.error) return setMsg(r.error);
          setMsg(granted ? t.stopped : t.started);
          router.refresh();
        })}>
        <span className="switch-knob" aria-hidden />
        <span>{pending ? t.pending : granted ? t.stop : t.start}</span>
      </button>
      {msg && <span role="status" className="muted">{msg}</span>}
    </div>
  );
}
