/**
 * Emailurile pentru conturile care n-au plătit (Daniel, 02.12.2026): conturile rămân (nu se șterge nimic), iar după zilele
 * gratuite și după șirul de conversie (src/lib/conversie.ts, ziua 1–14) le scriem rar, cu folos:
 *
 * 1. Mementouri după proba terminată (doar cine n-a avut niciodată un an plătit): la 30, 60, 120, 240 și 365 de zile;
 *    la unele (implicit 60 și 365) un cod personal de reducere la Basic, primul an (Stripe, o folosire, expiră singur).
 * 2. Campanii de sezon, după un calendar anual (Crăciun, Anul Nou, Bobotează, 1–8 Martie, Paște, 1 Iunie, vara acasă,
 *    1 Octombrie, Ziua Națională), unele cu cod personal valabil până la sfârșitul campaniei. Pentru toți cei fără plan
 *    plătit acum (și cei care n-au reînnoit), după șirul de conversie.
 * 3. Oferte de la parteneri, scrise de Daniel în Admin → Emailuri către neplătitori, trimise DE NOI: partenerul nu primește
 *    nicio adresă. Pleacă doar celor care au bifat separat „oferte de la parteneri” (acordul `oferte`, art. 6 alin. 1 lit. a
 *    GDPR), cu dezabonare dintr-un clic. Merg la oricine are acordul, plătitor sau nu.
 *
 * Reguli comune: totul pleacă doar cât automatizarea `campanii-email` e pornită (Admin → Autonomie, OPRITĂ implicit); cel mult
 * un email de aici la `gapDays` zile (implicit 14) pentru fiecare om, cel mult un email de marketing pe zi de la noi (se uită și
 * la celelalte automatizări), cel mult `dailyLimit` pe zi; lista „nu contacta” o verifică sendEmail. Mementourile și sezonul
 * au temeiul emailurilor din zilele gratuite (interes legitim, art. 12 alin. 2 din Legea 506/2004) și aceeași dezabonare
 * (`l=conversie`): după ea nu mai pleacă nimic din 1 și 2. Texte în română și în engleză (engleza pentru celelalte limbi),
 * fără limbaj religios; prețurile vin din Manager control (Basic 69 lei / 14 € acum), nu sunt scrise de mână.
 */
import { createHmac, timingSafeEqual } from "node:crypto";
import { and, eq, isNull } from "drizzle-orm";
import { sql, type SQL } from "drizzle-orm";
import { z } from "zod";
import type { Db } from "@/db";
import { appSetting, automationMark, conversionOffer } from "@/db/schema";
import { realAccountSql } from "./conturi-test";
import { accessFor, accountPlans, planSettings, type PlanSettings } from "./plans";

type Row = Record<string, unknown>;
async function rows<T = Row>(db: Db, q: SQL): Promise<T[]> {
  return ((await db.execute(q)).rows ?? []) as T[];
}
const n = (v: unknown) => Number(v ?? 0) || 0;
const DAY = 86_400_000;
export const AUTO_KEY = "campanii-email";

/* ---------- Calendarul de sezon ---------- */

export const SEASONS = ["craciun", "anul-nou", "boboteaza", "martie", "paste", "copii", "vara-acasa", "bunici", "ziua-nationala"] as const;
export type Season = (typeof SEASONS)[number];
export const isSeason = (v: unknown): v is Season => typeof v === "string" && (SEASONS as readonly string[]).includes(v);

/** Paștele ortodox (calendarul iulian, mutat în cel gregorian): data în UTC, la miezul nopții. */
export function orthodoxEaster(year: number): Date {
  const a = year % 4, b = year % 7, c = year % 19;
  const d = (19 * c + 15) % 30;
  const e = (2 * a + 4 * b - d + 34) % 7;
  const month = Math.floor((d + e + 114) / 31); // 3 = martie, 4 = aprilie (iulian)
  const dayJ = ((d + e + 114) % 31) + 1;
  return new Date(Date.UTC(year, month - 1, dayJ + 13)); // +13 zile între 1900 și 2099
}

const ymd = (y: number, m: number, d: number) => new Date(Date.UTC(y, m - 1, d));
const plusDays = (x: Date, k: number) => new Date(x.getTime() + k * DAY);

/** Fereastra unei campanii pentru anul în care ÎNCEPE: de la `start` (inclusiv) până la `end` (inclusiv, toată ziua). */
export function seasonWindow(s: Season, year: number): { start: Date; end: Date } {
  switch (s) {
    case "craciun": return { start: ymd(year, 12, 1), end: ymd(year, 12, 20) };
    case "anul-nou": return { start: ymd(year, 12, 27), end: ymd(year + 1, 1, 3) };
    case "boboteaza": return { start: ymd(year, 1, 4), end: ymd(year, 1, 7) };
    case "martie": return { start: ymd(year, 3, 1), end: ymd(year, 3, 8) };
    case "paste": { const e = orthodoxEaster(year); return { start: plusDays(e, -12), end: plusDays(e, -2) }; }
    case "copii": return { start: ymd(year, 5, 25), end: ymd(year, 6, 1) };
    case "vara-acasa": return { start: ymd(year, 7, 20), end: ymd(year, 8, 15) };
    case "bunici": return { start: ymd(year, 9, 27), end: ymd(year, 10, 4) };
    case "ziua-nationala": return { start: ymd(year, 11, 22), end: ymd(year, 11, 30) };
  }
}

