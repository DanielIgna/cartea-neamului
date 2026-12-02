import { describe, expect, it } from "vitest";
import { createDb } from "@/db";
import { runMigrations } from "@/db/migrate";
import { accountPlan, appSetting, automationMark, consent, conversionOffer, person, tree, treeMember, user } from "@/db/schema";
import {
  DEFAULT_SETTINGS, MEMENTO_DAYS, SEASONS, activeSeasons, checkOffersUnsub, mementoMail, offersUnsubToken, orthodoxEaster, pickMemento, planCampaigns,
  runCampaigns, saveCampaignSettings, seasonMail, seasonWindow, upcomingSeasons,
} from "@/lib/campanii-email";
import { eq } from "drizzle-orm";

const DAY = 86_400_000;
const iso = (d: Date) => d.toISOString().slice(0, 10);

describe("calendarul (pur)", () => {
  it("Paștele ortodox", () => {
    expect(iso(orthodoxEaster(2026))).toBe("2026-04-12");
    expect(iso(orthodoxEaster(2027))).toBe("2027-05-02");
    expect(iso(orthodoxEaster(2025))).toBe("2025-04-20");
  });
  it("ferestrele: Crăciunul în decembrie, Anul Nou peste an, Boboteaza în ianuarie", () => {
    expect(iso(seasonWindow("craciun", 2026).start)).toBe("2026-12-01");
    expect(iso(seasonWindow("anul-nou", 2026).end)).toBe("2027-01-03");
    expect(activeSeasons(new Date("2026-12-02T10:00:00Z")).map((x) => x.season)).toEqual(["craciun"]);
    expect(activeSeasons(new Date("2027-01-02T10:00:00Z")).map((x) => `${x.season}-${x.year}`)).toEqual(["anul-nou-2026"]);
    expect(activeSeasons(new Date("2027-01-07T20:00:00Z")).map((x) => x.season)).toEqual(["boboteaza"]);
    expect(activeSeasons(new Date("2027-01-08T10:00:00Z"))).toEqual([]);
    const cal = upcomingSeasons(new Date("2026-12-02T10:00:00Z"));
    expect(new Set(cal.map((c) => c.season))).toEqual(new Set(SEASONS));
  });
  it("mementoul: doar cel mai târziu ajuns, o singură dată", () => {
    const on = [...MEMENTO_DAYS];
    expect(pickMemento(10, on, new Set())).toBeNull();
    expect(pickMemento(31, on, new Set())).toBe(30);
    expect(pickMemento(200, on, new Set())).toBe(120);
    expect(pickMemento(200, on, new Set([120]))).toBeNull();
    expect(pickMemento(200, [30, 60], new Set())).toBeNull();
  });
  it("textele: română și engleză, prețul dat, fără limbaj religios", () => {
    const code = { code: "CNAB", percent: 20, until: new Date("2026-12-21T00:00:00Z"), before: "69 lei", after: "55,20 lei" };
    for (const l of ["ro", "de"]) {
      for (const d of MEMENTO_DAYS) {
        const m = mementoMail(d, l, "Maria Pop", { persons: 12, treeId: "t1" }, l === "ro" ? "69 lei" : "€14", null);
        expect(m.subject.length).toBeGreaterThan(5);
        expect(m.paragraphs.join(" ")).not.toMatch(/biseric|Dumnez|Hristos|Isus|Biblia|God|church/i);
      }
      for (const s of SEASONS) {
        const m = seasonMail(s, l, "Maria Pop", { persons: 12, treeId: "t1", ions: 2 }, l === "ro" ? "69 lei" : "€14", null);
        expect(m.paragraphs.join(" ")).not.toMatch(/biseric|Dumnez|Hristos|Isus|Biblia|God|church|Botez|Nașter/i);
      }
    }
    expect(mementoMail(60, "ro", "Maria", { persons: 3, treeId: null }, "69 lei", code).paragraphs.join(" ")).toContain("CNAB, −20% la Basic, primul an: 69 lei → 55,20 lei");
    expect(mementoMail(30, "ro", "Maria", { persons: 3, treeId: null }, "69 lei", null).paragraphs.join(" ")).toContain("Basic costă 69 lei pe an");
    expect(seasonMail("boboteaza", "ro", "Maria", { persons: 3, treeId: "t", ions: 2 }, "69 lei", null).subject).toBe("2 de Ioni și Ioane în arborele tău");
  });
  it("dezabonarea de la oferte: semnată", () => {
    expect(checkOffersUnsub("u1", offersUnsubToken("u1"))).toBe(true);
    expect(checkOffersUnsub("u2", offersUnsubToken("u1"))).toBe(false);
  });
});

const now = new Date("2026-12-02T10:00:00Z");

async function setup() {
  const db = createDb();
  await runMigrations(db);
  const planuri = { on: true, startedAt: new Date(now.getTime() - 400 * DAY).toISOString(), trialDays: 7, betaDays: 0 };
  await db.insert(appSetting).values({ key: "planuri", value: planuri }).onConflictDoUpdate({ target: appSetting.key, set: { value: planuri } });
  const mk = async (id: string, daysAgo: number, o: { paidUntil?: Date; conv?: boolean; offers?: boolean; locale?: string; ions?: number } = {}) => {
    await db.insert(user).values({ id, name: `Ana ${id}`, email: `${id}@exemplu.ro`, locale: o.locale ?? "ro", createdAt: new Date(now.getTime() - daysAgo * DAY) });
    if (o.paidUntil) await db.insert(accountPlan).values({ userId: id, plan: "familie", tier: "basic", paidUntil: o.paidUntil });
    if (o.conv === false) await db.insert(consent).values({ userId: id, purpose: "conversie", textVersion: "1", granted: false });
    if (o.offers) await db.insert(consent).values({ userId: id, purpose: "oferte", textVersion: "1", granted: true });
    const [t] = await db.insert(tree).values({ name: `Arbore ${id}`, ownerId: id }).returning();
    await db.insert(treeMember).values({ treeId: t.id, userId: id, role: "owner" });
    await db.insert(person).values({ treeId: t.id, givenName: "Ion", surname: "Pop", living: false });
    return t.id;
  };
  return { db, mk };
}

