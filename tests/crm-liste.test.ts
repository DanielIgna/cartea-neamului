import { describe, expect, it } from "vitest";
import { createDb } from "@/db";
import { runMigrations } from "@/db/migrate";
import { crmActivities, crmSends } from "@/db/schema";
import { upsertOrg } from "@/lib/crm";
import { crmCounts, orgList } from "@/lib/crm-admin";
import { CampaignInput, createCampaign, saveTemplate } from "@/lib/crm-campanii";
import { crmAudit } from "@/lib/crm-curatenie";
import { CRM_LISTS, crmList, type CrmListKind } from "@/lib/crm-liste";
import { crmHealth } from "@/lib/crm-sanatate";

const now = new Date("2026-12-03T14:00:00Z");
const ago = (h: number) => new Date(now.getTime() - h * 3600_000);

describe("listele din spatele cifrelor din CRM", () => {
  it("fiecare listă are atâtea rânduri câte arată cartonașul", async () => {
    const db = createDb();
    await runMigrations(db);
    const a = await upsertOrg(db, { tip: "scoala", nume: "Școala A", emailOficial: "a@a.ro" });
    const b = await upsertOrg(db, { tip: "firma", nume: "Firma B", emailOficial: "b@b.ro" });
    const c = await upsertOrg(db, { tip: "presa", nume: "Ziar C", emailOficial: "c@c.ro" });
    await db.insert(crmActivities).values([
      { tip: "email_trimis", organizationId: a.id, rezumat: "prima scrisoare", at: ago(72) },
      { tip: "email_trimis", organizationId: b.id, rezumat: "prima scrisoare", at: ago(70) },
      { tip: "raspuns", organizationId: a.id, rezumat: "Bună ziua, ne interesează pentru clasa a VI-a.", at: ago(5), meta: { clasificare: "interesat" } },
      { tip: "raspuns", organizationId: b.id, rezumat: "Mulțumim, revenim.", at: ago(60) },
      { tip: "nota", organizationId: b.id, rezumat: "am sunat", at: ago(50) },
    ]);
    await db.execute(`update crm_organizations set status = 'interesat' where id = '${a.id}'`);
    await db.execute(`update crm_organizations set status = 'in_discutie' where id = '${c.id}'`);
    const tpl = await saveTemplate(db, { nume: "T", tipOrg: null, subiect: "S", corp: "Text destul de lung pentru șablon.", butonText: null, butonCale: null }, null);
    const camp = await createCampaign(db, CampaignInput.parse({ nume: "Camp", templateId: tpl }), null);
    await db.insert(crmSends).values([
      { campaignId: camp, organizationId: a.id, email: "a@a.ro", sentAt: ago(1), status: "livrat" },
      { campaignId: camp, organizationId: b.id, email: "b@b.ro", sentAt: ago(48), bouncedAt: ago(47), status: "nelivrat" },
      { campaignId: camp, organizationId: c.id, email: "c@c.ro", sentAt: ago(2), status: "blocat", motiv: "nu contacta" },
    ]);
    await crmAudit(db, null, "trimitere oprită (nu contacta)", "crm-campanie", null, ago(1));

    const counts = await crmCounts(db, now);
    const h = await crmHealth(db, now);
    const len = async (k: CrmListKind) => (await crmList(db, k, now)).length;
    expect(await len("trimise")).toBe(counts.trimise30);
    expect(await len("raspunsuri")).toBe(counts.raspunsuri30);
    expect(await len("necitite")).toBe(h.unread);
    expect(h.unread).toBe(1);
    expect((await crmList(db, "necitite", now))[0]).toMatchObject({ org: "Școala A", orgId: a.id, text: expect.stringContaining("clasa a VI-a") });
    expect(await len("campanie-azi")).toBe(h.sentToday);
    expect(await len("nelivrate")).toBe(h.bounce.bounced);
    expect(await len("oprite")).toBe(h.blocked);
    expect((await orgList(db, { status: "calde" })).length).toBe(counts.calde);
    expect(counts.calde).toBe(2);
    expect(Object.keys(CRM_LISTS)).toHaveLength(6);
  });
});
