import { describe, it, expect, beforeAll } from "vitest";
import { eq } from "drizzle-orm";
import { createDb, type Db } from "@/db";
import { runMigrations } from "@/db/migrate";
import { accountPlan, activationCode, partners, user, weddingBundle } from "@/db/schema";
import { activateCode, checkActivationCode } from "@/lib/coduri-activare";
import {
  DEFAULT_PRICES, bundlePrice, codesExpireAt, isEventDate, parseSettings, whatsappText, whatsappUrl, cardLangs,
} from "@/lib/pachet-nunta";
import { bundleText } from "@/lib/pachet-nunta-texte";
import {
  bundleByToken, bundleCodes, bundleEvent, bundlePaidFromSession, fulfilBundle, manageToken, parseBundleForm, partnerBundles, recentBundles, updateBundle,
  type BundlePaid,
} from "@/lib/pachet-nunta-server";

process.env.SHOP_TOKEN_SECRET ||= "test-secret-pachet-nunta";
const NOW = new Date("2026-12-02T12:00:00Z");

describe("pachetul de nuntă: reguli", () => {
  it("prețurile implicite sunt cele alese de Daniel (449 / 749 / 1.089 lei, sume rotunde), cu prețul pe cod", () => {
    expect(DEFAULT_PRICES).toEqual({ 25: { lei: 449, eur: 90 }, 50: { lei: 749, eur: 150 }, 100: { lei: 1089, eur: 220 } });
    const s = parseSettings(null);
    expect(s.on).toBe(true);
    expect(bundlePrice(s, 25, "ro")).toMatchObject({ amount: 44900, currency: "ron", label: "449 lei", perCode: "18 lei" });
    expect(bundlePrice(s, 50, "ro").perCode).toBe("15 lei");
    expect(bundlePrice(s, 100, "ro")).toMatchObject({ amount: 108900, label: "1.089 lei", perCode: "11 lei" });
    expect(bundlePrice(s, 100, "en-GB")).toMatchObject({ amount: 22000, currency: "eur", label: "220 €", perCode: "2 €" });
  });
  it("setările greșite din Admin nu strică prețurile", () => {
    const s = parseSettings({ on: false, prices: { 25: { lei: -1, eur: 5 }, 50: { lei: "299", eur: "59" } } });
    expect(s.on).toBe(false);
    expect(s.prices["25"]).toEqual(DEFAULT_PRICES[25]);
    expect(s.prices["50"]).toEqual({ lei: 299, eur: 59 });
  });
  it("data nunții și termenul codurilor (90 de zile după nuntă)", () => {
    expect(isEventDate("2027-06-12", NOW)).toBe(true);
    expect(isEventDate("2026-10-10", NOW)).toBe(true); // nuntă de acum 53 de zile
    expect(isEventDate("2026-09-01", NOW)).toBe(false);
    expect(isEventDate("2029-06-12", NOW)).toBe(false);
    expect(isEventDate("2027-02-30", NOW)).toBe(false);
    expect(isEventDate("12.06.2027", NOW)).toBe(false);
    expect(codesExpireAt("2027-06-12").toISOString()).toBe("2027-09-10T20:59:00.000Z");
  });
  it("mesajul WhatsApp e în limba cartonașelor, cu codul și linkul", () => {
    const until = new Date("2027-09-10T20:59:00Z");
    const ro = whatsappText({ couple: "Ana și Mihai", cod: "CN-BAS-AAAA-BBBB", link: "https://carteaneamului.ro/activare?cod=CN-BAS-AAAA-BBBB", until, cardLang: "ro" });
    expect(ro).toContain("Ana și Mihai vă mulțumesc");
    expect(ro).toContain("CN-BAS-AAAA-BBBB");
    expect(ro).toContain("10 septembrie 2027");
    const two = whatsappText({ couple: "", cod: "X", link: "L", until, cardLang: "ro-it" });
    expect(two.split("\n\n")).toHaveLength(2);
    expect(two).toContain("Gli sposi");
    expect(whatsappUrl("a b")).toBe("https://wa.me/?text=a%20b");
    expect(cardLangs("xx")).toEqual(["ro"]);
  });
  it("textele nu au limbaj religios și nu scriu prețuri de mână", () => {
    for (const l of ["ro", "en-GB"] as const) {
      const all = JSON.stringify(bundleText(l));
      expect(all).not.toMatch(/binecuv|biseric|dumnez|\bgod\b|bless|church|biblie|bible/i);
      expect(all).not.toMatch(/\d+\s?(lei|€)/);
    }
  });
  it("formularul de cumpărare", () => {
    const f = (o: Record<string, string>) => { const d = new FormData(); for (const [k, v] of Object.entries(o)) d.set(k, v); return d; };
    const ok = { marime: "50", email: "Ana@Test.ro", data: "2027-06-12", acord: "on", miri: "  Ana   și Mihai ", limba: "ro-it", mesaj: "Mulțumim!" };
    expect(parseBundleForm(f(ok), NOW)).toEqual({ ok: { size: 50, email: "ana@test.ro", eventDate: "2027-06-12", couple: "Ana și Mihai", cardLang: "ro-it", message: "Mulțumim!" } });
    expect(parseBundleForm(f({ ...ok, marime: "30" }), NOW)).toEqual({ error: "marime" });
    expect(parseBundleForm(f({ ...ok, email: "x" }), NOW)).toEqual({ error: "email" });
    expect(parseBundleForm(f({ ...ok, data: "" }), NOW)).toEqual({ error: "data" });
    expect(parseBundleForm(f({ ...ok, acord: "" }), NOW)).toEqual({ error: "acord" });
    expect(parseBundleForm(f({ ...ok, limba: "zz" }), NOW)).toMatchObject({ ok: { cardLang: "ro" } });
  });
  it("sesiunea Stripe: doar pachetele plătite, cu metadata bună", () => {
    const s = { id: "cs_test_abcdefghij123", payment_status: "paid", amount_total: 32900, currency: "ron", customer_details: { email: "x@y.ro" },
      metadata: { kind: "pachet-nunta", size: "50", date: "2027-06-12", couple: "Ana și Mihai", card_lang: "ro", locale: "ro", email: "ana@test.ro" } };
    expect(bundlePaidFromSession(s)).toMatchObject({ id: s.id, size: 50, email: "ana@test.ro", amount: 32900, partnerId: null });
    expect(bundlePaidFromSession({ ...s, payment_status: "unpaid" })).toBeNull();
    expect(bundlePaidFromSession({ ...s, metadata: { ...s.metadata, size: "1000" } })).toBeNull();
    expect(bundlePaidFromSession({ ...s, metadata: { ...s.metadata, kind: "invitatie-nunta" } })).toBeNull();
    expect(bundleEvent({ type: "checkout.session.completed", data: { object: s } })?.paid?.size).toBe(50);
    expect(bundleEvent({ type: "checkout.session.expired", data: { object: s } })).toEqual({ paid: null });
    expect(bundleEvent({ type: "checkout.session.completed", data: { object: { ...s, metadata: { kind: "an" } } } })).toBeNull();
  });
});