describe("cine primește ce (fără email real)", () => {
  it("neplătitorii primesc sezonul cu cod; cei în probă, plătitorii și cei dezabonați nu; partenerii doar cu acord", async () => {
    const { db, mk } = await setup();
    await mk("vechi", 60);                                   // proba terminată acum 53 de zile, n-a plătit → Crăciun cu cod
    await mk("proba", 3);                                    // în zilele gratuite → nimic
    await mk("abia", 15);                                    // proba terminată acum 8 zile (încă șirul de conversie) → nimic
    await mk("platit", 90, { paidUntil: new Date(now.getTime() + 100 * DAY) });
    await mk("dezabonat", 90, { conv: false });              // dezabonat de la emailurile despre cont → nimic din 1–2
    await mk("expirat", 500, { paidUntil: new Date(now.getTime() - 30 * DAY) }); // n-a reînnoit → Crăciun fără cod
    await mk("partener", 2, { offers: true });               // în probă, dar cu acord pentru oferte
    await saveCampaignSettings(db, { ...DEFAULT_SETTINGS, offers: [{ id: "pm1", partner: "PropManage", subject: "O ofertă pentru casă", body: "Primul paragraf.\n\nAl doilea.", button: "Vezi oferta",
      url: "https://propmanage.ro/oferta", start: "2026-12-01", end: "2026-12-31", lang: "ro", on: true }] }, null);

    const plan = await planCampaigns(db, now);
    const got = Object.fromEntries(plan.planned.map((p) => [p.userId, `${p.kind}:${p.key}:${p.percent}`]));
    expect(got).toEqual({ vechi: "sezon:craciun-2026:20", expirat: "sezon:craciun-2026:0", partener: "partener:pm1:0" });

    const sent: { to: string; subject: string; text: string; tag: string; marketing?: boolean; headers?: Record<string, string> }[] = [];
    const mailer = async (m: (typeof sent)[number]) => { sent.push(m); return { ok: true }; };
    const r = await runCampaigns(db, { now, mailer, siteUrl: "https://exemplu.test", stripe: false });
    expect(r).toMatchObject({ sent: 3, failed: 0 });
    const vechi = sent.find((m) => m.to === "vechi@exemplu.ro")!;
    const [offer] = await db.select().from(conversionOffer).where(eq(conversionOffer.userId, "vechi"));
    expect(offer.percent).toBe(20);
    expect(iso(offer.expiresAt)).toBe("2026-12-21");
    expect(vechi.text).toContain(offer.code);
    expect(vechi.text).toContain("69 lei → 55,20 lei");
    expect(vechi.text).toContain("/dezabonare?l=conversie&u=vechi");
    expect(vechi.headers?.["List-Unsubscribe"]).toContain("l=conversie");
    const pm = sent.find((m) => m.to === "partener@exemplu.ro")!;
    expect(pm.text).toContain("partenerul nu primește adresa ta");
    expect(pm.text).toContain("l=oferte");
    expect(sent.find((m) => m.to === "expirat@exemplu.ro")!.text).not.toContain("−20%");
    expect(sent.every((m) => m.marketing && m.tag.startsWith("campanie-"))).toBe(true);

    // A doua rulare în aceeași zi: nimic. La Anul Nou (cu cod), după pauza de 14 zile: „vechi” primește un cod nou, cel vechi a expirat.
    expect((await runCampaigns(db, { now, mailer, stripe: false })).sent).toBe(0);
    const later = new Date("2026-12-28T10:00:00Z");
    const p2 = await planCampaigns(db, later);
    expect(p2.planned.find((p) => p.userId === "vechi")).toMatchObject({ kind: "sezon", key: "anul-nou-2026", percent: 20 });
    await runCampaigns(db, { now: later, mailer, stripe: false });
    const [offer2] = await db.select().from(conversionOffer).where(eq(conversionOffer.userId, "vechi"));
    expect(offer2.code).not.toBe(offer.code);
    expect(iso(offer2.expiresAt)).toBe("2027-01-04");
  });

  it("pauza dintre emailuri și mementoul în afara sezonului", async () => {
    const { db, mk } = await setup();
    await mk("m", 75);                                       // cont din 18.09.2026, proba terminată pe 25.09
    const feb = new Date("2027-02-10T10:00:00Z");
    // creat pe 2026-09-18 → proba până pe 2026-09-25 → pe 10 feb. sunt 138 de zile → memento 120 (fără cod)
    const p = await planCampaigns(db, feb);
    expect(p.planned.map((x) => `${x.kind}:${x.key}:${x.percent}`)).toEqual(["memento:120:0"]);
    await db.insert(automationMark).values({ automation: "campanii-email", ref: "m:sezon:boboteaza-2027", at: new Date(feb.getTime() - 5 * DAY) });
    const p2 = await planCampaigns(db, feb);
    expect(p2.planned).toEqual([]);
    expect(p2.waiting).toBe(1);
  });
});
