import Link from "next/link";
import type { getT } from "@/i18n/server";
import type { Drum, Om } from "@/lib/asistent";
import { LEGATURI, Propusa, ordine, seAdauga, type Stare, type Sugestie } from "@/lib/asistent-piste";
import type { PistaRow } from "@/lib/asistent-db";
import { adaugaCiorna, adaugaInArbore, adaugaNota, confirmaDocument, confirmaFamilie, nuSePotriveste, redeschide, urmaresteSugestie } from "@/app/asistent-actions";

type T = Awaited<ReturnType<typeof getT<"Asistent">>>;
const STARE_KEY: Record<Stare, "deVerificat" | "confirmatFamilie" | "confirmatDocument" | "nuSePotriveste"> = {
  "de-verificat": "deVerificat", "confirmat-familie": "confirmatFamilie", "confirmat-document": "confirmatDocument", "nu-se-potriveste": "nuSePotriveste",
};
const CHIP: Record<Stare, string> = { "de-verificat": "chip priv", "confirmat-familie": "chip ok", "confirmat-document": "chip ok", "nu-se-potriveste": "chip" };
const stareOf = (s: string): Stare => (s in STARE_KEY ? (s as Stare) : "de-verificat");

export type SursaPropusa = { id: string; nume: string; url: string };

type Common = {
  t: T; treeId: string; canEdit: boolean; base: string; locale: string;
  name: (o: Om) => string; rel: (d: Drum) => string;
  piste: PistaRow[]; oameni: Map<string, Om>;
  err?: { code?: string; pista?: string; msg?: string };
};

/** Starea unei piste și butoanele care o schimbă; confirmarea cere dovada. */
function Stari({ p, t, treeId, canEdit, pas, err }: { p: PistaRow; t: T; treeId: string; canEdit: boolean; pas: 3 | 4; err?: Common["err"] }) {
  const st = stareOf(p.status);
  return (
    <>
      <span className={CHIP[st]}>{t(`piste.status.${STARE_KEY[st]}`)}</span>
      {p.dovada && st !== "de-verificat" && <div className="muted">{t("piste.evidence", { text: p.dovada })}</div>}
      {canEdit && (
        st === "de-verificat" ? (
          <details className="asistent-confirm" open={err?.code === "dovada" && err.pista === p.id}>
            <summary>{t("piste.confirmFamily")} · {t("piste.confirmDoc")} · {t("piste.notMatch")}</summary>
            <form action={confirmaFamilie}>
              <input type="hidden" name="treeId" value={treeId} /><input type="hidden" name="id" value={p.id} /><input type="hidden" name="pas" value={pas} />
              <label>{t("piste.evidenceLabel")}<input name="dovada" maxLength={500} /></label>
              {err?.code === "dovada" && err.pista === p.id && <p className="error" role="alert">{t("piste.evidenceNeeded")}</p>}
              <div className="actions">
                <button className="btn small">{t("piste.confirmFamily")}</button>
                <button className="btn small" formAction={confirmaDocument}>{t("piste.confirmDoc")}</button>
                <button className="btn small" formAction={nuSePotriveste} formNoValidate>{t("piste.notMatch")}</button>
              </div>
            </form>
          </details>
        ) : (
          <form action={redeschide} className="asistent-inline">
            <input type="hidden" name="treeId" value={treeId} /><input type="hidden" name="id" value={p.id} /><input type="hidden" name="pas" value={pas} />
            <button className="btn small">{t("piste.reopen")}</button>
          </form>
        )
      )}
    </>
  );
}