export const SEASON_LABEL: Record<Season, { title: string; idea: string }> = {
  craciun: { title: "Crăciunul", idea: "Darul care rămâne în familie: arborele și cartea neamului, gata de arătat la masa de sărbătoare." },
  "anul-nou": { title: "Anul Nou", idea: "Un an nou, o poveste veche: promisiunea de anul acesta, să nu se piardă numele bunicilor." },
  boboteaza: { title: "Boboteaza și 7 ianuarie (Ion, Ioana)", idea: "Câți Ioni și câte Ioane sunt în neamul tău? Numărăm din arborele lui." },
  martie: { title: "1–8 Martie", idea: "Mamele și bunicile din neam: numele de fată, satul, o poză." },
  paste: { title: "Paștele (familia adunată)", idea: "Când vă adunați toți: cinci întrebări de pus bătrânilor la masă." },
  copii: { title: "1 Iunie, Ziua Copilului", idea: "Arborele ca dar pentru copii: de unde vin, cine au fost străbunicii." },
  "vara-acasa": { title: "Vara, acasă (diaspora)", idea: "Vii acasă în vară? Ia arborele cu tine la bunici, înregistrează-le glasul." },
  bunici: { title: "1 Octombrie, ziua celor în vârstă", idea: "Glasul bunicilor, înregistrat cât se mai poate." },
  "ziua-nationala": { title: "1 Decembrie", idea: "De unde vine neamul tău: satele, harta și drumul familiei." },
};

/** Campaniile de sezon cu fereastra care cuprinde ziua `now` (și cea a anului trecut, pentru Anul Nou din ianuarie). */
export function activeSeasons(now: Date): { season: Season; year: number; start: Date; end: Date }[] {
  const y = now.getUTCFullYear();
  const out: { season: Season; year: number; start: Date; end: Date }[] = [];
  for (const s of SEASONS) for (const year of [y - 1, y]) {
    const w = seasonWindow(s, year);
    if (now >= w.start && now < plusDays(w.end, 1)) out.push({ season: s, year, ...w });
  }
  return out;
}

/** Calendarul pe următoarele `months` luni (pentru Admin), în ordinea datelor. */
export function upcomingSeasons(from: Date, months = 13) {
  const until = new Date(from.getTime() + months * 30.5 * DAY);
  const y = from.getUTCFullYear();
  const out: { season: Season; year: number; start: Date; end: Date }[] = [];
  for (const year of [y - 1, y, y + 1]) for (const s of SEASONS) {
    const w = seasonWindow(s, year);
    if (plusDays(w.end, 1) > from && w.start < until) out.push({ season: s, year, ...w });
  }
  return out.sort((a, b) => a.start.getTime() - b.start.getTime());
}

/* ---------- Setările (Admin → Emailuri către neplătitori) ---------- */

export const MEMENTO_DAYS = [30, 60, 120, 240, 365] as const;
export type MementoDay = (typeof MEMENTO_DAYS)[number];

const PartnerOffer = z.object({
  id: z.string().min(1).max(40),
  partner: z.string().trim().min(1).max(80),
  subject: z.string().trim().min(3).max(120),
  body: z.string().trim().min(10).max(2000),
  button: z.string().trim().min(2).max(40),
  url: z.string().trim().url().refine((u) => u.startsWith("https://"), "Legătura trebuie să înceapă cu https://"),
  start: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  end: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  /** „ro” = doar celor cu site-ul în română; „toate” = tuturor (textul e cel scris aici). */
  lang: z.enum(["ro", "toate"]),
  on: z.boolean(),
});
export type PartnerOffer = z.infer<typeof PartnerOffer>;
export { PartnerOffer as PartnerOfferSchema };

export const CampaignSettings = z.object({
  /** Mementourile după proba terminată: care sunt pornite și la care se pune un cod. */
  memento: z.object({ on: z.array(z.number().int()), code: z.array(z.number().int()), percent: z.number().int().min(5).max(90), hours: z.number().int().min(24).max(720) }),
  /** Campaniile de sezon: pornite sau nu și procentul codului (0 = fără cod). */
  sezon: z.record(z.string(), z.object({ on: z.boolean(), percent: z.number().int().min(0).max(90) })),
  /** Câte zile după sfârșitul probei începem (după șirul de conversie, care ține până în ziua 14). */
  afterTrialDays: z.number().int().min(7).max(60),
  /** Cel puțin atâtea zile între două emailuri de aici către același om. */
  gapDays: z.number().int().min(7).max(60),
  dailyLimit: z.number().int().min(1).max(1000),
  offers: z.array(PartnerOffer),
});
export type CampaignSettings = z.infer<typeof CampaignSettings>;
export const SETTINGS_KEY = "campanii_email";

export const DEFAULT_SETTINGS: CampaignSettings = {
  memento: { on: [...MEMENTO_DAYS], code: [60, 365], percent: 20, hours: 168 },
  sezon: Object.fromEntries(SEASONS.map((s) => [s, { on: true, percent: s === "craciun" || s === "anul-nou" ? 20 : 0 }])),
  afterTrialDays: 15,
  gapDays: 14,
  dailyLimit: 100,
  offers: [],
};

export async function campaignSettings(db: Pick<Db, "select">): Promise<CampaignSettings> {
  const [r] = await db.select({ value: appSetting.value }).from(appSetting).where(eq(appSetting.key, SETTINGS_KEY));
  const v = (r?.value ?? {}) as Partial<CampaignSettings>;
  const merged = { ...DEFAULT_SETTINGS, ...v, memento: { ...DEFAULT_SETTINGS.memento, ...(v.memento ?? {}) }, sezon: { ...DEFAULT_SETTINGS.sezon, ...(v.sezon ?? {}) } };
  const p = CampaignSettings.safeParse(merged);
  return p.success ? p.data : DEFAULT_SETTINGS;
}

