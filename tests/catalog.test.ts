import { describe, expect, it } from "vitest";
import { existsSync, readFileSync } from "node:fs";
import { MOMENTS, momentsFor, parseBilingual, parseTags, plainText } from "@/lib/catalog/momente";
import { searchSite } from "@/lib/continut/cautare";

describe("catalogul unic", () => {
  it("momentele au sluguri unice și ghidurile lor există", () => {
    expect(new Set(MOMENTS.map((m) => m.slug)).size).toBe(MOMENTS.length);
    for (const m of MOMENTS) {
      expect(m.slug).toMatch(/^[a-z0-9-]+$/);
      for (const g of m.guides) expect(existsSync(`content${g}.md`), g).toBe(true);
    }
  });

  it("texte fără limbaj religios și fără prețuri scrise de mână", () => {
    const all = JSON.stringify(MOMENTS);
    expect(all).not.toMatch(/Dumnezeu|Biblie|biblic|Biseric|credin|rugăciun/i);
    expect(all).not.toMatch(/\d+\s*(lei|€|euro)/i);
  });

  it("titlurile pentru Google au măsura potrivită", () => {
    for (const m of MOMENTS) {
      expect(m.metaTitle.length, m.slug).toBeLessThanOrEqual(65);
      expect(m.metaDescription.length, m.slug).toBeLessThanOrEqual(170);
    }
  });

  it("momentele implicite vin din categorie; bilingv → și diaspora", () => {
    expect(momentsFor({ category: "invitatie", moments: [] })).toEqual(["nunta-in-familie"]);
    expect(momentsFor({ category: "jurnal", moments: [] })).toContain("amintirile-bunicilor");
    expect(momentsFor({ category: "jurnal", moments: ["cadouri-de-familie", "inexistent"] })).toEqual(["cadouri-de-familie"]);
    expect(momentsFor({ category: "jurnal", moments: ["cadouri-de-familie"], bilingual: "ro+en" })).toEqual(["cadouri-de-familie", "familia-din-diaspora"]);
  });

  it("etichetele și perechea de limbi", () => {
    expect(parseTags("Bunici, Maramureș; bunici\nșcoală")).toEqual(["bunici", "maramureș", "școală"]);
    expect(parseBilingual("RO + EN")).toBe("ro+en");
    expect(parseBilingual("ro")).toBeNull();
    expect(parseBilingual("ro+ro")).toBeNull();
    expect(plainText("Țara Hațegului")).toBe("tara hategului");
  });

  it("momentele apar în căutarea din site", () => {
    expect(searchSite("jurnal").some((h) => h.href === "/produse/amintirile-bunicilor")).toBe(true);
    expect(searchSite("studio foto").some((h) => h.href === "/produse/locuri-pentru-amintiri")).toBe(true);
  });

  it("migrația 0054 e în jurnalul drizzle și doar adaugă", () => {
    const sql = readFileSync("drizzle/0054_catalog.sql", "utf8");
    expect(sql).not.toMatch(/DROP|DELETE|UPDATE/i);
    expect(readFileSync("drizzle/meta/_journal.json", "utf8")).toContain("0054_catalog");
  });
});