/** Pasul 3: sugestiile din arbore (nesalvate), pistele familiei și „Am auzit ceva”. */
export function PasulTrei(props: Common & { sugestii: Sugestie[]; surse: SursaPropusa[]; numeSpita: string; loc: string | null }) {
  const { t, treeId, canEdit, base, name, rel, piste, sugestii, surse, numeSpita, loc, err, locale } = props;
  const list = (xs: string[]) => new Intl.ListFormat(locale, { type: "conjunction" }).format(xs);
  const urmarite = new Set(piste.map((p) => p.rule).filter(Boolean));
  const proprii = ordine(piste.filter((p) => p.kind !== "persoana"));
  const follow = (rule: string, text: string, kind: "intrebare" | "sursa", personId?: string) => canEdit && (
    <form action={urmaresteSugestie} className="asistent-inline">
      <input type="hidden" name="treeId" value={treeId} /><input type="hidden" name="rule" value={rule} />
      <input type="hidden" name="text" value={text} /><input type="hidden" name="kind" value={kind} />
      {personId && <input type="hidden" name="personId" value={personId} />}
      <button className="btn small">{t("piste.follow")}</button>
    </form>
  );
  const sursaRows = surse.filter((s) => !urmarite.has(`sursa:${s.id}`));
  return (
    <>
      <section className="card">
        <h3>{t("steps.s3")}</h3>
        <p className="muted">{t("piste.text")}</p>
        {(sugestii.length > 0 || sursaRows.length > 0) && <div className="section-label">{t("piste.suggestions")}</div>}
        <ul className="asistent-gaps">
          {sugestii.map((s) => {
            const text = s.kind === "parinte"
              ? t("piste.sugParent", { kind: s.legatura, name: name(s.copil), rel: rel(s.drum.slice(0, -1)) })
              : t("piste.sugDate", { list: list(s.lipsuri.map((k) => t(`s1.missing.${k}`))), name: name(s.om), rel: rel(s.drum) });
            const pid = s.kind === "parinte" ? s.copil.id : s.om.id;
            return (
              <li key={s.rule}>
                <span className="chip priv">{t("piste.status.deVerificat")}</span> {text}
                <div className="actions">
                  {follow(s.rule, text, "intrebare", pid)}
                  {canEdit && s.kind === "parinte" && (
                    <Link className="btn small" href={`${base}/asistent?pas=4&ancora=${s.copil.id}&leg=${s.legatura === "mother" ? "mother" : "father"}#ciorna`}>{t("piste.found")}</Link>
                  )}
                </div>
              </li>
            );
          })}
          {sursaRows.map((s) => {
            const text = t("piste.sugSource", { source: s.nume, names: numeSpita, place: loc ?? "" });
            return (
              <li key={s.id}>
                <span className="chip priv">{t("piste.status.deVerificat")}</span> {text}
                <div className="actions">
                  <a className="btn small" href={s.url} target="_blank" rel="noopener noreferrer">{t("piste.openSource")}</a>
                  {follow(`sursa:${s.id}`, text, "sursa")}
                </div>
              </li>
            );
          })}
        </ul>
      </section>
      <section className="card">
        <h3>{t("piste.mine")}</h3>
        {!canEdit && <p className="muted">{t("piste.readOnly")}</p>}
        {proprii.length === 0 ? <p className="muted">{t("piste.none")}</p> : (
          <ul className="asistent-gaps">
            {proprii.map((p) => (
              <li key={p.id}>
                <div>{p.text}</div>
                <Stari p={p} t={t} treeId={treeId} canEdit={canEdit} pas={3} err={err} />
              </li>
            ))}
          </ul>
        )}
        {canEdit && (
          <form action={adaugaNota} className="asistent-form">
            <input type="hidden" name="treeId" value={treeId} />
            <label>{t("piste.noteTitle")}<textarea name="text" rows={2} maxLength={500} required placeholder={t("piste.noteLabel")} /></label>
            <div className="actions"><button className="btn">{t("piste.add")}</button></div>
          </form>
        )}
      </section>
    </>
  );
}

