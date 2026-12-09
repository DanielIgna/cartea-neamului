import { describe, expect, it } from "vitest";
import { checkParere, parereLink, parereMessage, parereToken, PARERE_TEXT, REASONS, isReason } from "@/lib/parere";

describe("părerea neplătitorilor", () => {
  it("legătura e semnată și nu merge pentru alt om", () => {
    const t = parereToken("u1");
    expect(checkParere("u1", t)).toBe(true);
    expect(checkParere("u2", t)).toBe(false);
    expect(checkParere("u1", "")).toBe(false);
    expect(parereLink("https://carteaneamului.ro", "u1")).toBe(`https://carteaneamului.ro/parere?u=u1&t=${t}`);
  });

  it("mesajul e o întrebare personală, fără prețuri și fără reduceri", () => {
    for (const [loc, persons] of [["ro", 0], ["ro", 12], ["en-GB", 3], ["de", 0]] as const) {
      const m = parereMessage("Ion Popescu", loc, persons, "https://x/parere?u=a&t=b");
      expect(m.body).toContain("https://x/parere?u=a&t=b");
      expect(m.body).toMatch(/Ion/);
      expect(`${m.subject} ${m.body}`).not.toMatch(/lei|€|\$|%|reducere|discount|cod/i);
    }
  });

  it("fiecare motiv are text în română și în engleză", () => {
    for (const r of REASONS) {
      expect(isReason(r)).toBe(true);
      expect(PARERE_TEXT.ro.reasons[r]).toBeTruthy();
      expect(PARERE_TEXT.en.reasons[r]).toBeTruthy();
    }
    expect(isReason("altul")).toBe(false);
  });
});

describe("lista și răspunsurile (baza de date)", () => {
  it("doar conturile reale fără plată și fără „Acces gratuit”; răspunsurile numărate pe motiv", async () => {
    const { createDb } = await import("@/db");
    const { runMigrations } = await import("@/db/migrate");
    const { accountPlan, automationMark, parere, user } = await import("@/db/schema");
    const { nonPayers, answers } = await import("@/lib/parere");
    const db = createDb();
    await runMigrations(db);
    for (const id of ["a", "b", "c"]) await db.insert(user).values({ id, name: `Ana ${id}`, email: `${id}@exemplu.ro` });
    await db.insert(accountPlan).values({ userId: "b", plan: "mereu" });
    await db.insert(accountPlan).values({ userId: "c", plan: "familie", paidUntil: new Date(Date.now() + 86_400_000), tier: "basic" });
    await db.insert(automationMark).values({ automation: "parere", ref: "a" });
    await db.insert(parere).values({ userId: "a", reason: "pret", message: "scump" });
    const list = await nonPayers(db);
    expect(list.map((p) => p.id)).toEqual(["a"]);
    expect(list[0].askedAt).toBeInstanceOf(Date);
    expect(list[0].answers).toBe(1);
    const got = await answers(db);
    expect(got.byReason.pret).toBe(1);
    expect(got.items[0].message).toBe("scump");
  });
});
