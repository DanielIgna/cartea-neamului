import { describe, expect, it } from "vitest";
import { existsSync } from "node:fs";
import { GET as llms } from "@/app/llms.txt/route";
import { GET as llmsFull } from "@/app/llms-full.txt/route";
import { LOCALES } from "@/i18n/locales";
import { DEFAULT_SETTINGS } from "@/lib/plans";
import { PUBLIC_PAGES, pageLocales } from "@/lib/public-pages";
import { sitemapGroups } from "@/lib/continut/sitemap";
import { ALEGERE_PATH, AEO_PAGE_LOCALES, DESPRE_PATH, SOCIALS, aeoContent, aeoJsonLd, type AeoKind } from "@/lib/seo/aeo-pagini";
import { config } from "@/middleware";
import { homeFaq } from "@/lib/seo/home-faq";
import { AI_BOTS } from "@/app/robots";
import { LOCALES as ALL } from "@/i18n/locales";
import { hubContent } from "@/lib/seo/ghid-comparatie";

/** Etapa 3 AEO (Daniel, 09.12.2026): comparația site-urilor de genealogie și „Despre”, în ro, en, it, es, de, fr. */
const s = DEFAULT_SETTINGS;
const words = (t: string) => t.split(/\s+/).filter(Boolean).length;
const KINDS: [AeoKind, string][] = [["alegere", ALEGERE_PATH], ["despre", DESPRE_PATH]];