export async function saveCampaignSettings(db: Pick<Db, "insert">, value: CampaignSettings, by: string | null, now = new Date()) {
  await db.insert(appSetting).values({ key: SETTINGS_KEY, value, updatedBy: by, updatedAt: now })
    .onConflictDoUpdate({ target: appSetting.key, set: { value, updatedBy: by, updatedAt: now } });
}

/* ---------- Dezabonarea de la ofertele partenerilor (semnată, fără intrare în cont) ---------- */

const secret = () => process.env.BETTER_AUTH_SECRET?.trim() || "cartea-neamului-local";
export const offersUnsubToken = (userId: string) => createHmac("sha256", secret()).update(`oferte:${userId}`).digest("base64url").slice(0, 32);
export function checkOffersUnsub(userId: string, token: string) {
  const a = Buffer.from(offersUnsubToken(userId)), b = Buffer.from(token);
  return a.length === b.length && timingSafeEqual(a, b);
}

/* ---------- Textele ---------- */

export type Facts = {
  persons: number;
  treeId: string | null;
  /** câți Ion / Ioan / Ioana… sunt în arborele lui (doar pentru Bobotează) */
  ions?: number;
};
export type CodeInfo = { code: string; percent: number; until: Date; before: string; after: string } | null;
export type Mail = { subject: string; paragraphs: string[]; button: string; path: string };

const dateLabel = (d: Date, ro: boolean) => new Intl.DateTimeFormat(ro ? "ro-RO" : "en-GB", { day: "numeric", month: "long", timeZone: "Europe/Bucharest" }).format(d);

function codeLines(c: CodeInfo, ro: boolean): string[] {
  if (!c) return [];
  return ro
    ? [`Un cod doar pentru tine: ${c.code}, −${c.percent}% la Basic, primul an: ${c.before} → ${c.after}. E valabil până pe ${dateLabel(c.until, true)} și se pune singur când plătești din contul tău.`]
    : [`A code just for you: ${c.code}, −${c.percent}% on Basic, first year: ${c.before} → ${c.after}. It is valid until ${dateLabel(c.until, false)} and is applied automatically when you pay from your account.`];
}

/** Mementoul de după probă. `price` = prețul Basic pe an, scris („69 lei”). */
export function mementoMail(day: MementoDay, locale: string, name: string, f: Facts, price: string, c: CodeInfo): Mail {
  const ro = locale === "ro";
  const first = name.trim().split(/\s+/)[0] || name;
  const hi = ro ? `Bună, ${first}!` : `Hello ${first},`;
  const tree = f.treeId ? `/arbore/${f.treeId}` : "/";
  const people = ro ? (f.persons === 1 ? "o persoană" : `${f.persons} persoane`) : (f.persons === 1 ? "one person" : `${f.persons} people`);
  const kept = ro
    ? (f.persons > 0 ? `Nu s-a șters nimic: cele ${people} din arborele tău sunt la locul lor și le poți vedea oricând.` : "Contul tău e tot aici; nu s-a șters nimic.")
    : (f.persons > 0 ? `Nothing has been deleted: the ${people} in your tree are still there and you can see them any time.` : "Your account is still here; nothing has been deleted.");
  switch (day) {
    case 30:
      return ro
        ? { subject: "Arborele tău e tot aici", path: "/plata", button: "Vezi planurile",
            paragraphs: [hi, `Au trecut câteva săptămâni de când s-au încheiat zilele gratuite. ${kept}`, `Ca să adaugi mai departe, să-ți chemi rudele să scrie și să faci cartea neamului, e nevoie de un plan. Basic costă ${price} pe an, fără reînnoire ascunsă: o oprești dintr-un clic.`, ...codeLines(c, true)] }
        : { subject: "Your family tree is still here", path: "/plata", button: "See the plans",
            paragraphs: [hi, `A few weeks have passed since your free days ended. ${kept}`, `To keep adding people, let relatives write and make the family book, you need a plan. Basic costs ${price} a year, with no hidden renewal: you can stop it in one click.`, ...codeLines(c, false)] };
    case 60:
      return ro
        ? { subject: c ? `Un cod doar pentru tine: −${c.percent}% la primul an` : "Arborele te așteaptă", path: "/plata", button: c ? "Folosește reducerea" : "Vezi planurile",
            paragraphs: [hi, kept, "Cel mai greu pas, începutul, l-ai făcut deja. Ce urmează e partea frumoasă: bunicii, străbunicii și poveștile lor, adunate de toată familia într-un singur loc.", ...codeLines(c, true)] }
        : { subject: c ? `A code just for you: −${c.percent}% on your first year` : "Your tree is waiting", path: "/plata", button: c ? "Use the discount" : "See the plans",
            paragraphs: [hi, kept, "The hardest step, starting, is already done. What comes next is the nice part: grandparents, great-grandparents and their stories, gathered by the whole family in one place.", ...codeLines(c, false)] };
    case 120:
      return ro
        ? { subject: "Ce e nou în Cartea Neamului", path: tree, button: "Deschide arborele",
            paragraphs: [hi, kept, "Între timp am mai adăugat câte ceva: filmul vieții unui om din arbore, harta satelor din neam, copacul cu cele două spițe și înregistrarea glasului bunicilor direct din telefon.", `Toate merg cu un plan; Basic costă ${price} pe an.`, ...codeLines(c, true)] }
        : { subject: "What’s new on The Family Book", path: tree, button: "Open the tree",
            paragraphs: [hi, kept, "Meanwhile we have added a few things: the life film of a person in your tree, the map of the family’s villages, the tree with both family lines and recording your grandparents’ voices straight from your phone.", `They all come with a plan; Basic costs ${price} a year.`, ...codeLines(c, false)] };
    case 240:
      return ro
        ? { subject: "Trei întrebări de pus bunicilor cât încă se poate", path: tree, button: "Deschide arborele",
            paragraphs: [hi, "Cum se numeau părinții tăi și din ce sat veneau? Cum v-ați cunoscut? Ce meserie aveau oamenii din neamul nostru?", "Răspunsurile acestea nu se găsesc în nicio arhivă. Un minut de înregistrare pe telefon, pus pe fișa bunicului, rămâne pentru nepoți.", kept, ...codeLines(c, true)] }
        : { subject: "Three questions to ask your grandparents while you still can", path: tree, button: "Open the tree",
            paragraphs: [hi, "What were your parents called and which village did they come from? How did you two meet? What work did the people in our family do?", "These answers are in no archive. A one-minute recording on your phone, added to your grandparent’s profile, stays for the grandchildren.", kept, ...codeLines(c, false)] };
    case 365:
      return ro
        ? { subject: "Un an de când ai început arborele", path: "/plata", button: c ? "Folosește reducerea" : "Vezi planurile",
            paragraphs: [hi, `Acum un an îți porneai arborele familiei. ${kept}`, "Dacă anul acesta vrei să-l duci mai departe, cu rudele alături, îți ținem locul.", ...codeLines(c, true)] }
        : { subject: "One year since you started your family tree", path: "/plata", button: c ? "Use the discount" : "See the plans",
            paragraphs: [hi, `A year ago you started your family tree. ${kept}`, "If this year you want to take it further, with your relatives alongside, your place is waiting.", ...codeLines(c, false)] };
  }
}

