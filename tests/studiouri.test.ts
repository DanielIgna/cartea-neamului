import { describe, expect, it } from "vitest";
import { existsSync, statSync } from "node:fs";
import { PUBLIC_PAGES } from "@/lib/public-pages";
import { HUB_TEXT, SECTOR5_FAQ, SECTOR5_IMAGES, SECTOR5_PATH, SECTOR5_TEXT, SECTOR5_VIDEOS, STUDIO_HUB, checkStudioForm } from "@/lib/studiouri";

const allText = JSON.stringify([SECTOR5_TEXT, HUB_TEXT, SECTOR5_FAQ, SECTOR5_IMAGES, SECTOR5_VIDEOS]);

describe("studiourile partenere", () => {
  it("paginile sunt publice, doar în română", () => {
    for (const path of [STUDIO_HUB, SECTOR5_PATH]) expect(PUBLIC_PAGES.find((p) => p.path === path)?.roOnly).toBe(true);
  });

  it("galeria are rânduri pline (12 poze) și videourile au aceeași mărime", () => {
    expect(SECTOR5_IMAGES).toHaveLength(12);
    expect(new Set(SECTOR5_VIDEOS.map((v) => `${v.width}x${v.height}`)).size).toBe(1);
  });

  it("pozele și videourile există; videourile sunt mici (sub 2 MB)", () => {
    for (const i of SECTOR5_IMAGES) expect(existsSync(`public${i.src}`), i.src).toBe(true);
    for (const v of SECTOR5_VIDEOS) {
      expect(existsSync(`public${v.poster}`), v.poster).toBe(true);
      expect(statSync(`public${v.src}`).size).toBeLessThan(2 * 1024 * 1024);
    }
  });

  it("mesajul: fără limbaj religios și fără prețuri scrise de mână (prețurile vin din Admin)", () => {
    expect(allText).not.toMatch(/Dumnezeu|Biblie|biblic|Biseric|credin|rugăciun/i);
    expect(allText).not.toMatch(/\d+\s*(lei|€|euro)/i);
    expect(allText).toMatch(/arbore/);
  });

  it("formularul cere tipul, numele, localitatea, emailul și acordul", () => {
    const ok = { tip: "design", nume: "Studio X", localitate: "Arad", email: "a@b.ro", consent: "on" };
    expect("ok" in checkStudioForm(ok)).toBe(true);
    expect(checkStudioForm({ ...ok, tip: "altceva" })).toHaveProperty("error");
    expect(checkStudioForm({ ...ok, localitate: "" })).toHaveProperty("error");
    expect(checkStudioForm({ ...ok, consent: undefined })).toHaveProperty("error");
  });
});

describe("QR-ul din studio", () => {
  it("are legătură fixă, ținută în afara Google", async () => {
    const { STUDIO_QR, studioQrPath } = await import("@/lib/studiouri");
    const { PRIVATE_PREFIXES } = await import("@/lib/public-pages");
    expect(studioQrPath("sector-5")).toBe("/studio/sector-5");
    expect(STUDIO_QR["sector-5"].page).toBe(SECTOR5_PATH);
    expect(PRIVATE_PREFIXES).toContain("/studio/");
    expect(existsSync("src/app/studio/[slug]/route.ts")).toBe(true);
  });
});

describe("paginile SEO ale studiourilor", async () => {
  const { STUDIO_ARTICLES, studioSitemapMedia } = await import("@/lib/studiouri-articole");
  const { urlsetXml } = await import("@/lib/continut/sitemap");
  it("sunt publice, doar în română, fără limbaj religios sau prețuri, și deosebesc Sector 5 de București", () => {
    for (const a of STUDIO_ARTICLES) {
      expect(PUBLIC_PAGES.find((p) => p.path === a.path)?.roOnly).toBe(true);
      const text = JSON.stringify(a);
      expect(text).not.toMatch(/Dumnezeu|Biblie|biblic|Biseric|credin|rugăciun/i);
      expect(text).not.toMatch(/\d+\s*(lei|€|euro)/i);
      expect(text).toMatch(/Sânnicolau Mare/);
    }
    expect(JSON.stringify(STUDIO_ARTICLES[0])).toMatch(/București/);
    expect(SECTOR5_TEXT.intro.join(" ")).toMatch(/Sectorul 5 al Bucureștiului/);
  });
  it("sitemap-ul are pozele și videourile paginii Sector 5", () => {
    const m = studioSitemapMedia(SECTOR5_PATH);
    expect(m.images).toHaveLength(12);
    const xml = urlsetXml([{ path: SECTOR5_PATH, lastModified: new Date("2026-12-02"), ...m }]);
    expect(xml).toContain("xmlns:video=");
    expect(xml.match(/<video:video>/g)).toHaveLength(3);
    expect(xml).toContain("<video:duration>11</video:duration>");
  });
});

