import Link from "next/link";
import { notFound } from "next/navigation";
import { after } from "next/server";
import { eq } from "drizzle-orm";
import type { ReactNode } from "react";
import { db } from "@/db";
import { tree } from "@/db/schema";
import { can, requireUser, roleIn } from "@/lib/access";
import { ensureSchema } from "@/lib/bootstrap";
import {
  STEPS, generatie, goluri, intrebariInterviu, isFocus, isStep, loculSpitei, numeleSpitei, parte, peCineSaIntrebe, stramosi,
  type Drum, type Focus, type Om, type Step,
} from "@/lib/asistent";
import { oameniDinArbore, pisteDinArbore, salveazaSesiune, sesiune } from "@/lib/asistent-db";
import { sugestii } from "@/lib/asistent-piste";
import { recomanda } from "@/lib/surse-publice";
import { surse } from "@/lib/surse-publice-db";
import { personsLeft } from "@/lib/plata";
import { PasulPatru, PasulTrei } from "@/components/asistent/AsistentPiste";
import { contextLoc, explicaNume, noteazaNumeCerute, type ExplicatieNume } from "@/lib/asistent-nume";
import { birthOrigins } from "@/lib/origins";
import { getEntry } from "@/lib/continut/colectii";
import { getLocale, getT } from "@/i18n/server";
import PrintButton from "@/components/PrintButton";
import { userAccess } from "@/lib/plata";
import { tierOf } from "@/lib/plans";

export const dynamic = "force-dynamic";
const UUID = /^[0-9a-f-]{36}$/i;

type T = Awaited<ReturnType<typeof getT<"Asistent">>>;

/**
 * Asistentul de creare a arborelui (Daniel, 03.12.2026), Etapa 1: pagina cu 4 pași, deocamdată doar pentru administratori.
 * Pasul 1 (golurile și foaia de interviu) și pasul 2 (numele și locul) sunt gata; 3 și 4 vin în Etapa 2.
 * Totul vine din arbore și din conținutul verificat al site-ului (src/lib/asistent.ts, src/lib/asistent-nume.ts), fără AI.
 * Pasul și spița se țin minte pe om și arbore (asistent_sesiune): fără `?pas=`, omul se întoarce unde a rămas.
 */