describe("paginile AEO din etapa 3", () => {
  it("sunt publice în 6 limbi: PUBLIC_PAGES, middleware, varianta gata făcută, sitemap", () => {
    const urls = new Set(sitemapGroups().flatMap((g) => g.urls.map((u) => u.path)));
    for (const [, path] of KINDS) {
      expect(PUBLIC_PAGES.some((p) => p.path === path && !p.roOnly)).toBe(true);
      expect(config.matcher).toContain(path);
      expect(existsSync(`src/app/(public)/pub/[v]${path}/page.tsx`)).toBe(true);
      expect(existsSync(`src/app/(site)${path}/page.tsx`)).toBe(true);
      expect([...pageLocales(path)].sort()).toEqual([...AEO_PAGE_LOCALES].sort());
      for (const p of [path, `/en${path}`, `/it${path}`, `/de${path}`]) expect(urls.has(p), p).toBe(true);
      expect(urls.has(`/tr${path}`)).toBe(false);
    }
  });

  it("prețurile vin din Admin (69 lei / 14 €, apoi 56 lei / 12 €), fără coduri, fără prețurile celorlalți", () => {
    for (const [kind] of KINDS) for (const l of AEO_PAGE_LOCALES) {
      const c = JSON.stringify(aeoContent(kind, l, s));
      expect(c, `${kind} ${l}`).not.toMatch(/\b55\b|NEAM90|Sector 5|\$\s?\d|\d\s?USD/);
      expect(c, `${kind} ${l}`).toContain(l === "ro" ? "69 lei" : "14 €");
      expect(c, `${kind} ${l}`).toContain(l === "ro" ? "56 lei" : "12 €");
      expect(c, `${kind} ${l}`).not.toMatch(/Biblie|Bible|Mormon|biseric[aă] mormon/i);
    }
  });

  it("titlu ≤ 60, descriere 110–160, răspunsuri de 30–75 de cuvinte, comparația are tabelul cu 5 site-uri", () => {
    for (const [kind] of KINDS) for (const l of AEO_PAGE_LOCALES) {
      const c = aeoContent(kind, l, s);
      expect(c.title.length, `${kind} ${l} title`).toBeLessThanOrEqual(60);
      expect(c.description.length, `${kind} ${l} desc ${c.description.length}`).toBeGreaterThanOrEqual(110);
      expect(c.description.length, `${kind} ${l} desc ${c.description.length}`).toBeLessThanOrEqual(160);
      expect(c.faq.length).toBeGreaterThanOrEqual(kind === "alegere" ? 8 : 3);
      for (const f of c.faq) {
        expect(f.q.trim().endsWith("?"), `${l}: ${f.q}`).toBe(true);
        expect(words(f.a), `${kind} ${l}: ${f.q} ${words(f.a)}`).toBeGreaterThanOrEqual(30);
        expect(words(f.a), `${kind} ${l}: ${f.q} ${words(f.a)}`).toBeLessThanOrEqual(75);
      }
      if (kind === "alegere") {
        expect(c.table?.rows.map((r) => r[0].split(" ")[0])).toEqual(["Cartea", "FamilySearch", "MyHeritage", "Ancestry", "Geni"]);
        for (const r of c.table!.rows) expect(r).toHaveLength(c.table!.head.length);
      }
    }
  });

  it("„Despre” are datele verificabile ale operatorului, fără adresa de acasă", () => {
    const c = JSON.stringify(aeoContent("despre", "ro", s));
    for (const t of ["51278711", "F2025004245004", "Cluj-Napoca", "2026", "PERSOANĂ FIZICĂ AUTORIZATĂ"]) expect(c).toContain(t);
    expect(c).not.toMatch(/Negoiu|400676/);
  });

  it("datele structurate: Organization cu sameAs, fondare, email, fără adresă de stradă + FAQPage", () => {
    for (const [kind] of KINDS) {
      const j = aeoJsonLd(kind, "fr", aeoContent(kind, "fr", s));
      const g = j["@graph"] as Record<string, unknown>[];
      const org = g.find((x) => x["@type"] === "Organization")!;
      expect(org.sameAs).toEqual(SOCIALS);
      expect(org.foundingDate).toBe("2026");
      expect(JSON.stringify(org)).not.toMatch(/Negoiu|streetAddress/);
      expect(g.find((x) => x["@type"] === "FAQPage")).toBeTruthy();
      expect(g[0]["@type"]).toBe(kind === "despre" ? "AboutPage" : "WebPage");
    }
  });

  it("apar în /llms.txt și cu tot textul în /llms-full.txt", async () => {
    const a = await (await llms()).text();
    const b = await (await llmsFull()).text();
    for (const [, path] of KINDS) expect(a).toContain(`${path})`);
    expect(b).toContain("FamilySearch");
    expect(b).toContain("51278711");
  });

  it("Bing / ChatGPT Search: 10 întrebări pe prima pagină (ro, en), cu cadoul și actele, prețul real; roboții numiți", () => {
    for (const l of ["ro", "en-GB"] as const) {
      const f = homeFaq(l, { ...s, on: true });
      expect(f.length, l).toBeGreaterThanOrEqual(10);
      const t = JSON.stringify(f);
      expect(t).not.toMatch(/\b55\b/);
      expect(t).toMatch(l === "ro" ? /nuntă/ : /wedding/);
      expect(t).toContain(l === "ro" ? "56 lei" : "12 €");
    }
    for (const b of ["Bingbot", "GPTBot", "OAI-SearchBot", "ChatGPT-User", "ClaudeBot", "PerplexityBot", "Google-Extended", "Applebot-Extended"]) expect(AI_BOTS).toContain(b);
  });

  it("toate limbile: întrebările ghidului și ale primei pagini au pozele/actele și cadoul (≥ 11), 30–75 de cuvinte", () => {
    for (const l of ALL) {
      const f = homeFaq(l, { ...s, on: true });
      expect(f.length, l).toBeGreaterThanOrEqual(10);
      const h = hubContent(l, s).faq;
      expect(h.length, l).toBeGreaterThanOrEqual(11);
      for (const x of h.slice(-2)) {
        expect(x.q.trim().endsWith("?") || x.q.trim().endsWith(";"), `${l}: ${x.q}`).toBe(true);
        expect(words(x.a), `${l}: ${x.q}`).toBeGreaterThanOrEqual(30);
        expect(words(x.a), `${l}: ${x.q}`).toBeLessThanOrEqual(75);
      }
    }
  });
});
