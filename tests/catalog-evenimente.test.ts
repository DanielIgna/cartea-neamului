import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { cleanPlacement, isClientEvent, isItemRef, safeQuery } from "@/lib/catalog/evenimente";

describe("interesul pentru catalog", () => {
  it("cheile ofertelor și locurile", () => {
    expect(isItemRef("jurnal:bunica-povesteste")).toBe(true);
    expect(isItemRef("plan:carte")).toBe(true);
    expect(isItemRef("Jurnal:x")).toBe(false);
    expect(isItemRef("jurnal:<script>")).toBe(false);
    expect(cleanPlacement("moment:nunta-in-familie")).toBe("moment:nunta-in-familie");
    expect(cleanPlacement("x y")).toBeNull();
  });

  it("din browser vin doar evenimentele permise (cumpărarea și căutarea nu)", () => {
    expect(isClientEvent("view")).toBe(true);
    expect(isClientEvent("purchase")).toBe(false);
    expect(isClientEvent("search")).toBe(false);
  });

  it("textul căutat nu păstrează date personale", () => {
    expect(safeQuery("Jurnal Bunica")).toBe("jurnal bunica");
    expect(safeQuery("ion.pop@gmail.com")).toBeNull();
    expect(safeQuery("0773 537 502")).toBeNull();
    expect(safeQuery("www.site.ro")).toBeNull();
    expect(safeQuery("a")).toBeNull();
    expect(safeQuery("invitatie 2027")).toBe("invitatie 2027".replace(/\d{4,}/, "").trim());
  });

  it("migrația 0055 doar adaugă, iar cronul de noapte e în vercel.json", () => {
    const sql = readFileSync("drizzle/0055_catalog_evenimente.sql", "utf8");
    expect(sql).not.toMatch(/DROP|DELETE|UPDATE/i);
    expect(readFileSync("drizzle/meta/_journal.json", "utf8")).toContain("0055_catalog_evenimente");
    expect(readFileSync("vercel.json", "utf8")).toContain("/api/cron/catalog");
  });
});
