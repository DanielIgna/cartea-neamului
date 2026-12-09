import { describe, expect, it } from "vitest";
import { GET } from "@/app/llms.txt/route";

describe("/llms.txt", () => {
  it("are titlul, rezumatul și ghidurile publice, cu adrese întregi", async () => {
    const res = await GET();
    expect(res.headers.get("content-type")).toContain("text/plain");
    const txt = await res.text();
    expect(txt.startsWith("# Cartea Neamului\n")).toBe(true);
    expect(txt).toContain("\n> ");
    expect(txt).toMatch(/\[Moștenirea casei bunicilor[^\]]*\]\(https?:\/\/[^)]+\/ghid\/mostenirea-casei-bunicilor\)/);
    expect(txt).not.toMatch(/\/admin|\/arbore\//);
  });
});
