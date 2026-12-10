import { SEO_FOCUS } from "@/lib/continut/focus-seo";
import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { getName, loadNames } from "@/lib/continut/nume";
import { NAME_LANGS, intlIndexable, langsOf, loadTranslations, nameLangsSource } from "@/lib/continut/nume-limbi";
import { NAME_UI } from "@/lib/continut/nume-limbi-ui";
import { hasRealTranslation, pathForLocale } from "@/lib/traduceri-reale";
import { sitemapGroups } from "@/lib/continut/sitemap";

/** Paginile de nume în alte limbi (Daniel, 04.12.2026). */
describe("numele de familie în alte limbi", () => {
  it("lista citită de middleware e la zi (altfel: npx tsx scripts/nume-limbi.ts)", () => {
    expect(readFileSync("src/lib/continut/nume-limbi-generat.ts", "utf8")).toBe(nameLangsSource());
  });

  it("engleza are cele 30 de nume, fiecare cu sensul și povestea, fără teme interzise", () => {
    const en = loadTranslations("en");
    expect(Object.keys(en).length).toBeGreaterThanOrEqual(30);
    for (const must of ["popescu", "popa", "pop", "ionescu", "radu", "munteanu", "moldovan"]) expect(en[must], must).toBeTruthy();
    for (const [slug, t] of Object.entries(en)) {
      expect(getName(slug), slug).toBeTruthy();
      expect(t.meaning.length, slug).toBeGreaterThan(20);
      const all = [t.meaning, t.note ?? "", ...(t.story ?? [])].join(" ");
      expect(all, slug).not.toMatch(/\b(DNA|ADN|funeral|burial|grave|died|death|printed book|discount)\b/i);
    }
  });

  it("celelalte limbi au câte cel puțin 10 nume, iar nicio limbă nu vorbește de ADN, moarte, carte tipărită sau reduceri", () => {
    const banned = /\b(DNA|ADN|funeral|burial|grave|died|death|deaths|printed book|discount|morti|morte|muerte|muertos|Tod|Tode|gestorben|décès|mort|morts|overlijden|overleden|død|døde|begravelse)\b/i;
    for (const l of NAME_LANGS) {
      const all = loadTranslations(l);
      if (l !== "en") expect(Object.keys(all).length, l).toBeGreaterThanOrEqual(10);
      for (const [slug, t] of Object.entries(all)) expect([t.meaning, t.note ?? "", ...(t.story ?? [])].join(" "), `${l}/${slug}`).not.toMatch(banned);
      expect(JSON.stringify({ ...NAME_UI[l], title: null }), l).not.toMatch(banned);
    }
  });

  it("o traducere există doar pentru o limbă cu textele comune", () => {
    for (const l of NAME_LANGS) if (!NAME_UI[l]) expect(Object.keys(loadTranslations(l)).length, l).toBe(0);
  });

  it("/en/nume/popescu are text; un nume netradus trimite la română", () => {
    expect(hasRealTranslation("/nume/popescu", "en-GB")).toBe(true);
    expect(hasRealTranslation("/nume", "en-GB")).toBe(true);
    const untranslated = loadNames().find((n) => !langsOf(n.slug).length)!;
    expect(hasRealTranslation(`/nume/${untranslated.slug}`, "en-GB")).toBe(false);
    expect(pathForLocale(`/nume/${untranslated.slug}`, "en-GB")).toBe(`/nume/${untranslated.slug}`);
    expect(hasRealTranslation("/nume/popescu", "hu")).toBe(false);
  });

  it("sitemap: paginile în engleză, cu hreflang reciproc și x-default spre română", () => {
    const urls = sitemapGroups().find((g) => g.name === "nume")!.urls;
    const ro = urls.find((u) => u.path === "/nume/popescu")!;
    expect(ro.alternates).toMatchObject({ ro: "/nume/popescu", en: "/en/nume/popescu", "x-default": "/nume/popescu" });
    // Concentrarea din 10.12.2026 (src/lib/continut/focus-seo.ts): numele traduse ies din sitemap; fără ea intră toate cele peste prag.
    expect(urls.some((u) => u.path === "/en/nume/popescu")).toBe(!SEO_FOCUS);
    expect(intlIndexable(loadTranslations("en").popescu, false)).toBe(true);
    expect(intlIndexable(loadTranslations("en").popescu)).toBe(!SEO_FOCUS);
    expect(urls.some((u) => u.path === "/en/nume")).toBe(true);
    for (const u of urls.filter((x) => x.path.startsWith("/en/nume/"))) {
      const slug = u.path.split("/").pop()!;
      expect(intlIndexable(loadTranslations("en")[slug]), slug).toBe(true);
    }
  });
});
