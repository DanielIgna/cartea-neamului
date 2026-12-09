import { createHmac, timingSafeEqual } from "node:crypto";
import { sql, type SQL } from "drizzle-orm";
import type { Db } from "@/db";
import { realAccountSql } from "@/lib/conturi-test";

/**
 * Părerea celor care n-au plătit (Daniel, 09.12.2026: 25 de conturi, 17 arbori, nicio plată venită singură).
 * Admin → Părerea neplătitorilor arată fiecare cont real care n-a plătit niciodată, cu un mesaj personal gata scris (fără prețuri
 * și fără reduceri, deci nu e reclamă): Daniel îl trimite dintr-un clic de pe site sau din emailul lui. Omul răspunde pe /parere
 * (fără cont, cu legătura semnată), alegând un motiv și, dacă vrea, câteva cuvinte. Nu pleacă nimic singur.
 */

export const REASONS = ["pret", "neclar", "timp", "lipsa", "plata", "gratuit", "altceva"] as const;
export type Reason = (typeof REASONS)[number];
export const isReason = (v: unknown): v is Reason => typeof v === "string" && (REASONS as readonly string[]).includes(v);

/** Textele paginii /parere: în română pentru cine are site-ul în română, în engleză pentru toți ceilalți (fără prețuri). */
export const PARERE_TEXT = {
  ro: {
    title: "Ne spui ce te-a oprit?",
    lead: "Durează 20 de secunde. Răspunsul îl citește Daniel, cel care face Cartea Neamului, și ne ajută să facem site-ul mai bun.",
    question: "Ce te-a oprit să continui cu un plan?",
    reasons: {
      pret: "Prețul mi se pare prea mare",
      neclar: "Nu e clar ce primesc dacă plătesc",
      timp: "N-am avut încă timp să mă ocup de arbore",
      lipsa: "Îmi lipsește ceva în site",
      plata: "Am avut o problemă la plată",
      gratuit: "Îmi ajunge ce e gratuit",
      altceva: "Altceva",
    } satisfies Record<Reason, string>,
    more: "Vrei să ne spui mai multe? (nu e obligatoriu)",
    morePh: "De exemplu: ce ai vrea să facă site-ul, ce nu a mers, ce ți-ar plăcea să găsești…",
    send: "Trimite",
    thanks: "Mulțumim mult! Am primit răspunsul tău.",
    back: "Înapoi la Cartea Neamului",
    bad: "Legătura nu mai e valabilă. Ne poți scrie oricând din pagina de contact.",
    pick: "Alege un motiv, te rog.",
  },
  en: {
    title: "Could you tell us what stopped you?",
    lead: "It takes 20 seconds. Daniel, who makes Cartea Neamului, reads every answer, and it helps us make the site better.",
    question: "What stopped you from carrying on with a plan?",
    reasons: {
      pret: "The price seems too high",
      neclar: "It isn't clear what I get if I pay",
      timp: "I haven't had time for the tree yet",
      lipsa: "Something I need is missing",
      plata: "I had a problem paying",
      gratuit: "What's free is enough for me",
      altceva: "Something else",
    } satisfies Record<Reason, string>,
    more: "Would you like to tell us more? (optional)",
    morePh: "For example: what you would like the site to do, what didn't work, what you hoped to find…",
    send: "Send",
    thanks: "Thank you very much! We have your answer.",
    back: "Back to Cartea Neamului",
    bad: "This link is no longer valid. You can always write to us from the contact page.",
    pick: "Please choose a reason.",
  },
};
export const parereLang = (locale: string | null | undefined) => (locale === "ro" ? "ro" : "en") as keyof typeof PARERE_TEXT;

/** Semnătura legăturii /parere?u=…&t=…: nimeni nu poate răspunde în numele altcuiva ghicind id-uri. */
const secret = () => process.env.BETTER_AUTH_SECRET?.trim() || "cartea-neamului-local";
export const parereToken = (userId: string) => createHmac("sha256", secret()).update(`parere:${userId}`).digest("base64url").slice(0, 32);
export function checkParere(userId: string, token: string) {
  const want = Buffer.from(parereToken(userId));
  const got = Buffer.from(token ?? "");
  return want.length === got.length && timingSafeEqual(want, got);
}
export const parereLink = (origin: string, userId: string) => `${origin}/parere?u=${encodeURIComponent(userId)}&t=${parereToken(userId)}`;