/** Emailul unei campanii de sezon. */
export function seasonMail(s: Season, locale: string, name: string, f: Facts, price: string, c: CodeInfo): Mail {
  const ro = locale === "ro";
  const first = name.trim().split(/\s+/)[0] || name;
  const hi = ro ? `Bună, ${first}!` : `Hello ${first},`;
  const tree = f.treeId ? `/arbore/${f.treeId}` : "/";
  const plan = ro ? `Cu un plan (Basic, ${price} pe an) adaugi mai departe, îți chemi rudele și faci cartea neamului.` : `With a plan (Basic, ${price} a year) you keep adding, invite your relatives and make the family book.`;
  const code = codeLines(c, ro);
  const buyPath = c ? "/plata" : tree;
  switch (s) {
    case "craciun":
      return ro
        ? { subject: "Un dar care rămâne în familie", path: "/plata", button: c ? "Folosește reducerea" : "Vezi planurile",
            paragraphs: [hi, "De sărbători toată familia e la aceeași masă. E cel mai bun moment să arăți arborele, să întrebi bătrânii ce nume lipsesc și să-l completați împreună.", "Iar cartea neamului, în PDF, se poate tipări și dărui părinților sau bunicilor.", plan, ...code] }
        : { subject: "A gift that stays in the family", path: "/plata", button: c ? "Use the discount" : "See the plans",
            paragraphs: [hi, "Over the holidays the whole family sits at the same table. It is the best moment to show the tree, ask the elders which names are missing and fill it in together.", "And the family book, as a PDF, can be printed and given to your parents or grandparents.", plan, ...code] };
    case "anul-nou":
      return ro
        ? { subject: "Un an nou, o poveste veche", path: buyPath, button: c ? "Folosește reducerea" : "Deschide arborele",
            paragraphs: [hi, "O promisiune ușor de ținut anul acesta: să nu se piardă numele bunicilor și ale străbunicilor. Câte un nume pe săptămână, și la sfârșitul anului ai neamul pe patru generații.", plan, ...code] }
        : { subject: "A new year, an old story", path: buyPath, button: c ? "Use the discount" : "Open the tree",
            paragraphs: [hi, "An easy promise to keep this year: don’t let your grandparents’ and great-grandparents’ names be lost. One name a week, and by the end of the year you have four generations.", plan, ...code] };
    case "boboteaza": {
      const ions = f.ions ?? 0;
      return ro
        ? { subject: ions > 0 ? `${ions === 1 ? "Un Ion sau o Ioana" : `${ions} de Ioni și Ioane`} în arborele tău` : "Câți Ioni sunt în neamul tău?", path: tree, button: "Deschide arborele",
            paragraphs: [hi, "Pe 7 ianuarie își serbează numele Ionii și Ioanele, cel mai purtat nume din neamurile românești.",
              ions > 0 ? `În arborele tău sunt deja ${ions === 1 ? "unul" : ions}. Le trimiți un „La mulți ani” și le ceri, în schimb, numele bunicilor lor?` : "În arborele tău încă nu e niciunul. Poate un bunic sau un străbunic? Întreabă-i pe cei mai în vârstă din familie.", plan, ...code] }
        : { subject: ions > 0 ? `${ions === 1 ? "One Ion or Ioana" : `${ions} Ions and Ioanas`} in your tree` : "How many Ions are in your family?", path: tree, button: "Open the tree",
            paragraphs: [hi, "On 7 January Romanians called Ion and Ioana celebrate their name day, the most common name in Romanian families.",
              ions > 0 ? `Your tree already has ${ions === 1 ? "one" : ions}. Send them a “happy name day” and ask, in return, for their grandparents’ names?` : "Your tree has none yet. Perhaps a grandfather or great-grandfather? Ask the oldest people in the family.", plan, ...code] };
    }
    case "martie":
      return ro
        ? { subject: "Mamele și bunicile din neamul tău", path: tree, button: "Deschide arborele",
            paragraphs: [hi, "De 1 și 8 Martie, un gând pentru femeile din neam. Numele lor de fată se pierd cel mai repede: în acte apar cu numele soțului, iar satul din care au venit se uită.", "Trece-le numele de fată, satul și, dacă ai, o poză. Peste ani, de acolo pornesc spițele noi.", plan, ...code] }
        : { subject: "The mothers and grandmothers in your family", path: tree, button: "Open the tree",
            paragraphs: [hi, "For 1 and 8 March, a thought for the women of the family. Their maiden names are the first to be lost: records show their husband’s name, and the village they came from is forgotten.", "Add their maiden name, their village and, if you have one, a photo. Years from now, new family lines start from there.", plan, ...code] };
    case "paste":
      return ro
        ? { subject: "Cinci întrebări pentru bătrâni, când vă adunați de Paște", path: tree, button: "Deschide arborele",
            paragraphs: [hi, "De Paște se adună familia. Câteva întrebări care deschid povești: Cum îi chema pe părinții tăi? Unde v-ați născut? Ce se lucra în sat? Cine a plecat departe? Ce poză veche mai e prin casă?", "Ține telefonul pe masă și înregistrează: glasul lor, pus pe fișa din arbore, rămâne pentru nepoți.", plan, ...code] }
        : { subject: "Five questions for the elders when you gather for Easter", path: tree, button: "Open the tree",
            paragraphs: [hi, "Easter brings the family together. A few questions that open up stories: What were your parents called? Where were you born? What work was done in the village? Who moved far away? Which old photos are still in the house?", "Keep your phone on the table and record: their voice, added to their profile in the tree, stays for the grandchildren.", plan, ...code] };
    case "copii":
      return ro
        ? { subject: "De 1 Iunie: copiii să știe de unde vin", path: tree, button: "Deschide arborele",
            paragraphs: [hi, "Copiii întreabă „cine a fost bunicul bunicului?” și rar găsesc un răspuns. Arborele, cu poze și povești, le arată de unde vin.", "Arată-le arborele împreună și lasă-i să-ți spună ce vor să afle. Cele mai bune întrebări vin de la ei.", plan, ...code] }
        : { subject: "For Children’s Day: let children know where they come from", path: tree, button: "Open the tree",
            paragraphs: [hi, "Children ask “who was grandad’s grandad?” and rarely get an answer. The tree, with photos and stories, shows them where they come from.", "Look at the tree together and let them tell you what they want to find out. The best questions come from them.", plan, ...code] };
    case "vara-acasa":
      return ro
        ? { subject: "Vii acasă în vară? Ia arborele cu tine", path: tree, button: "Deschide arborele",
            paragraphs: [hi, "Vara e vremea drumului spre casă. La bunici, cu arborele pe telefon, e ușor: le arăți ce ai adunat și ei completează ce lipsește.", "Înregistrează-le glasul, fotografiază pozele vechi de pe perete și trece satele pe hartă. Sunt lucruri care nu se mai pot face de departe.", plan, ...code] }
        : { subject: "Going home this summer? Take the tree with you", path: tree, button: "Open the tree",
            paragraphs: [hi, "Summer is the time of the journey home. At your grandparents’, with the tree on your phone, it is easy: show them what you have gathered and they fill in what is missing.", "Record their voices, photograph the old pictures on the wall and put the villages on the map. These are things you cannot do from far away.", plan, ...code] };
    case "bunici":
      return ro
        ? { subject: "Glasul bunicilor, cât încă se poate", path: tree, button: "Deschide arborele",
            paragraphs: [hi, "1 Octombrie e ziua celor în vârstă. Cel mai frumos dar pentru ei, și pentru nepoți, e să le asculți povestea.", "Un minut înregistrat pe telefon, pus pe fișa bunicului sau a bunicii din arbore, rămâne pentru totdeauna în familie.", plan, ...code] }
        : { subject: "Your grandparents’ voices, while you still can", path: tree, button: "Open the tree",
            paragraphs: [hi, "1 October is the day of older people. The best gift for them, and for the grandchildren, is to listen to their story.", "One minute recorded on your phone, added to your grandparent’s profile in the tree, stays in the family for ever.", plan, ...code] };
    case "ziua-nationala":
      return ro
        ? { subject: "De 1 Decembrie: de unde vine neamul tău", path: tree, button: "Deschide arborele",
            paragraphs: [hi, "De Ziua Națională, o întrebare simplă: din ce sate vin bunicii și străbunicii tăi? Mulți au trecut prin vremuri grele, unii au plecat departe, alții s-au întors.", "Trece satele în arbore și le vezi pe hartă, cu drumul familiei de-a lungul anilor.", plan, ...code] }
        : { subject: "For Romania’s National Day: where your family comes from", path: tree, button: "Open the tree",
            paragraphs: [hi, "For Romania’s National Day, a simple question: which villages did your grandparents and great-grandparents come from? Many lived through hard times, some moved far away, others came back.", "Add the villages to your tree and see them on the map, with the family’s journey over the years.", plan, ...code] };
  }
}

