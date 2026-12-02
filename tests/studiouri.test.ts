import { describe, expect, it } from "vitest";
import { existsSync, statSync } from "node:fs";
import { PUBLIC_PAGES } from "@/lib/public-pages";
import { HUB_TEXT, SECTOR5_FAQ, SECTOR5_IMAGES, SECTOR5_PATH, SECTOR5_TEXT, SECTOR5_VIDEOS, STUDIO_HUB, checkStudioForm } from "@/lib/studiouri";

const allText = JSON.stringify([SECTOR5_TEXT, HUB_TEXT, SECTOR5_FAQ, SECTOR5_IMAGES, SECTOR5_VIDEOS]);

describe("studiourile partenere", () => {
  it("paginile sunt publice, doar în română", () => {
    for (const path of [STUDIO_HUB, SECTOR5_PATH]) expect(PUBLIC_PAGES.find((p) => p.path === path)?.roOnly).toBe(true);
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