/** Mesajul propus, personal și scurt, fără prețuri sau reduceri. Daniel îl poate schimba înainte să-l trimită. */
export function parereMessage(name: string, locale: string, persons: number, link: string) {
  const first = (name ?? "").replace(/\s*\(.*\)\s*$/, "").split(/\s+/)[0] || name;
  if (parereLang(locale) === "ro") {
    const did = persons > 0 ? `ți-ai făcut cont și ai pornit arborele familiei (${persons} ${persons === 1 ? "persoană" : persons < 20 ? "persoane" : "de persoane"})` : "ți-ai făcut cont";
    return {
      subject: "O întrebare scurtă despre Cartea Neamului",
      body: `Bună, ${first}!\n\nSunt Daniel, cel care face Cartea Neamului. Am văzut că ${did} și îți mulțumesc că ai încercat.\n\nMi-ar prinde foarte bine să aflu, sincer, ce te-a oprit să continui sau ce ți-a lipsit. Durează 20 de secunde: ${link}\n\nSau răspunde-mi direct la acest email, citesc fiecare mesaj.\n\nMulțumesc mult,\nDaniel`,
    };
  }
  const did = persons > 0 ? `created an account and started your family tree (${persons} ${persons === 1 ? "person" : "people"})` : "created an account";
  return {
    subject: "A short question about Cartea Neamului",
    body: `Hello ${first},\n\nI'm Daniel, I make Cartea Neamului. I saw that you ${did}, and thank you for trying it.\n\nIt would help me a lot to know, honestly, what stopped you from carrying on or what was missing. It takes 20 seconds: ${link}\n\nOr just reply to this email, I read every message.\n\nThank you,\nDaniel`,
  };
}

export type NonPayer = {
  id: string; name: string; email: string; locale: string; createdAt: Date; persons: number; trees: number;
  last: Date | null; news: boolean; askedAt: Date | null; answers: number;
};

const n = (v: unknown) => Number(v ?? 0) || 0;
async function rows<T>(db: Db, q: SQL): Promise<T[]> {
  return ((await db.execute(q)).rows ?? []) as T[];
}

/** Conturile reale care n-au plătit niciodată nimic, fără „Acces gratuit” (familia), cele mai active întâi. */
export async function nonPayers(db: Db): Promise<NonPayer[]> {
  const list = await rows<{ id: string; name: string; email: string; locale: string; created_at: string; persons: unknown; trees: unknown; last: string | null; news: boolean; asked: string | null; answers: unknown }>(db, sql`
    with last_news as (select distinct on (user_id) user_id, granted from consent where purpose = 'news' order by user_id, created_at desc)
    select u.id, u.name, u.email, u.locale, u.created_at,
      (select count(*) from person p join tree t on t.id = p.tree_id where t.owner_id = u.id) as persons,
      (select count(*) from tree t where t.owner_id = u.id) as trees,
      (select max(updated_at) from session s where s.user_id = u.id) as last,
      coalesce((select granted from last_news where user_id = u.id), false) as news,
      (select at from automation_mark m where m.automation = 'parere' and m.ref = u.id) as asked,
      (select count(*) from parere r where r.user_id = u.id) as answers
    from "user" u
    left join account_plan ap on ap.user_id = u.id
    where ${realAccountSql("u")}
      and coalesce(ap.plan, '') <> 'mereu'
      and ap.paid_until is null
      and not exists (select 1 from payment pp where pp.user_id = u.id)
    order by persons desc, u.created_at desc`);
  return list.map((u) => ({
    id: u.id, name: u.name, email: u.email, locale: u.locale, createdAt: new Date(u.created_at), persons: n(u.persons), trees: n(u.trees),
    last: u.last ? new Date(u.last) : null, news: !!u.news, askedAt: u.asked ? new Date(u.asked) : null, answers: n(u.answers),
  }));
}

export type Answer = { id: string; userId: string; name: string; email: string; reason: Reason; message: string | null; createdAt: Date };

/** Răspunsurile primite, cele mai noi întâi, și câte sunt pe fiecare motiv. */
export async function answers(db: Db, limit = 200) {
  const list = await rows<{ id: string; user_id: string; name: string; email: string; reason: string; message: string | null; created_at: string }>(db, sql`
    select r.id, r.user_id, u.name, u.email, r.reason, r.message, r.created_at from parere r join "user" u on u.id = r.user_id
    order by r.created_at desc limit ${limit}`);
  const items: Answer[] = list.map((r) => ({ id: r.id, userId: r.user_id, name: r.name, email: r.email, reason: (isReason(r.reason) ? r.reason : "altceva"), message: r.message, createdAt: new Date(r.created_at) }));
  const byReason = Object.fromEntries(REASONS.map((k) => [k, 0])) as Record<Reason, number>;
  for (const a of items) byReason[a.reason]++;
  return { items, byReason };
}