/* ---------- Codul personal ---------- */

/**
 * Codul personal de reducere (același rând `conversion_offer` ca în zilele gratuite, unul pe om): dacă are unul nefolosit și
 * încă valabil, îl întoarce pe acela; dacă cel vechi a expirat nefolosit, îl înlocuiește cu unul nou (cod nou în Stripe);
 * dacă l-a folosit deja, nu mai primește altul. `stripe: false` (simulare, teste) scrie doar în baza de date.
 */
export async function refreshOffer(db: Db, userId: string, percent: number, expiresAt: Date, now: Date, o: { stripe: boolean; fetcher?: typeof fetch }) {
  const { newOfferCode, createStripePromo } = await import("./conversie");
  const [have] = await db.select().from(conversionOffer).where(eq(conversionOffer.userId, userId));
  if (have?.usedAt) return null;
  if (have && have.expiresAt > now) return { code: have.code, percent: have.percent, expiresAt: have.expiresAt };
  const code = newOfferCode();
  const promo = o.stripe ? await createStripePromo(code, percent, expiresAt, userId, o.fetcher) : null;
  if (have) {
    await db.update(conversionOffer).set({ code, percent, expiresAt, stripePromoId: promo, createdAt: now })
      .where(and(eq(conversionOffer.userId, userId), isNull(conversionOffer.usedAt)));
  } else {
    await db.insert(conversionOffer).values({ code, userId, percent, stripePromoId: promo, createdAt: now, expiresAt }).onConflictDoNothing();
  }
  return { code, percent, expiresAt };
}

