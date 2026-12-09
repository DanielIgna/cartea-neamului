import { describe, expect, it } from "vitest";
import { sitemapGroups } from "@/lib/continut/sitemap";
import { clusterLinks, type ClusterKind } from "@/components/continut/LegaturiCluster";

/** Legăturile dintre clustere (09.12.2026): fiecare duce la o pagină din sitemap și fiecare tip leagă comparația cu prețurile. */
describe("legăturile dintre clustere", () => {
  it("toate duc la pagini din sitemap, cel mult 5 pe pagină, cu comparația „online vs. de mână”", () => {
    const urls = new Set(sitemapGroups().flatMap((g) => g.urls.map((u) => u.path)));
    for (const k of ["nume", "localitate", "unealta", "glosar"] as ClusterKind[]) {
      const l = clusterLinks(k);
      expect(l.length).toBeLessThanOrEqual(5);
      expect(l.some((x) => x.href === "/arbore-genealogic-online"), k).toBe(true);
      for (const x of l) expect(urls.has(x.href), `${k}: ${x.href}`).toBe(true);
    }
    expect(clusterLinks("glosar", "/glosar/spita-neamului").some((x) => x.href === "/glosar/spita-neamului")).toBe(false);
  });
});