describe("pachetul de nuntă: în baza de date", () => {
  let db: Db;
  let partnerId: string;
  const paid = (o: Partial<BundlePaid> = {}): BundlePaid => ({
    id: "cs_test_pachet_0001", email: "ana@test.ro", size: 25, eventDate: "2027-06-12", couple: "Ana și Mihai", cardLang: "ro", message: "",
    locale: "ro", amount: 16900, currency: "ron", partnerId: null, ...o,
  });
  const noMail = async () => ({ ok: true }) as never;
  beforeAll(async () => {
    db = createDb();
    await runMigrations(db);
    await db.insert(user).values([{ id: "g1", name: "Ion", email: "ion@test.ro" }, { id: "g2", name: "Maria", email: "maria@test.ro" }]);
    const [p] = await db.insert(partners).values({ numeMagazin: "Sala Test", comisionProcent: 20, refCode: "SALA22" }).returning();
    partnerId = p.id;
  });

  it("plata generează pachetul și codurile o singură dată (webhook + pagina de după plată)", async () => {
    const a = await fulfilBundle(db, paid({ partnerId }), "https://carteaneamului.ro", NOW, noMail);
    const b = await fulfilBundle(db, paid({ partnerId }), "https://carteaneamului.ro", NOW, noMail);
    expect(a.created).toBe(true);
    expect(b.created).toBe(false);
    const codes = await bundleCodes(db, "cs_test_pachet_0001");
    expect(codes).toHaveLength(25);
    expect(codes.every((c) => /^CN-BAS-/.test(c.cod) && c.expiresAt?.toISOString() === "2027-09-10T20:59:00.000Z")).toBe(true);
    const [row] = await db.select().from(activationCode).where(eq(activationCode.cod, codes[0].cod));
    expect(row).toMatchObject({ sursa: "nunta", plan: "basic", durataLuni: 12, bundleId: "cs_test_pachet_0001" });
    expect(await bundleByToken(db, manageToken("cs_test_pachet_0001"))).toMatchObject({ size: 25, couple: "Ana și Mihai", commissionPct: 20 });
    expect(await bundleByToken(db, "x".repeat(43))).toBeNull();
    const [r] = await recentBundles(db);
    expect(r).toMatchObject({ partner: "Sala Test", used: 0, commission: 33.8 });
  });

  it("invitatul activează codul: Basic pe 12 luni; după termen codul nu mai merge", async () => {
    const codes = await bundleCodes(db, "cs_test_pachet_0001");
    const r = await activateCode(db, codes[0].cod, "g1", NOW);
    expect(r.result).toBe("ok");
    const [p] = await db.select().from(accountPlan).where(eq(accountPlan.userId, "g1"));
    expect(p.tier).toBe("basic");
    const late = new Date("2027-09-11T00:00:00Z");
    expect(await checkActivationCode(db, codes[1].cod, late)).toBe("expired");
    expect((await activateCode(db, codes[1].cod, "g2", late)).result).toBe("expired");
    expect((await recentBundles(db))[0].used).toBe(1);
  });

  it("mirii schimbă data: termenul codurilor nefolosite se mută", async () => {
    const b = (await bundleByToken(db, manageToken("cs_test_pachet_0001")))!;
    const f = new FormData();
    f.set("data", "2027-07-01"); f.set("miri", "Ana & Mihai"); f.set("limba", "ro-en"); f.set("mesaj", "Vă mulțumim!");
    expect(await updateBundle(db, b, f, NOW)).toBe("ok");
    const after = (await bundleByToken(db, manageToken("cs_test_pachet_0001")))!;
    expect(after).toMatchObject({ couple: "Ana & Mihai", cardLang: "ro-en", eventDate: "2027-07-01" });
    const codes = await bundleCodes(db, b.id);
    const unused = codes.filter((c) => c.status === "nefolosit");
    expect(unused.every((c) => c.expiresAt?.toISOString() === "2027-09-29T20:59:00.000Z")).toBe(true);
    f.set("data", "2030-01-01");
    expect(await updateBundle(db, after, f, NOW)).toBe("data");
    const [count] = await db.select().from(weddingBundle);
    expect(count.eventDate).toBe("2027-07-01");
  });

  it("portalul partenerului: doar pachetele lui, cu activări și comision, fără emailul sau numele mirilor", async () => {
    const w = await partnerBundles(db, partnerId, NOW);
    expect(w.list).toHaveLength(1);
    expect(w.list[0]).toMatchObject({ size: 25, used: 1, commission: 33.8, currency: "ron" });
    expect(w.list[0]).not.toHaveProperty("email");
    expect(w.list[0]).not.toHaveProperty("couple");
    expect(w.month).toEqual({ count: 1, commission: { ron: 33.8 } });
    expect(w.total).toEqual({ count: 1, families: 1, commission: { ron: 33.8 } });
    expect((await partnerBundles(db, "00000000-0000-0000-0000-000000000000", NOW)).list).toEqual([]);
  });
});

describe("cererea de ofertă personalizată", () => {
  it("cere cine, nume, email valid și acordul; restul e opțional", async () => {
    const { checkOfferForm } = await import("@/lib/pachet-nunta");
    expect(checkOfferForm({ cine: "sala", nume: "Sala Mare", email: "a@b.ro", acord: "on" })).toEqual({ ok: { cine: "sala", nume: "Sala Mare", localitate: null, email: "a@b.ro", telefon: null, familii: null, data: null, mesaj: null } });
    expect(checkOfferForm({ cine: "x", nume: "A B", email: "a@b.ro", acord: "on" })).toEqual({ error: "cine" });
    expect(checkOfferForm({ cine: "miri", nume: "Ana", email: "nu", acord: "on" })).toEqual({ error: "email" });
    expect(checkOfferForm({ cine: "miri", nume: "Ana", email: "a@b.ro", familii: "-3", acord: "on" })).toEqual({ error: "familii" });
    expect(checkOfferForm({ cine: "miri", nume: "Ana", email: "a@b.ro" })).toEqual({ error: "acord" });
  });
});