/* ---------- Cine primește ce ---------- */

export type Kind = "memento" | "sezon" | "partener";
export type Planned = {
  userId: string; name: string; email: string; locale: string;
  kind: Kind; key: string; ref: string;
  /** procentul codului de pus (0 = fără cod) și până când ține */
  percent: number; codeUntil: Date | null;
  facts: Facts;
  offer?: PartnerOffer;
};

type Cand = {
  id: string; name: string | null; email: string; locale: string | null; created_at: string;
  conv_off: boolean; offers_on: boolean; persons: number; tree_id: string | null;
};

async function candidatesOf(db: Db): Promise<Cand[]> {
  return rows<Cand>(db, sql`
    with conv as (select distinct on (user_id) user_id, granted from consent where purpose = 'conversie' order by user_id, created_at desc),
         ofr as (select distinct on (user_id) user_id, granted from consent where purpose = 'oferte' order by user_id, created_at desc)
    select u.id, u.name, u.email, u.locale, u.created_at,
      coalesce(conv.granted = false, false) as conv_off,
      coalesce(ofr.granted, false) as offers_on,
      (select count(*) from person p join tree t on t.id = p.tree_id where t.owner_id = u.id) as persons,
      (select t.id from tree t where t.owner_id = u.id order by (select count(*) from person p where p.tree_id = t.id) desc, t.id limit 1) as tree_id
    from "user" u left join conv on conv.user_id = u.id left join ofr on ofr.user_id = u.id
    where ${realAccountSql("u")} and u.email not like '%@proba.carteaneamului.ro'
    order by u.created_at`);
}

/** Mementoul de trimis: cel mai târziu pas ajuns și pornit, dacă n-a plecat încă (cele de dinainte nu se mai trimit). */
export function pickMemento(daysSinceTrial: number, enabled: readonly number[], sent: ReadonlySet<number>): MementoDay | null {
  let pick: MementoDay | null = null;
  for (const d of MEMENTO_DAYS) if (daysSinceTrial >= d) pick = d;
  return pick != null && enabled.includes(pick) && !sent.has(pick) ? pick : null;
}

const dayKey = (d: Date) => d.toISOString().slice(0, 10);

