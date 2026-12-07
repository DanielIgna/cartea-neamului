import { describe, it, expect, beforeAll } from "vitest";
import { createDb, type Db } from "@/db";
import { runMigrations } from "@/db/migrate";
import { LOCALES } from "@/i18n/locales";
import { SHOP_CATEGORIES, isCategoryProductPath, modelText, publishProblems, shopPrice } from "@/lib/invitatii-nunta";
import { CATEGORY_TEXT, categoryText } from "@/lib/magazin-texte";
import { adminProducts, publishedModels } from "@/lib/invitatii-nunta-produse";
import { PRIVATE_PREFIXES, PUBLIC_PAGES } from "@/lib/public-pages";
import { momentsFor } from "@/lib/catalog/momente";

/**
 * Arbori printabili (/arbori-printabili) și Pentru copii (/pentru-copii), Daniel, 07.12.2026: aceleași reguli ca accesoriile și
 * jurnalele. Produsele noi (Moldova, cele patru invitații bilingve, arborii și abecedarul) intră ca ciorne din migrația 0061.
 */
const TEXT_LOCALES = LOCALES.filter((l) => l !== "en-US");
const BAD = /\b(etsy|crăciun|craciun|christmas|paște|paste|biblie|bible|rugăciune|90 ?%|adn|dna)\b/i;
const AI = /\bAI\b/;

describe("arbori printabili și pentru copii", () => {
  it("adresele, plata fără coduri, robots și sitemap", () => {
    expect(SHOP_CATEGORIES.arbori).toMatchObject({ path: "/arbori-printabili", promoCodes: false, file: "zip" });
    expect(SHOP_CATEGORIES.copii).toMatchObject({ path: "/pentru-copii", promoCodes: false, file: "zip" });
    expect(isCategoryProductPath("/arbori-printabili/pachet-arbore-genealogic")).toBe(true);
    expect(isCategoryProductPath("/pentru-copii/gata")).toBe(false);
    for (const p of ["/arbori-printabili/gata", "/pentru-copii/gata"]) expect(PRIVATE_PREFIXES).toContain(p);
    for (const p of ["/arbori-printabili", "/pentru-copii"]) expect(PUBLIC_PAGES.some((x) => x.path === p)).toBe(true);
    expect(momentsFor({ category: "arbori", moments: [] })).toContain("cartea-neamului");
    expect(momentsFor({ category: "copii", moments: [] })).toContain("copii-si-scoala");
  });

  it("textele există în toate limbile, cu nota despre limba fișierelor și fără cuvinte interzise", () => {
    for (const c of ["arbori", "copii"] as const) {
      for (const l of TEXT_LOCALES) {
        const t = CATEGORY_TEXT[c][l];
        expect(t, `${c} ${l}`).toBeDefined();
        for (const [k, v] of Object.entries(t)) if (typeof v === "string") expect(v.trim(), `${c} ${l} ${k}`).not.toBe("");
        expect(Object.keys(t.parts).sort()).toEqual(Object.keys(SHOP_CATEGORIES[c].parts).sort());
        expect(JSON.stringify(t)).not.toMatch(BAD);
        expect(JSON.stringify(t)).not.toMatch(AI);
        if (l !== "ro") expect(t.label).not.toBe(CATEGORY_TEXT[c].ro.label);
      }
      expect(categoryText(c, "en-US").fileLangNote).toBe(CATEGORY_TEXT[c]["en-GB"].fileLangNote);
    }
  });

  describe("în baza de date", () => {
    let db: Db;
    beforeAll(async () => { db = createDb(); await runMigrations(db); });

    it("produsele noi sunt ciorne, cu prețuri întregi și texte, și nu apar pe site până nu au fișier și poze", async () => {
      const inv = (await adminProducts(db)).filter((p) => ["moldova", "ro-en-maramures-trandafiri-tudor", "ro-es-oltenia-azulejo", "ro-it-muntenia-majolica", "ro-de-bucovina-albastrele"].includes(p.slug));
      const arb = await adminProducts(db, "arbori");
      const cop = await adminProducts(db, "copii");
      expect(inv).toHaveLength(5);
      expect(arb.map((p) => p.slug).sort()).toEqual(["arbori-genealogici-extinsi", "pachet-arbore-genealogic"]);
      expect(cop.map((p) => p.slug)).toEqual(["abecedar-si-familia-mea"]);
      for (const p of [...inv, ...arb, ...cop]) {
        expect(p.status).toBe("draft");
        expect(Number.isInteger(p.priceLei) && Number.isInteger(p.priceEur)).toBe(true);
        expect(shopPrice(p, "ro").label).toMatch(/^\d+ lei$/);
        expect(modelText(p, "ro")).not.toBeNull();
        expect(modelText(p, "en-GB")).not.toBeNull();
        expect(JSON.stringify(p.texts)).not.toMatch(BAD);
        expect(JSON.stringify(p.texts)).not.toMatch(AI);
        expect(publishProblems(p)).toEqual(expect.arrayContaining(["Lipsește fișierul ZIP.", "Lipsește cel puțin o poză de prezentare."]));
      }
      expect(await publishedModels(db, "arbori")).toEqual([]);
    });
  });
});
