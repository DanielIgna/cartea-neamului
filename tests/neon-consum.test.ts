import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { execSync } from "node:child_process";
import { GET as ping } from "@/app/api/ping/route";
import { backoffMs } from "@/lib/backoff";
import { REVENIM, revenimFor } from "@/lib/revenim";
import { LOCALES } from "@/i18n/locales";
import { PLAN_CACHE_SECONDS } from "@/lib/plan-cache";

/** Daniel, 16.12.2026: baza Neon (free, 100 CU-h) să doarmă cât mai mult, iar site-ul să nu cadă dacă ea nu răspunde. */
describe("consumul Neon", () => {
  it("/api/ping răspunde 200 și se ține 12 ore în CDN", async () => {
    const r = await ping();
    expect(r.status).toBe(200);
    expect((await r.json()).ok).toBe(true);
    expect(r.headers.get("cache-control")).toBe("public, s-maxage=43200");
  });

  it("paginile publice se refac o dată pe zi, nu la 10 minute", () => {
    const left = execSync(`grep -rl "revalidate = 600" src || true`).toString().trim();
    expect(left).toBe("");
    for (const f of ["src/app/(public)/pub/[v]/layout.tsx", "src/app/llms.txt/route.ts", "src/app/llms-full.txt/route.ts"])
      expect(readFileSync(f, "utf8")).toContain("export const revalidate = 86400;");
    expect(PLAN_CACHE_SECONDS).toBe(21_600);
  });

  it("reîncercarea abonamentului live așteaptă tot mai mult: 1, 2, 4 … 60 s", () => {
    expect([1, 2, 3, 4, 7, 8, 20].map(backoffMs)).toEqual([1000, 2000, 4000, 8000, 60_000, 60_000, 60_000]);
  });

  it("„Revenim în curând” are text în toate limbile site-ului", () => {
    for (const l of LOCALES) expect(revenimFor(l).title.length).toBeGreaterThan(5);
    expect(revenimFor("en-US")).toBe(REVENIM.en);
    expect(revenimFor("xx")).toBe(REVENIM.ro);
  });
});