/** Pasul 4: formularul de ciornă, ciornele și „Adaug în arbore”, cu locurile libere din perioada gratuită. */
export function PasulPatru(props: Common & {
  ancore: { id: string; label: string }[]; prefill: { anchor?: string; kind?: string };
  room: { cap: number; left: number } | null; adaugat?: string;
}) {
  const { t, treeId, canEdit, base, name, piste, oameni, ancore, prefill, room, adaugat, err } = props;
  const ciorne = ordine(piste.filter((p) => p.kind === "persoana"));
  const just = adaugat ? oameni.get(adaugat) : undefined;
  return (
    <>
      <section className="card">
        <h3>{t("steps.s4")}</h3>
        <p className="muted">{t("ciorne.text")}</p>
        {room && <p className={room.left < 1 ? "asistent-expect" : "muted"}>{room.left < 1 ? t("ciorne.full", { cap: room.cap }) : t("ciorne.room", { left: room.left, cap: room.cap })}</p>}
        {just && (
          <p role="status" className="asistent-done">{t("ciorne.added", { name: name(just) })}{" "}
            <Link href={`${base}/persoana/${just.id}`}>{t("ciorne.seeProfile")}</Link> · <Link href={`${base}?p=${just.id}`}>{t("ciorne.seeTree")}</Link>
          </p>
        )}
        {err?.code === "adaugare" && <p className="error" role="alert">{t("ciorne.errorAdd", { msg: err.msg ?? "" })}</p>}
        {err?.code === "ciorna" && <p className="error" role="alert">{t("ciorne.errorDraft")}</p>}
        <div className="section-label">{t("ciorne.drafts")}</div>
        {ciorne.length === 0 ? <p className="muted">{t("ciorne.noDrafts")}</p> : (
          <ul className="asistent-gaps">
            {ciorne.map((p) => {
              const r = Propusa.safeParse(p.proposed);
              if (!r.success) return null;
              const d = r.data;
              const anchor = oameni.get(d.anchorId);
              const st = stareOf(p.status);
              return (
                <li key={p.id}>
                  <b>{t("ciorne.line", { name: [d.given, d.surname].filter(Boolean).join(" "), kind: t(`ciorne.kinds.${d.kind}`), anchor: anchor ? name(anchor) : "?" })}</b>
                  {(d.birth || d.birthPlace) && <span className="muted"> · {[d.birth, d.birthPlace].filter(Boolean).join(", ")}</span>}
                  {p.text && <div className="muted">{p.text}</div>}
                  <Stari p={p} t={t} treeId={treeId} canEdit={canEdit} pas={4} err={err} />
                  {d.addedId ? (
                    <div className="actions"><span className="chip ok">{t("ciorne.inTree")}</span> <Link className="btn small" href={`${base}/persoana/${d.addedId}`}>{t("ciorne.seeProfile")}</Link></div>
                  ) : canEdit && seAdauga(p) && (!room || room.left > 0) && (
                    <form action={adaugaInArbore} className="actions">
                      <input type="hidden" name="treeId" value={treeId} /><input type="hidden" name="id" value={p.id} />
                      <button className={st === "de-verificat" ? "btn small" : "btn small primary"}>{st === "de-verificat" ? t("ciorne.addUnchecked") : t("ciorne.addTree")}</button>
                    </form>
                  )}
                </li>
              );
            })}
          </ul>
        )}
      </section>
      {canEdit && (
        <section className="card" id="ciorna">
          <h3>{t("ciorne.form")}</h3>
          <form action={adaugaCiorna} className="asistent-form">
            <input type="hidden" name="treeId" value={treeId} />
            <div className="asistent-row">
              <label>{t("ciorne.kind")}
                <select name="kind" defaultValue={prefill.kind && (LEGATURI as readonly string[]).includes(prefill.kind) ? prefill.kind : "father"}>
                  {LEGATURI.map((k) => <option key={k} value={k}>{t(`ciorne.kinds.${k}`)}</option>)}
                </select>
              </label>
              <label>{t("ciorne.anchor")}
                <select name="anchorId" defaultValue={prefill.anchor} required>
                  {ancore.map((a) => <option key={a.id} value={a.id}>{a.label}</option>)}
                </select>
              </label>
            </div>
            <div className="asistent-row">
              <label>{t("ciorne.given")}<input name="given" required maxLength={120} /></label>
              <label>{t("ciorne.surname")}<input name="surname" maxLength={120} /></label>
            </div>
            <div className="asistent-row">
              <label>{t("ciorne.birth")}<input name="birth" maxLength={60} /></label>
              <label>{t("ciorne.birthPlace")}<input name="birthPlace" maxLength={160} /></label>
            </div>
            <div className="asistent-row">
              <label>{t("ciorne.birthSurname")}<input name="birthSurname" maxLength={120} /></label>
              <label>{t("ciorne.sex")}
                <select name="sex" defaultValue="U">
                  <option value="U">{t("ciorne.sexU")}</option><option value="M">{t("ciorne.sexM")}</option><option value="F">{t("ciorne.sexF")}</option>
                </select>
              </label>
            </div>
            <label className="asistent-check"><input type="checkbox" name="living" value="on" /> {t("ciorne.living")}</label>
            <label>{t("ciorne.heard")}<input name="text" maxLength={500} /></label>
            <div className="actions"><button className="btn primary">{t("ciorne.save")}</button></div>
          </form>
        </section>
      )}
    </>
  );
}
