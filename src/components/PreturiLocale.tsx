"use client";
import { useEffect } from "react";
import { convertEur, formatLocal, type Currency } from "@/lib/moneda-locala";

/**
 * Prețurile în moneda vizitatorului (Daniel, 01.12.2026): pentru cine e în SUA, Canada, Marea Britanie sau Elveția și citește
 * site-ul în altă limbă decât româna, sumele în euro din zonele marcate cu `data-preturi` (prețurile de pe prima pagină,
 * darul de Crăciun, produsele) se rescriu în moneda lui, cu aceeași socoteală ca la plată. Google și ceilalți văd euro.
 * Româna rămâne în lei: acolo nu se schimbă nimic.
 */
const KEY = "moneda-v1";
const EURO = /(\d{1,4}(?:[.,]\d{2})?)[\s  ]?€/g;

type Answer = { cur: Currency | null; rate?: number };

async function answer(lang: string): Promise<Answer> {
  try {
    const saved = sessionStorage.getItem(`${KEY}:${lang}`);
    if (saved) return JSON.parse(saved) as Answer;
  } catch { /* fără sessionStorage: întrebăm din nou */ }
  const res = await fetch(`/api/moneda?l=${encodeURIComponent(lang)}`, { credentials: "omit" });
  const a = (res.ok ? await res.json() : { cur: null }) as Answer;
  try { sessionStorage.setItem(`${KEY}:${lang}`, JSON.stringify(a)); } catch { /* nimic */ }
  return a;
}

/** Rescrie un text: „14 €” → „US$16”, „3,12 €” → „3,43 $”. */
export function localize(text: string, cur: Currency, rate: number, lang: string): string {
  return text.replace(EURO, (_, n: string) => formatLocal(convertEur(Number(n.replace(",", ".")), rate), cur, lang));
}

export default function PreturiLocale() {
  useEffect(() => {
    const lang = document.documentElement.lang || "ro";
    if (lang === "ro") return;
    let stop = false;
    let observer: MutationObserver | null = null;
    answer(lang).then(({ cur, rate }) => {
      if (stop || !cur || !rate) return;
      const one = (n: Node) => {
        const v = n.nodeValue ?? "";
        if (!v.includes("€") || !n.parentElement?.closest("[data-preturi]")) return;
        const nv = localize(v, cur, rate, lang);
        if (nv !== v) n.nodeValue = nv;
      };
      const fix = (root: Node) => {
        if (root.nodeType === Node.TEXT_NODE) return one(root);
        const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
        for (let n = walker.nextNode(); n; n = walker.nextNode()) one(n);
      };
      fix(document.body);
      // Comutatorul lunar / trimestrial / anual și alte schimbări din pagină scriu din nou sumele în euro.
      observer = new MutationObserver((ms) => { for (const m of ms) fix(m.target); });
      observer.observe(document.body, { subtree: true, childList: true, characterData: true });
    }).catch(() => { /* rămân prețurile în euro */ });
    return () => { stop = true; observer?.disconnect(); };
  }, []);
  return null;
}
