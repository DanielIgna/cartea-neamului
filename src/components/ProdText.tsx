"use client";
import { useEffect, useRef, useState } from "react";

/**
 * Descrierea unui card din /produse (Daniel, 02.12.2026): tăiată la 3 rânduri, la fel pe toate cardurile, cu „Citește mai mult”
 * doar când textul chiar e mai lung. Textul întreg rămâne în pagină (pentru Google și cititoarele de ecran).
 */
export default function ProdText({ text, more, less }: { text: string; more: string; less: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const [open, setOpen] = useState(false);
  const [long, setLong] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const check = () => { if (!el.classList.contains("open")) setLong(el.scrollHeight > el.clientHeight + 2); };
    check();
    const ro = new ResizeObserver(check);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  return (
    <div className="prod-text">
      <p ref={ref} className={open ? "muted open" : "muted"}>{text}</p>
      {(long || open) && (
        <button type="button" className="prod-more" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? less : more}</button>
      )}
    </div>
  );
}