describe("primii parteneri pentru Sector 5 (emailuri în Aprobări)", () => {
  const fs = require("node:fs") as typeof import("node:fs");
  const csv = ["src/data/crm-studiouri-tm-ar.csv", "src/data/crm-gradinite-tm-ar.csv"].flatMap((f) => fs.readFileSync(f, "utf8").trim().split("\n").slice(1));
  const msgs = JSON.parse(fs.readFileSync("src/data/crm-studiouri-mesaje.json", "utf8")) as Record<string, { subiect: string; text: string }>;
  it("fiecare adresă din listă are un email și invers, cu sursa publică", () => {
    const emails = csv.map((l) => l.split(",")[1]);
    expect(new Set(emails).size).toBe(emails.length);
    expect(Object.keys(msgs).sort()).toEqual([...emails].sort());
    for (const l of csv) expect(l.split(",").at(-1)).toMatch(/^https?:\/\//);
  });
  it("emailurile duc spre Sector 5, nu au prețuri sau cuvinte religioase și se pot refuza", () => {
    for (const m of Object.values(msgs)) {
      expect(m.text).toContain("https://carteaneamului.ro/studiouri-partenere/sector-5-sannicolau-mare");
      expect(m.text).toMatch(/nu vă mai scriu/);
      expect(m.text).not.toMatch(/\blei\b|€|\bBiblie|\bDumnez|\bbiseric/i);
      expect(m.subiect.length).toBeLessThan(90);
    }
  });
});

describe("designul Sector 5 e al Irene's World", () => {
  it("nicio pagină sau ciornă nu spune că l-a făcut echipa Cartea Neamului", async () => {
    const fs = await import("node:fs");
    const all = ["src/lib/studiouri.ts", "src/lib/studiouri-articole.ts", "src/data/crm-studiouri-mesaje.json"].map((f) => fs.readFileSync(f, "utf8")).join("\n");
    expect(all).not.toMatch(/gândit de echipa Cartea Neamului|am gândit designul/);
    expect(all).toMatch(/gândit de Irene's World Interior Design Studio/);
  });
});

describe("articolul despre colaborarea cu Sector 5", () => {
  it("e public, în română, cu titlu și descriere bune și legat de celelalte pagini", async () => {
    const { STORY_ARTICLE, ZONE_ARTICLE } = await import("@/lib/studiouri-articole");
    expect(PUBLIC_PAGES.find((p) => p.path === STORY_ARTICLE.path)?.roOnly).toBe(true);
    expect(STORY_ARTICLE.metaTitle.length).toBeLessThanOrEqual(60);
    expect(STORY_ARTICLE.metaDescription.length).toBeGreaterThanOrEqual(120);
    expect(STORY_ARTICLE.metaDescription.length).toBeLessThanOrEqual(155);
    const text = JSON.stringify(STORY_ARTICLE);
    expect(text).toContain("Irene's World Interior Design Studio");
    expect(text).toMatch(/Nu e vorba de Sectorul 5 din București|Nu are legătură cu Sectorul 5/);
    expect(text).not.toMatch(/\blei\b|€|\bBiblie|\bDumnez|\bbiseric/i);
    for (const p of [SECTOR5_PATH, STUDIO_HUB]) expect(text).toContain(p);
    expect(JSON.stringify(ZONE_ARTICLE)).toContain(STORY_ARTICLE.path);
  });
});

describe("parteneri pe 4 categorii, căile A și B", () => {
  it("formularul ia categoria (implicit studio) și acordul separat pentru Irene's World", async () => {
    const { checkStudioForm: check } = await import("@/lib/studiouri");
    const base = { tip: "retea", nume: "Pensiunea X", localitate: "Arieșeni", email: "a@b.ro", consent: "on" };
    const a = check({ ...base, categorie: "pensiune" });
    expect("ok" in a && a.ok.categorie).toBe("pensiune");
    expect("ok" in a && a.ok.acordDesign).toBe(false);
    const b = check({ ...base, categorie: "altceva", acordDesign: "on" });
    expect("ok" in b && b.ok.categorie).toBe("studio");
    expect("ok" in b && b.ok.acordDesign).toBe(true);
  });
  it("paginile pe nișe sunt publice, în română, cu titluri bune, fără prețuri sau cuvinte religioase", async () => {
    const { PENSIUNI_ARTICLE, SALI_ARTICLE, FOTOGRAFI_ARTICLE } = await import("@/lib/studiouri-articole");
    for (const a of [PENSIUNI_ARTICLE, SALI_ARTICLE, FOTOGRAFI_ARTICLE]) {
      expect(PUBLIC_PAGES.find((p) => p.path === a.path)?.roOnly).toBe(true);
      expect(a.metaTitle.length).toBeLessThanOrEqual(60);
      expect(a.metaDescription.length).toBeGreaterThanOrEqual(120);
      expect(a.metaDescription.length).toBeLessThanOrEqual(155);
      const t = JSON.stringify(a);
      expect(t).not.toMatch(/\blei\b|€|\bBiblie|\bDumnez|\bbiseric/i);
      expect(t).toContain("Irene's World Interior Design Studio");
    }
    expect(JSON.stringify(HUB_TEXT)).toMatch(/A\. Design tematic 3D/);
  });
  it("ciornele B2B: fiecare adresă din liste are un email, cu sursă publică și refuz", () => {
    const fs = require("node:fs") as typeof import("node:fs");
    const rows = ["pensiuni", "sali", "fotografi"].flatMap((k) => fs.readFileSync(`src/data/crm-${k}-2026-12.csv`, "utf8").trim().split("\n").slice(1));
    const msgs = JSON.parse(fs.readFileSync("src/data/crm-parteneri-2026-12-mesaje.json", "utf8")) as Record<string, { text: string }>;
    expect(Object.keys(msgs).sort()).toEqual(rows.map((l) => l.split(",")[1]).sort());
    for (const l of rows) expect(l.split(",").at(-1)).toMatch(/^https?:\/\//);
    for (const m of Object.values(msgs)) { expect(m.text).toMatch(/nu vă mai scriu/); expect(m.text).not.toMatch(/\blei\b|€/); }
  });
});

describe("reducerea pentru familii nu are suma pe site (Daniel, 02.12.2026)", () => {
  it("paginile studiourilor nu scriu procentul codului", async () => {
    const m = await import("@/lib/studiouri");
    const a = await import("@/lib/studiouri-articole");
    const t = JSON.stringify([m.SECTOR5_TEXT, m.SECTOR5_FAQ, m.HUB_TEXT, m.PARTNER_CATEGORIES, a.STUDIO_ARTICLES]);
    expect(t).not.toMatch(/\d+\s*%/);
  });
});