/** Ce ar pleca azi, fără să trimită nimic (previzualizarea din Admin și trimiterea). */
export async function planCampaigns(db: Db, now = new Date(), s?: CampaignSettings): Promise<{ planned: Planned[]; observed: number; waiting: number; settings: CampaignSettings }> {
  const settings = s ?? (await campaignSettings(db));
  const people = await candidatesOf(db);
  if (!people.length) return { planned: [], observed: 0, waiting: 0, settings };
  const since = new Date(now.getTime() - 20 * 3_600_000).toISOString();
  const gapSince = new Date(now.getTime() - settings.gapDays * DAY).toISOString();
  const [marks, busy, ps, plans] = await Promise.all([
    rows<{ ref: string; at: string }>(db, sql`select ref, at from automation_mark where automation = ${AUTO_KEY}`),
    rows<{ id: string }>(db, sql`
      select user_id as id from conversion_mail where sent_at > ${since}
      union select split_part(ref, ':', 1) from automation_mark where at > ${since} and automation in ('bun-venit','crm-reactivare','aproape-plata','surse-publice','mesaje-activitate',${AUTO_KEY})`),
    planSettings(db), accountPlans(db),
  ]);
  const busyIds = new Set(busy.map((b) => b.id));
  const sentKeys = new Map<string, Set<string>>(), recent = new Set<string>();
  for (const m of marks) {
    const [uid, kind, key] = m.ref.split(":");
    if (!sentKeys.has(uid)) sentKeys.set(uid, new Set());
    sentKeys.get(uid)!.add(`${kind}:${key}`);
    if (new Date(m.at) > new Date(gapSince)) recent.add(uid);
  }
  const seasons = activeSeasons(now).filter((x) => settings.sezon[x.season]?.on);
  const today = dayKey(now);
  const offers = settings.offers.filter((o) => o.on && o.start <= today && today <= o.end);
  const planned: Planned[] = [];
  let waiting = 0;
  for (const u of people) {
    const locale = u.locale ?? "ro";
    const ap = plans.get(u.id);
    const access = accessFor({ createdAt: new Date(u.created_at), plan: ap?.plan ?? null, paidUntil: ap?.paidUntil ? new Date(ap.paidUntil) : null, tier: ap?.tier,
      keepUntil: ap?.keepUntil ? new Date(ap.keepUntil) : null }, ps, now);
    const sent = sentKeys.get(u.id) ?? new Set<string>();
    const base = { userId: u.id, name: u.name ?? "", email: u.email, locale };
    const facts: Facts = { persons: n(u.persons), treeId: u.tree_id };
    const options: Planned[] = [];

    // 1–2. Doar cei fără plan acum, după șirul de conversie, și care nu s-au dezabonat de la emailurile despre cont.
    if (access.kind === "expirat" && !u.conv_off) {
      const daysSince = Math.floor((now.getTime() - access.since.getTime()) / DAY);
      const neverPaid = !ap?.paidUntil && ap?.plan !== "familie";
      if (daysSince >= settings.afterTrialDays) {
        for (const x of seasons) {
          const key = `${x.season}-${x.year}`;
          if (sent.has(`sezon:${key}`)) continue;
          const pct = settings.sezon[x.season]?.percent ?? 0;
          options.push({ ...base, kind: "sezon", key, ref: `${u.id}:sezon:${key}`, percent: neverPaid ? pct : 0, codeUntil: pct ? plusDays(x.end, 1) : null, facts });
        }
        if (neverPaid) {
          const sentM = new Set([...sent].filter((k) => k.startsWith("memento:")).map((k) => Number(k.split(":")[1])));
          const d = pickMemento(daysSince, settings.memento.on, sentM);
          if (d) {
            const pct = settings.memento.code.includes(d) ? settings.memento.percent : 0;
            options.push({ ...base, kind: "memento", key: String(d), ref: `${u.id}:memento:${d}`, percent: pct, codeUntil: pct ? new Date(now.getTime() + settings.memento.hours * 3_600_000) : null, facts });
          }
        }
      }
    }
    // 3. Ofertele partenerilor: doar cu acordul separat, oricine (plătitor sau nu).
    if (u.offers_on) for (const o of offers) {
      if (sent.has(`partener:${o.id}`) || (o.lang === "ro" && locale !== "ro")) continue;
      options.push({ ...base, kind: "partener", key: o.id, ref: `${u.id}:partener:${o.id}`, percent: 0, codeUntil: null, facts, offer: o });
    }
    if (!options.length) continue;
    if (busyIds.has(u.id) || recent.has(u.id)) { waiting++; continue; }
    // Una singură azi: sezonul cu cod, apoi mementoul, apoi sezonul fără cod, apoi oferta partenerului.
    const rank = (p: Planned) => p.kind === "sezon" && p.percent ? 0 : p.kind === "memento" ? 1 : p.kind === "sezon" ? 2 : 3;
    const pick = options.sort((a, b) => rank(a) - rank(b))[0];
    if (pick.kind === "sezon" && pick.key.startsWith("boboteaza")) pick.facts = { ...pick.facts, ions: await ionsIn(db, u.tree_id) };
    planned.push(pick);
  }
  return { planned, observed: people.length, waiting, settings };
}

async function ionsIn(db: Db, treeId: string | null): Promise<number> {
  if (!treeId) return 0;
  const [r] = await rows<{ c: number }>(db, sql`select count(*) as c from person where tree_id = ${treeId}
    and lower(given_name) ~ '^(ion|ioan|ioana|ionel|ionela|ionuț|ionut|ionică|ionica|nelu)( |-|$)'`);
  return n(r?.c);
}

/* ---------- Trimiterea ---------- */

export type Mailer = (m: { to: string; subject: string; html: string; text: string; tag: string; idempotencyKey?: string; headers?: Record<string, string>; marketing?: boolean }) => Promise<{ ok?: boolean; skipped?: boolean }>;
const defaultMailer: Mailer = async (m) => {
  const r = await (await import("./email")).sendEmail(m);
  return "skipped" in r ? { skipped: true } : { ok: r.ok };
};

const priceLabel = (ps: PlanSettings, locale: string, percent = 0) => {
  const ro = locale === "ro";
  const v = ro ? ps.priceLei : ps.priceEur;
  const x = Math.round(v * (100 - percent)) / 100;
  const s = new Intl.NumberFormat(ro ? "ro-RO" : "en-GB", { minimumFractionDigits: Number.isInteger(x) ? 0 : 2, maximumFractionDigits: 2 }).format(x);
  return ro ? `${s} lei` : `€${s}`;
};

/** Textul (subiect, paragrafe, buton) al unui email planificat, cu codul dat (sau fără). */
export function mailFor(p: Planned, ps: PlanSettings, code: { code: string; percent: number; expiresAt: Date } | null): Mail {
  const c: CodeInfo = code ? { code: code.code, percent: code.percent, until: code.expiresAt, before: priceLabel(ps, p.locale), after: priceLabel(ps, p.locale, code.percent) } : null;
  const price = priceLabel(ps, p.locale);
  if (p.kind === "memento") return mementoMail(Number(p.key) as MementoDay, p.locale, p.name, p.facts, price, c);
  if (p.kind === "sezon") return seasonMail(p.key.replace(/-\d{4}$/, "") as Season, p.locale, p.name, p.facts, price, c);
  const o = p.offer!;
  const ro = p.locale === "ro";
  const first = p.name.trim().split(/\s+/)[0] || p.name;
  return { subject: o.subject, path: o.url, button: o.button,
    paragraphs: [ro ? `Bună, ${first}!` : `Hello ${first},`, ...o.body.split(/\n\s*\n/).map((x) => x.replace(/\s+/g, " ").trim()).filter(Boolean)] };
}

export type BuiltMail = { subject: string; html: string; text: string; headers: Record<string, string>; tag: string };

