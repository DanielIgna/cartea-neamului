import { describe, expect, it } from "vitest";
import { existsSync } from "node:fs";
import robots, { AI_BOTS, AI_DB_ROUTES } from "@/app/robots";
import { GET as llms } from "@/app/llms.txt/route";
import { GET as llmsFull } from "@/app/llms-full.txt/route";
import { LOCALES } from "@/i18n/locales";
import { DEFAULT_SETTINGS } from "@/lib/plans";
import { PUBLIC_PAGES, pageLocales } from "@/lib/public-pages";
import { sitemapGroups } from "@/lib/continut/sitemap";
import { HUB_PATH, hubContent, hubJsonLd, hubPrices } from "@/lib/seo/ghid-comparatie";
import { homeJsonLd, homeFaq } from "@/lib/seo/home-faq";
import { config } from "@/middleware";

/** AEO/GEO (Daniel, 09.12.2026): ghidul în toate limbile, datele structurate cu prețurile din Admin, llms.txt, robots. */
const s = DEFAULT_SETTINGS;
const words = (t: string) => t.split(/\s+/).filter(Boolean).length;

describe("ghidul „arbore online vs. desenat de mână”", () => {
  it("e pagină publică în toate limbile: PUBLIC_PAGES, middleware, varianta gata făcută, sitemap", () => {
    expect(PUBLIC_PAGES.some((p) => p.path === HUB_PATH && !p.roOnly)).toBe(true);
    expect(config.matcher).toContain(HUB_PATH);
    expect(existsSync(`src/app/(public)/pub/[v]${HUB_PATH}/page.tsx`)).toBe(true);
    expect(pageLocales(HUB_PATH)).toEqual(LOCALES);
    const urls = new Set(sitemapGroups().flatMap((g) => g.urls.map((u) => u.path)));
    for (const p of [HUB_PATH, `/en${HUB_PATH}`, `/it${HUB_PATH}`, `/tr${HUB_PATH}`]) expect(urls.has(p), p).toBe(true);
  });

  it("prețurile vin din Admin: 69 lei primul an, 56 lei din al doilea an, niciun „55 lei” inventat", () => {
    const ro = hubPrices("ro", s);
    expect(ro.basic).toBe("69 lei");
    expect(ro.renew).toBe("56 lei");
    expect(hubPrices("it", s).basic).toBe("14 €");
    for (const l of LOCALES) {
      const c = JSON.stringify(hubContent(l, s));
      expect(c, l).not.toMatch(/\b55\b|NEAM90|Sector 5/);
      expect(c, l).toContain(l === "ro" ? "69 lei" : "14");
    }
  });

  it("fiecare limbă: titlu ≤ 60, descriere 110–160, 4 întrebări H2, tabel de 7 rânduri, 9 întrebări de 30–75 de cuvinte", () => {
    for (const l of LOCALES) {
      const c = hubContent(l, s);
      expect(c.title.length, `${l} title`).toBeLessThanOrEqual(60);
      expect(c.description.length, `${l} desc ${c.description.length}`).toBeGreaterThanOrEqual(110);
      expect(c.description.length, `${l} desc ${c.description.length}`).toBeLessThanOrEqual(160);
      expect(c.sections).toHaveLength(4);
      expect(c.table.rows).toHaveLength(7);
      expect(c.faq.length).toBeGreaterThanOrEqual(8);
      for (const f of c.faq) {
        expect(f.q.trim().endsWith("?") || f.q.trim().endsWith(";"), `${l}: ${f.q}`).toBe(true);
        // ebraica, greaca și turca au cuvinte mai lungi/scurte; ținta e 40–60, toleranța 30–75.
        expect(words(f.a), `${l}: ${f.q}`).toBeGreaterThanOrEqual(30);
        expect(words(f.a), `${l}: ${f.q}`).toBeLessThanOrEqual(75);
      }
    }
  });

  it("datele structurate: WebApplication, OfferCatalog cu RON/EUR/USD și FAQPage în limba paginii", () => {
    const j = hubJsonLd("es", { ...s, on: true }, hubContent("es", s));
    const g = j["@graph"] as Record<string, unknown>[];
    const types = g.map((x) => x["@type"]);
    expect(types).toEqual(expect.arrayContaining(["WebPage", "WebApplication", "OfferCatalog", "FAQPage"]));
    const cat = g.find((x) => x["@type"] === "OfferCatalog") as { itemListElement: { price: string; priceCurrency: string; priceSpecification: { priceCurrency: string }[] }[] };
    expect(cat.itemListElement[0]).toMatchObject({ price: "14", priceCurrency: "EUR" });
    expect(cat.itemListElement[1]).toMatchObject({ price: "12", priceCurrency: "EUR" });
    expect(cat.itemListElement[0].priceSpecification.map((p) => p.priceCurrency)).toEqual(["RON", "EUR", "USD"]);
    const faq = g.find((x) => x["@type"] === "FAQPage") as { inLanguage: string; mainEntity: unknown[] };
    expect(faq.inLanguage).toBe("es");
    expect(faq.mainEntity.length).toBeGreaterThanOrEqual(8);
  });

  it("prima pagină: aplicația are toate limbile și reînnoirea Basic în oferte", () => {
    const names = { app: "Cartea Neamului", book: "Cartea neamului în PDF", tiers: { basic: "Basic", familie: "Familie", premium: "Premium" } };
    const j = homeJsonLd("ro", { ...s, on: true }, "d", homeFaq("ro", { ...s, on: true }), names);
    const app = (j["@graph"] as Record<string, unknown>[]).find((x) => x["@type"] === "WebApplication") as { inLanguage: string[]; offers: { price: string }[] };
    expect(app.inLanguage).toEqual([...LOCALES]);
    expect(app.offers.map((o) => o.price)).toEqual(expect.arrayContaining(["69", "56", "149", "249"]));
  });
});

