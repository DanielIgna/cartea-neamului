import { describe, expect, it } from "vitest";
import { existsSync } from "node:fs";
import { loadCollection } from "@/lib/continut/colectii";
import { faqItems, links } from "@/lib/continut/markdown";
import { GEN_REGIONS, genRegionPath } from "@/lib/genealogie-regiuni";
import { EPOCI, LEGATE, PATH, REGIUNI, SEO, istoriaBlocks } from "@/lib/istorie/istoria-neamului";
import { PUBLIC_PAGES } from "@/lib/public-pages";
import { PUBLIC_SECTIONS } from "@/lib/public-sections";
import { config } from "@/middleware";

const entries = [...loadCollection("ghid"), ...loadCollection("glosar")];
const known = new Set([...PUBLIC_PAGES.map((p) => p.path), ...PUBLIC_SECTIONS.map((s) => s.hub), ...entries.map((e) => e.path), ...GEN_REGIONS.map(genRegionPath)]);
const { before, after } = istoriaBlocks();
const all = [...before, ...after];

describe("Istoria Neamului (/istoria-neamului)", () => {
  it("e pagină publică: în PUBLIC_PAGES, în middleware și cu varianta gata făcută", () => {
    expect(PUBLIC_PAGES.some((p) => p.path === PATH)).toBe(true);
    expect(config.matcher).toContain(PATH);
    expect(existsSync(`src/app/(public)/pub/[v]${PATH}/page.tsx`)).toBe(true);
    expect(SEO.title.length).toBeLessThanOrEqual(60);
    expect(SEO.description.length).toBeGreaterThanOrEqual(120);
    expect(SEO.description.length).toBeLessThanOrEqual(155);
  });

  it("are exploratorul de regiuni pus în text și bara de epoci duce la capitole care există", () => {
    expect(after.length).toBeGreaterThan(0);
    const ids = new Set(all.filter((b) => b.t === "h2").map((b) => ("id" in b ? b.id : "")));
    for (const e of EPOCI) expect(ids.has(e.id), e.id).toBe(true);
  });

  it("toate legăturile duc la pagini care există", () => {
    const hrefs = [...links(all), ...LEGATE.map((l) => l.href), ...REGIUNI.flatMap((r) => [r.pagina, ...r.ghiduri.map((g) => g.href)])];
    for (const h of hrefs) expect(known.has(h.split("#")[0]), h).toBe(true);
  });

  it("fiecare regiune istorică de pe site e și aici, iar FAQ-ul are cel puțin 5 întrebări", () => {
    for (const r of GEN_REGIONS) expect(REGIUNI.some((x) => x.slug === r.slug), r.slug).toBe(true);
    expect(faqItems(all).length).toBeGreaterThanOrEqual(5);
  });
});
