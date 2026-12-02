"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * Interesul pentru catalog, numărat anonim (Daniel, 02.12.2026; src/lib/catalog/evenimente.ts). Paginile își marchează ofertele:
 * - `data-cat-view="<ref>"`: pagina unei oferte (o vizualizare la deschidere);
 * - `data-cat-ref="<ref>"` + `data-cat-pl="<loc>"` pe un card dintr-o listă: o apariție, când cardul ajunge pe ecran;
 * - `data-cat-ev="checkout_start|outbound|lead"` + `data-cat-ref` pe un formular (la trimitere) sau pe un link (la clic).
 * Trimite doar cheia ofertei, ce s-a întâmplat și locul. Fără cookie-uri, nimic ținut în browser; cine are „Do Not Track” sau
 * „Global Privacy Control” pornit nu e numărat. Aparițiile în liste pleacă într-un singur pachet, când omul iese din pagină.
 */
type Ev = { t: string; r: string; p?: string | null };

function allowed() {
  const nav = navigator as Navigator & { globalPrivacyControl?: boolean; doNotTrack?: string };
  return !(nav.globalPrivacyControl || nav.doNotTrack === "1" || nav.webdriver || !nav.languages?.length);
}

function send(e: Ev[], first: boolean) {
  if (!e.length) return;
  const q = new URLSearchParams(window.location.search);
  const body = JSON.stringify({ e: e.slice(0, 40), ref: first ? document.referrer || null : null, us: q.get("utm_source"), lang: document.documentElement.lang || null });
  try {
    if (!navigator.sendBeacon?.("/api/eveniment", new Blob([body], { type: "application/json" })))
      void fetch("/api/eveniment", { method: "POST", body, keepalive: true, headers: { "content-type": "application/json" } }).catch(() => {});
  } catch { /* nu e nimic de făcut */ }
}

export default function CatalogBeacon() {
  const pathname = usePathname();

  // Pagina unei oferte și aparițiile în liste, la fiecare pagină nouă.
  useEffect(() => {
    if (!allowed()) return;
    const views = [...document.querySelectorAll<HTMLElement>("[data-cat-view]")].map((el) => ({ t: "view", r: el.dataset.catView ?? "" })).filter((x) => x.r);
    send(views, true);
    const cards = document.querySelectorAll<HTMLElement>("[data-cat-ref][data-cat-pl]");
    if (!cards.length || !("IntersectionObserver" in window)) return;
    const seen = new Map<string, Ev>();
    const io = new IntersectionObserver((entries) => {
      for (const en of entries) {
        if (!en.isIntersecting) continue;
        const el = en.target as HTMLElement;
        const r = el.dataset.catRef ?? "";
        if (r && !seen.has(r)) seen.set(r, { t: "list_view", r, p: el.dataset.catPl ?? null });
        io.unobserve(el);
      }
    }, { threshold: 0.5 });
    cards.forEach((c) => io.observe(c));
    let sent = false;
    const flush = () => { if (!sent) { sent = true; send([...seen.values()], false); } };
    const onHide = () => { if (document.visibilityState === "hidden") flush(); };
    document.addEventListener("visibilitychange", onHide);
    window.addEventListener("pagehide", flush);
    return () => {
      io.disconnect();
      flush();
      document.removeEventListener("visibilitychange", onHide);
      window.removeEventListener("pagehide", flush);
    };
  }, [pathname]);

  // Plata începută și cererile (la trimiterea formularului), clicurile spre parteneri (la clic pe link).
  useEffect(() => {
    if (!allowed()) return;
    const ev = (el: Element | null | undefined): Ev | null => {
      const t = el?.getAttribute("data-cat-ev");
      const r = el?.getAttribute("data-cat-ref");
      return t && r ? { t, r, p: el?.getAttribute("data-cat-pl") } : null;
    };
    const onSubmit = (e: SubmitEvent) => { const x = ev((e.target as Element | null)?.closest?.("form[data-cat-ev]")); if (x) send([x], false); };
    const onClick = (e: MouseEvent) => { const x = ev((e.target as Element | null)?.closest?.("a[data-cat-ev]")); if (x) send([x], false); };
    document.addEventListener("submit", onSubmit, { capture: true });
    document.addEventListener("click", onClick, { capture: true });
    return () => {
      document.removeEventListener("submit", onSubmit, { capture: true });
      document.removeEventListener("click", onClick, { capture: true });
    };
  }, []);
  return null;
}
