import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site-url";
import { PRIVATE_PREFIXES } from "@/lib/public-pages";

/**
 * Ce pot citi motoarele de căutare: tot site-ul public, nu arborii, invitațiile, datele cuiva sau panoul de admin.
 * Pe lângă părțile private, nu irosim vizitele robotului pe căutarea din site (/cauta?q=…, oricum „noindex”) și pe adresele cu
 * parametri de urmărire (?src=…, ?utm_…), care sunt aceeași pagină ca adresa curată (planul SEO, 18.11.2026).
 * Fără „Host:” (Google n-o folosește); adresa principală o spun canonicele și sitemap-ul.
 */
export const CRAWL_WASTE = ["/cauta?", "/*?src=", "/*&src=", "/*?utm_", "/*&utm_"];

/**
 * Roboții motoarelor cu răspunsuri (Daniel, 09.12.2026, AEO/GEO): primesc același acces ca toți, dar numit, ca nicio regulă
 * implicită a lor să nu-i țină deoparte. Un robot cu grupul lui ignoră grupul „*”, deci părțile private se repetă aici.
 */
export const AI_BOTS = [
  "GPTBot", "OAI-SearchBot", "ChatGPT-User", "ClaudeBot", "Claude-SearchBot", "Claude-User", "anthropic-ai", "PerplexityBot", "Perplexity-User",
  "Google-Extended", "Applebot-Extended", "Bingbot", "CCBot", "Meta-ExternalAgent", "DuckAssistBot", "MistralAI-User", "cohere-ai",
];

/**
 * Pentru roboții AI, în plus (Daniel, 16.12.2026, ca baza Neon să poată dormi): /api/ și paginile care citesc baza la fiecare
 * deschidere (căutarea, linkurile de invitație și de cod, formularele). Paginile publice din cache rămân deschise.
 */
export const AI_DB_ROUTES = ["/api/", "/cauta", "/i/", "/activare", "/arhiva", "/invitat", "/invitatii", "/parere", "/problema", "/securitate", "/scoala/fisa/", "/card/"];

export default function robots(): MetadataRoute.Robots {
  const disallow = [...PRIVATE_PREFIXES, ...CRAWL_WASTE];
  const aiDisallow = [...new Set([...disallow, ...AI_DB_ROUTES])];
  return {
    rules: [{ userAgent: "*", allow: "/", disallow }, { userAgent: AI_BOTS, allow: "/", disallow: aiDisallow }],
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