export default async function AsistentPage({ params, searchParams }: {
  params: Promise<{ id: string }>; searchParams: Promise<{ pas?: string; spita?: string; eu?: string; eroare?: string; pista?: string; msg?: string; ancora?: string; leg?: string; adaugat?: string }>;
}) {
  const { id } = await params;
  const sp = await searchParams;
  if (!UUID.test(id)) notFound();
  const me = await requireUser(`/arbore/${id}/asistent`);
  await ensureSchema();
  const role = await roleIn(db, id, me.id);
  if (!role) notFound();
  const [tr] = await db.select({ name: tree.name }).from(tree).where(eq(tree.id, id));
  if (!tr) notFound();
  const t = await getT("Asistent");
  const locale = await getLocale();
  const base = `/arbore/${id}`;
  const canEdit = can(role, "contributor");

  const { oameni, legaturi, claimed } = await oameniDinArbore(db, id);
  const euId = sp.eu && oameni.has(sp.eu) ? sp.eu : claimed.get(me.id);
  const saved = await sesiune(db, me.id, id);
  const step: Step = isStep(sp.pas) ? (Number(sp.pas) as Step) : saved?.step ?? 1;
  const focus: Focus = isFocus(sp.spita) ? sp.spita : saved?.focus ?? "tata";
  if (!saved || saved.step !== step || saved.focus !== focus) {
    after(() => salveazaSesiune(db, me.id, id, { step, focus }).catch((e) => console.error("asistent: sesiunea", e)));
  }
  const href = (s: Step, f: Focus = focus) => `${base}/asistent?pas=${s}&spita=${f}${sp.eu ? `&eu=${sp.eu}` : ""}`;
  const name = (o: Om) => [o.givenName, o.surname].filter(Boolean).join(" ") || "—";
  const rel = (d: Drum, _o?: Om | null) => relLabel(t, d);

  let body: ReactNode;
  if (!euId) {
    // Omul nu e încă „el însuși” în arbore: îl lăsăm să se aleagă (doar pentru asistent, fără să schimbe arborele).
    const list = [...oameni.values()].filter((o) => !o.placeholder).sort((a, b) => (b.birthYear ?? 0) - (a.birthYear ?? 0));
    body = (
      <section className="card">
        <h3>{t("who.title")}</h3>
        <p className="muted">{t("who.text")}</p>
        <ul className="asistent-who">
          {list.map((o) => <li key={o.id}><Link href={`${base}/asistent?pas=${step}&spita=${focus}&eu=${o.id}`}>{name(o)}</Link>{o.birthYear ? <span className="muted"> · {o.birthYear}</span> : null}</li>)}
        </ul>
      </section>
    );
  } else {
    const st = stramosi(euId, legaturi, oameni);
    if (step === 1) {
      const gs = goluri(euId, legaturi, oameni);
      const qs = intrebariInterviu(gs);
      // Foaia de interviu ca PDF: în planurile Familie și Premium (Daniel, 03.12.2026); întrebările rămân pe ecran pentru toți.
      const { access } = await userAccess(db, me.id);
      const tier = tierOf(access);
      const pdfOk = access.kind === "deschis" || access.kind === "mereu" || tier === "familie" || tier === "premium";
      const all = [...oameni.values()];
      const who = peCineSaIntrebe(euId, null, all, st);
      const missing = (keys: ("an" | "loc" | "numeFata")[]) => t("s1.missingList", { list: new Intl.ListFormat(locale, { type: "conjunction" }).format(keys.map((k) => t(`s1.missing.${k}`))) });
      const byGen = [0, 1, 2, 3].map((g) => gs.filter((x) => generatie(x.drum) === g));
      body = (
        <>
          <section className="card">
            <h3>{t("steps.s1")}</h3>
            <p className="muted">{gs.length ? t("s1.text") : t("s1.done")}</p>
            {byGen.map((list, g) => list.length > 0 && (
              <div key={g} className="asistent-gen">
                <div className="section-label">{t(`gen.g${g}` as "gen.g0")}</div>
                <ul className="asistent-gaps">
                  {list.map((x) => x.kind === "date" ? (
                    <li key={`d-${x.om.id}`}>
                      <b>{name(x.om)}</b> <span className="muted">({rel(x.drum, x.om)})</span>
                      <div className="muted">{missing(x.lipsuri)}</div>
                      <div className="actions">
                        {canEdit && <Link className="btn small" href={`${base}/persoana/${x.om.id}`}>{t("s1.complete")}</Link>}
                        <a className="btn small" href="#interviu">{t("s1.ask")}</a>
                      </div>
                    </li>
                  ) : (
                    <li key={`p-${x.drum}`}>
                      {t("s1.noParent", { sex: x.sex, name: name(x.copil), rel: rel(x.drum.slice(0, -1), x.copil) })}
                      <div className="actions">
                        {canEdit && <Link className="btn small" href={`${base}/persoana/${(x.placeholder ?? x.copil).id}`}>{t("s1.complete")}</Link>}
                        <a className="btn small" href="#interviu">{t("s1.ask")}</a>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </section>
          <section className="card asistent-interviu" id="interviu">
            <h3>{t("interview.title")}</h3>
            <p className="muted">{t("interview.text")}</p>
            <p>{who ? t.rich("s1.askWho", { name: name(who), b: (c) => <b>{c}</b> }) : t("s1.askNobody")}</p>
            <ol>
              {qs.map((q, i) => (
                <li key={i}>{q.key === "parinte"
                  ? t("interview.q.parinte", { sex: q.sex!, name: name(q.copil!), rel: rel(q.drum.slice(0, -1), q.copil) })
                  : t(`interview.q.${q.key}`, { name: name(q.om!), rel: rel(q.drum, q.om) })}</li>
              ))}
              <li>{t("interview.general.g1")}</li>
              <li>{t("interview.general.g2")}</li>
              <li>{t("interview.general.g3")}</li>
            </ol>
            <p className="muted">{t("interview.tip")}</p>
            <p className="muted no-print">{pdfOk ? t("interview.pdfHint") : t("interview.pdfPlan")}</p>
            <div className="actions no-print">
              {pdfOk ? <PrintButton label={t("interview.pdf")} /> : <Link className="btn" href="/plata?plan=familie">{t("interview.pdfUpgrade")}</Link>}
              {who && canEdit && <Link className="btn small" href={`${base}/persoana/${who.id}/la-bunici`}>{t("interview.record", { name: who.givenName || name(who) })}</Link>}
            </div>
          </section>
        </>
      );
    } else if (step === 2) {
      const { spita, prinCasatorie } = numeleSpitei(st, focus);
      const explicatii = spita.map(explicaNume);
      const prin = prinCasatorie.map(explicaNume);
      const negasite = [...explicatii, ...prin].filter((e) => e.kind !== "gasit").map((e) => e.name);
      if (negasite.length) after(() => noteazaNumeCerute(db, negasite).catch((e) => console.error("asistent: nume cerute", e)));
      const loc = loculSpitei(st, focus);
      const origins = loc ? await birthOrigins(db, id) : {};
      const origin = loc ? origins[loc.om.id] : undefined;
      const ctx = origin?.county ? contextLoc(origin.county) : null;
      const guides = (ctx?.guides ?? []).map((g) => getEntry("ghid", g)).filter((g) => !!g);
      body = (
        <>
          <section className="card">
            <h3>{t("steps.s2")}</h3>
            <p className="muted">{t("s2.text")}</p>
            <div className="section-label">{t("s2.focus")}</div>
            <div className="chips">
              <Link className={`chip${focus === "tata" ? " on" : ""}`} href={href(2, "tata")}>{t("s2.focusTata")}</Link>{" "}
              <Link className={`chip${focus === "mama" ? " on" : ""}`} href={href(2, "mama")}>{t("s2.focusMama")}</Link>
            </div>
            <p className="muted">{t("s2.spitaNote")}</p>
            {locale !== "ro" && <p className="muted">{t("s2.roOnly")}</p>}
          </section>
          {spita.length === 0 && <section className="card"><p>{t("s2.noNames")}</p></section>}
          {explicatii.length > 0 && <div className="section-label">{t("s2.names")}</div>}
          {explicatii.map((e) => <NumeCard key={e.name} e={e} t={t} />)}
          {prin.length > 0 && <div className="section-label">{t("s2.married")}</div>}
          {prin.map((e) => <NumeCard key={e.name} e={e} t={t} />)}
          <section className="card">
            <h3>{t("place.title")}</h3>
            {!loc && <p>{t("place.noPlace")}</p>}
            {loc && <p>{t("place.from", { name: name(loc.om), rel: rel(loc.drum, loc.om), place: loc.om.birthPlace ?? "" })}</p>}
            {loc && !origin && <p className="muted">{t("place.unresolved", { place: loc.om.birthPlace ?? "" })}</p>}
            {origin?.area === "lume" && <p className="muted">{t("place.abroad")}</p>}
            {ctx && (
              <>
                <p>{t("place.region", { regions: ctx.regions.map((r) => r.name).join(", ") })} <Link href={ctx.path}>{t("place.county", { county: ctx.county.name })}</Link></p>
                <div className="section-label">{t("place.records")}</div>
                {ctx.civil.map((c) => <p key={c}>{c}</p>)}
                <ul>{ctx.tips.map((x) => <li key={x}>{em(x)}</li>)}</ul>
              </>
            )}
            <p className="asistent-expect">{t("place.expectations")}</p>
            <div className="actions">
              <Link className="btn" href="/surse-publice">{t("place.sources")}</Link>
            </div>
            {guides.length > 0 && (
              <>
                <div className="section-label">{t("place.guides")}</div>
                <ul>{guides.map((g) => <li key={g!.path}><Link href={g!.path}>{g!.title}</Link></li>)}</ul>
              </>
            )}
          </section>
        </>
      );
    } else {
      // Pașii 3 și 4 (Etapa 2): pistele familiei și ciornele, din tabelul `pista`.
      const piste = await pisteDinArbore(db, id);
      const err = { code: sp.eroare, pista: sp.pista, msg: sp.msg };
      const common = { t, treeId: id, canEdit, base, locale, name, rel: (d: Drum) => relLabel(t, d), piste, oameni, err };
      if (step === 3) {
        const urmarite = new Set(piste.map((p) => p.rule).filter((r): r is string => !!r));
        const loc = loculSpitei(st, focus);
        const origin = loc ? (await birthOrigins(db, id))[loc.om.id] : undefined;
        const surseLoc = origin ? recomanda(await surse(db), origin, 3).map((x) => ({ id: x.id, nume: x.nume, url: x.url })) : [];
        body = <PasulTrei {...common} sugestii={sugestii(goluri(euId, legaturi, oameni), urmarite)} surse={surseLoc}
          numeSpita={numeleSpitei(st, focus).spita.join(", ")} loc={loc?.om.birthPlace ?? null} />;
      } else {
        const ancore = st.filter((x) => !x.om.placeholder).map((x) => ({ id: x.om.id, label: `${name(x.om)} (${relLabel(t, x.drum)})` }));
        const room = await personsLeft(db, id, me.id);
        body = <PasulPatru {...common} ancore={ancore} prefill={{ anchor: sp.ancora, kind: sp.leg }} room={room} adaugat={sp.adaugat} />;
      }
    }
  }

  return (
    <div className="welcome asistent">
      <section className="card welcome-hero">
        <div className="section-label" style={{ marginTop: 0 }}>{t("label")} · {tr.name}</div>
        <h2>{t("title")}</h2>
        <p>{t("intro")}</p>
      </section>
      <nav className="asistent-steps no-print" aria-label={t("label")}>
        <ol>
          {STEPS.map((s) => (
            <li key={s}><Link href={href(s)} aria-current={s === step ? "step" : undefined} className={s === step ? "on" : ""}>
              <span className="asistent-n">{s}</span> {t(`steps.s${s}` as "steps.s1")}
            </Link></li>
          ))}
        </ol>
        <p className="muted">{t("stepOf", { n: step, total: STEPS.length })}</p>
      </nav>
      {body}
      <div className="actions no-print">
        {step > 1 && <Link className="btn" href={href((step - 1) as Step)}>{t("back")}</Link>}
        {step < 4 && <Link className="btn primary" href={href((step + 1) as Step)}>{t("next")}</Link>}
        <Link className="btn" href={base}>{t("seeTree")}</Link>
      </div>
    </div>
  );
}

/** Cum se numește ruda după drum: „tatăl tău”, „bunica dinspre mamă”, „străbunicul dinspre tată”. */
function relLabel(t: T, d: Drum) {
  if (d === "") return t("rel.eu");
  if (d.length <= 2) return t(`rel.${d}` as "rel.f");
  return t("rel.s3", { sex: d.endsWith("f") ? "M" : "F", side: parte(d) ?? "tata" });
}

/** Cursivele din textele scrise de mână (*Achim*). */
function em(s: string) {
  return s.split(/(\*[^*]+\*)/g).map((part, i) => (part.startsWith("*") && part.endsWith("*") && part.length > 2 ? <i key={i}>{part.slice(1, -1)}</i> : part));
}

/** Cardul unui nume: explicația din lista verificată, o terminație „orientativ” sau cinstit „nu avem încă”. */
function NumeCard({ e, t }: { e: ExplicatieNume; t: T }) {
  if (e.kind === "gasit") {
    const x = e.text;
    return (
      <section className="card asistent-nume">
        <h3>{e.entry.name} <span className="chip ok">{t("s2.verified")}</span></h3>
        <p>{em(x.origin)}</p>
        <p className="muted">{x.kindText}</p>
        {e.entry.variants.length > 0 && <p className="muted">{t("s2.variants", { list: e.entry.variants.join(", ") })}</p>}
        <p className="muted">{x.where}</p>
        <div className="section-label">{t("s2.tips")}</div>
        <ul>{x.tips.slice(0, 3).map((tip) => <li key={tip}>{em(tip)}</li>)}</ul>
        <p className="muted">{t("s2.sameName")}</p>
        <div className="actions"><Link className="btn" href={`/nume/${e.entry.slug}`}>{t("s2.namePage", { name: e.entry.name })}</Link></div>
      </section>
    );
  }
  return (
    <section className="card asistent-nume">
      <h3>{e.name}{e.kind === "sufix" && <> <span className="chip priv">{t("s2.orientativ")}</span></>}</h3>
      {e.kind === "sufix" && <p>{t(`s2.suffix.${e.sufix}`)}</p>}
      <p className="muted">{t("s2.unknown", { name: e.name })}</p>
    </section>
  );
}