describe("robots.txt și llms.txt pentru motoarele AI", () => {
  it("roboții AI sunt numiți, cu aceleași părți private oprite", () => {
    const r = robots();
    const rules = r.rules as { userAgent: string | string[]; allow: string; disallow: string[] }[];
    const ai = rules.find((x) => Array.isArray(x.userAgent))!;
    for (const b of ["GPTBot", "OAI-SearchBot", "ClaudeBot", "PerplexityBot", "Google-Extended"]) expect(AI_BOTS).toContain(b);
    expect(ai.allow).toBe("/");
    for (const p of rules[0].disallow) expect(ai.disallow).toContain(p);
    // În plus (16.12.2026): /api/ și rutele care citesc baza; paginile publice din cache rămân deschise.
    for (const p of AI_DB_ROUTES) expect(ai.disallow).toContain(p);
    for (const p of ["/", "/ghid", "/nume", "/diaspora", "/llms.txt"]) expect(ai.disallow).not.toContain(p);
  });

  it("llms.txt are prețurile și ghidul în fiecare limbă; llms-full.txt are textul întreg", async () => {
    const txt = await (await llms()).text();
    expect(txt).toContain("69 lei pe an în primul an");
    expect(txt).toContain("56 lei pe an din al doilea an");
    expect(txt).toContain(`/tr${HUB_PATH}`);
    expect(txt).not.toMatch(/\b55 lei\b/);
    const full = await (await llmsFull()).text();
    expect(full).toContain("| --- | --- | --- |");
    expect(full).toContain(`/he${HUB_PATH}`);
    expect(full.length).toBeGreaterThan(50_000);
  });
});

describe("Etapa 2: paginile deja indexate", () => {
  it("orice Article primește speakable, și în @graph; restul rămâne la fel", async () => {
    const { withSpeakable } = await import("@/components/JsonLd");
    expect(withSpeakable({ "@type": "Article", headline: "x" })).toHaveProperty("speakable.cssSelector", ["h1", ".lead"]);
    expect((withSpeakable({ "@graph": [{ "@type": "Article" }, { "@type": "FAQPage" }] }) as { "@graph": object[] })["@graph"][1]).not.toHaveProperty("speakable");
    expect(withSpeakable({ "@type": "Article", speakable: 1 })).toHaveProperty("speakable", 1);
  });
  it("llms-full.txt listează paginile indexate pe grupe (nume, diaspora, ghiduri)", async () => {
    const full = await (await llmsFull()).text();
    expect(full).toContain("# Toate paginile publice indexate, pe grupe");
    expect(full).toMatch(/carteaneamului\.ro\/nume\//);
    expect(full).toMatch(/carteaneamului\.ro\/diaspora\//);
  });
});
