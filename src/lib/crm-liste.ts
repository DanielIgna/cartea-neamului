/**
 * Admin → CRM: lista din spatele fiecărei cifre de sus (Daniel, 03.12.2026: „cât apăs pe un răspuns necitit să mă ducă să-l văd”).
 * Fiecare listă folosește exact aceeași regulă ca cifra din cartonaș (crmCounts în crm-admin.ts, crmHealth în crm-sanatate.ts),
 * ca numărul de rânduri să fie numărul de pe cartonaș.
 */
import { sql, type SQL } from "drizzle-orm";
import type { Db } from "@/db";
import { roDayStart } from "./crm-campanii";

const DAY = 86_400_000;

export const CRM_LISTS = {
  trimise: { label: "Emailuri trimise (30 de zile)", empty: "Niciun email trimis în ultimele 30 de zile." },
  raspunsuri: { label: "Răspunsuri (30 de zile)", empty: "Niciun răspuns în ultimele 30 de zile." },
  necitite: { label: "Răspunsuri necitite", empty: "Niciun răspuns necitit. Totul e la zi." },
  "campanie-azi": { label: "Emailuri de campanie azi", empty: "Nu s-a trimis încă niciun email de campanie azi." },
  nelivrate: { label: "Nelivrate (30 de zile)", empty: "Niciun email nelivrat în ultimele 30 de zile." },
  oprite: { label: "Opriri „nu contacta” (24 h)", empty: "Nicio trimitere oprită în ultimele 24 de ore." },
} as const;
export type CrmListKind = keyof typeof CRM_LISTS;
export const isCrmList = (v: unknown): v is CrmListKind => typeof v === "string" && v in CRM_LISTS;

export type CrmListRow = { id: string; at: Date; orgId: string | null; org: string | null; what: string; email: string | null; text: string | null };

type Raw = { id: string; at: string; org_id: string | null; org: string | null; what: string | null; email: string | null; text: string | null };

/** Rândurile unei liste, cele mai noi întâi (cel mult 300). */
export async function crmList(db: Db, kind: CrmListKind, now = new Date()): Promise<CrmListRow[]> {
  const since24 = new Date(now.getTime() - DAY).toISOString();
  const since30 = new Date(now.getTime() - 30 * DAY).toISOString();
  const since14 = new Date(now.getTime() - 14 * DAY).toISOString();
  const activities = (where: SQL) => sql`
    select a.id::text as id, a.at, o.id::text as org_id, o.nume as org, coalesce(a.meta->>'clasificare', a.canal) as what,
      coalesce(a.meta->>'email', c.email) as email, a.rezumat as text
    from crm_activities a left join crm_organizations o on o.id = a.organization_id left join crm_contacts c on c.id = a.contact_id
    where ${where} order by a.at desc limit 300`;
  const sends = (where: SQL) => sql`
    select s.id::text as id, s.sent_at as at, o.id::text as org_id, o.nume as org, s.status as what, s.email, coalesce(s.motiv, cp.nume) as text
    from crm_sends s join crm_organizations o on o.id = s.organization_id left join crm_campaigns cp on cp.id = s.campaign_id
    where ${where} order by s.sent_at desc limit 300`;
  let q: SQL;
  switch (kind) {
    case "trimise": q = activities(sql`a.tip = 'email_trimis' and a.at > ${since30}`); break;
    case "raspunsuri": q = activities(sql`a.tip = 'raspuns' and a.at > ${since30}`); break;
    case "necitite": q = activities(sql`a.tip = 'raspuns' and a.at > ${since14}
      and coalesce(a.meta->>'clasificare','') not in ('automat','refuz','dezabonare') and o.status <> 'nu_contacta'
      and not exists (select 1 from crm_activities x where x.organization_id = a.organization_id and x.at > a.at and x.tip in ('email_trimis','apel','whatsapp','nota','sarcina'))`); break;
    case "campanie-azi": q = sends(sql`s.sent_at >= ${roDayStart(now).toISOString()} and s.status <> 'blocat'`); break;
    case "nelivrate": q = sends(sql`s.sent_at > ${since30} and s.bounced_at is not null`); break;
    case "oprite": q = sql`
      select * from (
        select s.id::text as id, s.sent_at as at, o.id::text as org_id, o.nume as org, 'campanie' as what, s.email, s.motiv as text
        from crm_sends s join crm_organizations o on o.id = s.organization_id where s.status = 'blocat' and s.sent_at > ${since24}
        union all
        select l.id::text, l.created_at, null, null, 'email', null, 'emailul de tip „' || l.entity_id || '”'
        from audit_log l where l.entity = 'crm' and l.action = 'trimitere oprită (nu contacta)' and l.created_at > ${since24}
      ) t order by at desc limit 300`; break;
  }
  const r = ((await db.execute(q)).rows ?? []) as Raw[];
  return r.map((x) => ({ id: x.id, at: new Date(x.at), orgId: x.org_id, org: x.org, what: x.what ?? "", email: x.email, text: x.text }));
}
