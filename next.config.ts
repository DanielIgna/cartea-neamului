import type { NextConfig } from "next";

const dev = process.env.NODE_ENV !== "production";

// Legătura „live” a arborelui merge direct din browser la serverul de realtime (adresa vine din variabilele de mediu).
const realtime = (() => {
  try {
    const u = new URL(process.env.NEON_REALTIME_URL ?? "");
    return [`https://${u.host}`, `wss://${u.host}`];
  } catch {
    return [];
  }
})();

// Pozele, actele și glasul se deschid printr-o adresă semnată, direct de la stocarea de fișiere (Neon Object Storage, S3).
const storage = (() => {
  try {
    return [`https://${new URL(process.env.NEON_STORAGE_ENDPOINT_URL_S3 || process.env.AWS_ENDPOINT_URL_S3 || "").host}`];
  } catch {
    return [];
  }
})();
const files = [...storage, "https://*.neon.tech"].join(" ");

/**
 * Ce are voie să încarce o pagină: totul de pe site, plus plăcile hărții (OpenStreetMap) și pozele din contul Google.
 * Fonturile sunt pe site; „Continuă cu Google” e o trecere de pagină, nu o încărcare. Paginile nu pot fi puse în cadrul altui site.
 * Next pune scripturi și stiluri în pagină, de aceea 'unsafe-inline'; în dezvoltare mai cere și 'unsafe-eval'.
 */
/** „Nu sunt robot” (Cloudflare Turnstile) la contul nou: doar dacă e pusă cheia, altfel nimic de la Cloudflare. */
const turnstile = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY?.trim() ? " https://challenges.cloudflare.com" : "";
const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${dev ? " 'unsafe-eval'" : ""}${turnstile}`,
  "style-src 'self' 'unsafe-inline'",
  `img-src 'self' data: blob: https://tile.openstreetmap.org https://*.tile.openstreetmap.org https://*.googleusercontent.com ${files}`,
  "font-src 'self' data:",
  `media-src 'self' blob: data: ${files}`,
  `connect-src 'self' ${files}${realtime.length ? ` ${realtime.join(" ")}` : ""}${dev ? " ws:" : ""}`,
  "worker-src 'self' blob:",
  "manifest-src 'self'",
  `frame-src 'self'${turnstile}`,
  "frame-ancestors 'self'",
  // Plata: formularul de pe /plata trimite la server, care redirecționează spre pagina Stripe; fără Stripe aici, browserul oprește redirecționarea.
  "form-action 'self' https://accounts.google.com https://checkout.stripe.com",
  "base-uri 'self'",
  "object-src 'none'",
].join("; ");

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  // Doar prin https, și la următoarele vizite (un an), ca nimeni să nu poată prinde parola pe o rețea Wi-Fi străină.
  ...(dev ? [] : [{ key: "Strict-Transport-Security", value: "max-age=31536000" }]),
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  // Microfonul doar pentru site (amintirile spuse cu glasul); restul, oprite.
  { key: "Permissions-Policy", value: "microphone=(self), camera=(), geolocation=(), payment=(), usb=(), bluetooth=(), serial=(), hid=(), midi=(), magnetometer=(), gyroscope=(), accelerometer=(), display-capture=(), browsing-topics=(), interest-cohort=()" },
  { key: "Content-Security-Policy", value: csp },
];

const config: NextConfig = {
  serverExternalPackages: ["@electric-sql/pglite"],
  poweredByHeader: false,
  // Pagina 404 pentru adresele care nu există: site-ul are două cadre fără unul comun (app/(site) și app/(public)).
  experimental: { globalNotFound: true },
  // Ghidurile, glosarul și celelalte texte publice sunt fișiere din content/, citite și când o pagină se reface din cache.
  // Cardurile de distribuit (/api/card) desenează cu Alegreya, din src/assets/fonturi (latin + latin-ext lipite).
  outputFileTracingIncludes: { "/**": ["./content/**/*"], "/api/card": ["./src/assets/fonturi/*.woff"] },
  // Pozele prin next/image: cel mult 1920 px lățime (nu 2048/3840, care trimiteau poza aproape întreagă pe ecranele mari)
  // și păstrate o lună în cache; pozele din public/home sunt fișiere fixe, schimbate doar la publicare.
  images: { formats: ["image/avif", "image/webp"], deviceSizes: [640, 750, 828, 1080, 1200, 1600, 1920], minimumCacheTTL: 2678400 },
  // Titlul, descrierea și poza pentru previzualizarea linkurilor stau în <head> chiar din primul HTML, pentru orice browser sau robot
  // (altfel Next le poate trimite mai târziu, în corpul paginii, celor pe care nu-i recunoaște ca roboți).
  htmlLimitedBots: /.*/,
  // Pagina de eroare a bibliotecii de conectare (în engleză) e înlocuită de a noastră, cu același cod de eroare.
  async redirects() {
    return [
      { source: "/api/auth/error", destination: "/intrare/eroare", permanent: false },
      // Paginile de istorie au primit nume noi (11 noiembrie 2026); linkurile vechi duc tot acolo, cu ?p= și #epoca păstrate.
      { source: "/firul-vremii", destination: "/istoria-umanitatii", permanent: true },
      { source: "/de-la-adam-la-hristos", destination: "/genealogii-vechi", permanent: true },
      { source: "/istoria-bisericii", destination: "/libertatea-de-a-crede", permanent: true },
      // Cine scrie de mână /preturi sau /planuri ajunge la prețurile de pe prima pagină (Daniel, 13 noiembrie 2026), direct pe
      // adresa principală, fără www (altfel ar fi două salturi: spre www, apoi înapoi).
      { source: "/preturi", destination: "https://carteaneamului.ro/#preturi", statusCode: 301 },
      { source: "/planuri", destination: "https://carteaneamului.ro/#preturi", statusCode: 301 },
      // Crăciunul are pagina lui de dinainte (tradusă în toate limbile); /cadouri/craciun duce acolo (planul SEO, 18.11.2026).
      { source: "/cadouri/craciun", destination: "/cadou-de-sarbatori", permanent: true },
      // Adresa scurtă a paginii despre românii din SUA (Daniel, 17.11.2026) duce la cea existentă, cu statele și orașele ei.
      { source: "/diaspora/sua", destination: "/diaspora/statele-unite", permanent: true },
      { source: "/diaspora/sua/:b", destination: "/diaspora/statele-unite/:b", permanent: true },
    ];
  },
  // Fișierul cheii IndexNow (/<cheie>.txt), vezi src/lib/seo/indexnow.ts. Fișierele din public/ (robots, sw.js) au întâietate.
  async rewrites() {
    return [{ source: "/:key([a-zA-Z0-9-]{8,128}).txt", destination: "/api/indexnow/cheie?k=:key" }];
  },
  async headers() {
    // Fișa „Arborele meu” (/widget/arbore/…) e făcută să stea pe alte site-uri: își pune singură regulile (fără scripturi).
    return [
      { source: "/:path((?!widget/arbore/).*)", headers: securityHeaders },
      // Fonturile din public/fonts (src/lib/fonturi.ts) nu se schimbă niciodată sub același nume: păstrate un an în browser.
      { source: "/fonts/:file*", headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }] },
    ];
  },
};
export default config;
