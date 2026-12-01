import { preload } from "react-dom";

/**
 * Fonturile de deasupra paginii, cerute din primul moment (01.12.2026): titlurile (Alegreya 700) și textul (Alegreya Sans 400),
 * doar literele latine și cele românești (ă, ș, ț). Veneau după prima afișare și tot textul se muta când apăreau: Google măsura
 * o „săritură” (CLS) de ~1 pe calculator. Fișierele sunt în public/fonts (copiate din @fontsource), iar @font-face-ul lor e la
 * începutul lui globals.css, după cele din @fontsource, ca să le înlocuiască doar pe acestea (chirilica, greaca rămân la fel).
 */
export const CRITICAL_FONTS = [
  "/fonts/alegreya-latin-700-normal.woff2",
  "/fonts/alegreya-latin-ext-700-normal.woff2",
  "/fonts/alegreya-sans-latin-400-normal.woff2",
  "/fonts/alegreya-sans-latin-ext-400-normal.woff2",
] as const;

export function preloadCriticalFonts() {
  for (const href of CRITICAL_FONTS) preload(href, { as: "font", type: "font/woff2", crossOrigin: "anonymous" });
}