export async function buildMail(p: Planned, ps: PlanSettings, code: { code: string; percent: number; expiresAt: Date } | null, site: string): Promise<BuiltMail> {
  const { footerFor, renderMail } = await import("./emailuri");
  const { unsubUrl, unsubPostUrl } = await import("./conversie");
  const { isLocale } = await import("@/i18n/locales");
  const ro = p.locale === "ro";
  const m = mailFor(p, ps, code);
  const campaign = `${p.kind}-${p.key}`;
  const href = p.kind === "partener"
    ? m.path
    : `${site}${m.path}${m.path.includes("?") ? "&" : "?"}utm_source=email&utm_medium=email&utm_campaign=${encodeURIComponent(campaign)}`;
  const partner = p.kind === "partener";
  const unsub = partner ? `${site}/dezabonare?l=oferte&u=${encodeURIComponent(p.userId)}&t=${offersUnsubToken(p.userId)}` : unsubUrl(site, p.userId);
  const unsubPost = partner ? `${site}/api/vesti/dezabonare?l=oferte&u=${encodeURIComponent(p.userId)}&t=${offersUnsubToken(p.userId)}` : unsubPostUrl(site, p.userId);
  const note = partner
    ? (ro ? `Oferta e de la ${p.offer!.partner}, partenerul nostru, și ți-o trimitem noi: partenerul nu primește adresa ta. O primești pentru că ai ales oferte de la parteneri în „Datele mele”.`
          : `This offer is from ${p.offer!.partner}, our partner, and we send it ourselves: the partner does not get your address. You receive it because you chose partner offers in “My data”.`)
    : (ro ? "Primești acest email pentru că ai cont pe Cartea Neamului. Contul și arborele rămân; nu ștergem nimic." : "You receive this email because you have an account with us. Your account and tree stay; we don’t delete anything.");
  const { html, text } = renderMail([
    ...m.paragraphs.map((x) => ({ p: x })),
    { button: m.button, href },
    { note, link: partner ? (ro ? "Nu mai vreau oferte de la parteneri" : "No more partner offers") : (ro ? "Dezabonează-te dintr-un clic" : "Unsubscribe in one click"), href: unsub },
  ], await footerFor(isLocale(p.locale) ? p.locale : "ro"));
  return { subject: m.subject, html, text, tag: `campanie-${campaign}`,
    headers: { "List-Unsubscribe": `<${unsubPost}>`, "List-Unsubscribe-Post": "List-Unsubscribe=One-Click" } };
}

export type CampaignRun = { observed: number; due: number; waiting: number; sent: number; skipped: number; failed: number; byKey: Record<string, number> };

/** Trimite ce e de trimis azi (cel mult limita pe zi). Fără emailuri reale în teste (mailer dat de test, `stripe: false`). */
export async function runCampaigns(db: Db, o: { now?: Date; mailer?: Mailer; siteUrl?: string; stripe?: boolean } = {}): Promise<CampaignRun> {
  const now = o.now ?? new Date();
  const site = o.siteUrl ?? (await import("./site-url")).SITE_URL;
  const mailer = o.mailer ?? defaultMailer;
  // Codurile: în Stripe când cheia e pusă; `stripe: false` (teste, simulare) doar în baza de date; fără cheie, fără cod.
  const codes = o.stripe === false ? "db" : (await import("./plati")).stripeReady() ? "stripe" : "none";
  const ps = await planSettings(db);
  const { planned, observed, waiting, settings } = await planCampaigns(db, now);
  const out: CampaignRun = { observed, due: planned.length, waiting, sent: 0, skipped: 0, failed: 0, byKey: {} };
  for (const p of planned) {
    if (out.sent >= settings.dailyLimit) break;
    let code: { code: string; percent: number; expiresAt: Date } | null = null;
    if (p.percent > 0 && p.codeUntil && codes !== "none") {
      // Dacă Stripe nu face codul, emailul pleacă oricum, fără el.
      try { code = await refreshOffer(db, p.userId, p.percent, p.codeUntil, now, { stripe: codes === "stripe" }); } catch (e) { console.error("[campanii] cod", e instanceof Error ? e.message : e); code = null; }
    }
    const mail = await buildMail(p, ps, code, site);
    const r = await mailer({ to: p.email, subject: mail.subject, html: mail.html, text: mail.text, tag: mail.tag, marketing: true, idempotencyKey: `campanie-${p.ref}`, headers: mail.headers });
    if (r.ok) {
      await db.insert(automationMark).values({ automation: AUTO_KEY, ref: p.ref, at: now }).onConflictDoNothing();
      out.sent++;
      const k = `${p.kind}:${p.key}`;
      out.byKey[k] = (out.byKey[k] ?? 0) + 1;
    } else if (r.skipped) out.skipped++;
    else out.failed++;
  }
  return out;
}

/** Câte au plecat pe fiecare campanie (pentru Admin): „memento:60”, „sezon:craciun-2026”, „partener:<id>”. */
export async function campaignStats(db: Db) {
  const r = await rows<{ k: string; c: number; last: string }>(db, sql`
    select split_part(ref, ':', 2) || ':' || split_part(ref, ':', 3) as k, count(*) as c, max(at) as last
    from automation_mark where automation = ${AUTO_KEY} group by 1 order by 1`);
  return r.map((x) => ({ key: x.k, count: n(x.c), last: x.last ? new Date(x.last).toISOString() : null }));
}

/** Câți au acordul pentru ofertele partenerilor (pentru Admin). */
export async function offersConsentCount(db: Db): Promise<number> {
  const [r] = await rows<{ c: number }>(db, sql`
    with ofr as (select distinct on (user_id) user_id, granted from consent where purpose = 'oferte' order by user_id, created_at desc)
    select count(*) as c from ofr join "user" u on u.id = ofr.user_id where ofr.granted and ${realAccountSql("u")}`);
  return n(r?.c);
}
