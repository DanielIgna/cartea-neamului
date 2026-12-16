"use client";
import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { ctaTarget } from "@/lib/cta";

/**
 * Numărarea anonimă a vizitelor (Admin → Analiză, src/lib/vizite.ts): la fiecare pagină deschisă trimite doar adresa paginii,
 * site-ul de unde a venit omul, eticheta de campanie din link (utm_…), lățimea ecranului și limba paginii. Nu pune cookie-uri și
 * nu ține nimic în browser. La clic pe un buton de început („Începe arborele”, „Plătește”) trimite doar adresa butonului, iar la clic pe un desen doar numele desenului. O pagină sau un buton se numără o singură dată cât omul navighează prin site (ținut doar în memoria paginii), iar un tab deschis în spate abia când e privit (16.12.2026). Cine are „Do Not Track” sau „Global Privacy Control” pornit nu e numărat deloc.
 */
/**
 * Ce s-a numărat deja în tabul acesta, ținut doar în memoria paginii (nu în sessionStorage: Confidențialitatea promite, în toate
 * limbile, că nu ținem nimic în browser). Ține cât navighează omul prin site fără reîncărcare: o pagină revăzută sau un buton
 * apăsat de 5 ori se numără o dată.
 */
const counted = new Set<string>();
function firstInSession(key: string): boolean {
  if (counted.has(key)) return false;
  counted.add(key);
  return true;
}

function beacon(body: string) {
  try {
    if (!navigator.sendBeacon?.("/api/vizita", new Blob([body], { type: "application/json" })))
      void fetch("/api/vizita", { method: "POST", body, keepalive: true, headers: { "content-type": "application/json" } }).catch(() => {});
  } catch { /* nu e nimic de făcut */ }
}

export default function VisitBeacon() {
  const pathname = usePathname();
  const first = useRef(true);
  useEffect(() => {
    const nav = navigator as Navigator & { globalPrivacyControl?: boolean; doNotTrack?: string };
    if (nav.globalPrivacyControl || nav.doNotTrack === "1") return;
    // Browserele conduse de programe (testare, roboți care citesc pagini) se dau singure de gol: nu le numărăm.
    if (nav.webdriver || !nav.languages?.length) return;
    const q = new URLSearchParams(window.location.search);
    // Sursa (site-ul din care a venit) contează doar la prima pagină; la paginile următoare omul vine din site.
    const ref = first.current ? document.referrer || null : null;
    first.current = false;
    const path = window.location.pathname;
    const send = () => {
      // O singură vizită pe sesiune pentru aceeași pagină (16.12.2026: mai puține scrieri, baza Neon doarme mai mult).
      if (!firstInSession(`cn-vizita:${path}`)) return;
      beacon(JSON.stringify({
        path, ref, src: q.get("src"),
        us: q.get("utm_source") ?? q.get("ref"), um: q.get("utm_medium"), uc: q.get("utm_campaign"),
        w: Math.round(window.innerWidth), lang: document.documentElement.lang || null,
      }));
    };
    // Tab deschis în spate (sau pagină pregătită dinainte): se numără abia când omul chiar o vede.
    if (document.visibilityState === "visible") { send(); return; }
    const onVisible = () => {
      if (document.visibilityState !== "visible") return;
      document.removeEventListener("visibilitychange", onVisible);
      if (window.location.pathname === path) send();
    };
    document.addEventListener("visibilitychange", onVisible);
    return () => document.removeEventListener("visibilitychange", onVisible);
  }, [pathname]);

  // Clicurile pe butoanele de început („Începe arborele”, „Plătește”, „Dăruiește”…): doar spre ce adresă duc și de pe ce pagină.
  useEffect(() => {
    const nav = navigator as Navigator & { globalPrivacyControl?: boolean; doNotTrack?: string };
    if (nav.globalPrivacyControl || nav.doNotTrack === "1") return;
    const onClick = (e: MouseEvent) => {
      const fig = (e.target as Element | null)?.closest?.("[data-img]");
      if (fig) {
        // Clic pe un desen din ghid sau glosar (Admin → SEO → Imagini): doar numele desenului și pagina.
        const img = (fig.getAttribute("data-img") ?? "").slice(0, 60);
        if (firstInSession(`cn-img:${window.location.pathname}:${img}`)) beacon(JSON.stringify({ path: window.location.pathname, img }));
        return;
      }
      const el = (e.target as Element | null)?.closest?.("a[href], [data-cta]");
      if (!el) return;
      const target = el.getAttribute("data-cta") || ctaTarget(el.getAttribute("href"));
      if (!target) return;
      const cta = target.slice(0, 60);
      if (firstInSession(`cn-cta:${window.location.pathname}:${cta}`)) beacon(JSON.stringify({ path: window.location.pathname, cta }));
    };
    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, []);
  return null;
}
