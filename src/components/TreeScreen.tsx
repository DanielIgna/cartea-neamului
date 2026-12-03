"use client";
import { useState, useEffect, useMemo, useRef, useTransition } from "react";
import { useRouter, usePathname, useSearchParams } from "next/navigation";
import Link from "next/link";
import { Ico } from "@/components/AccountNav";
import { useLocale, useTranslations } from "use-intl";
import { degreeWord, kinLabel } from "@/lib/kin-words";
import { FanChart, ClassicTree, DescendantsChart, type Side, type Slots, type DescNode } from "./charts";
import { LineageTree, DescendantFan, Hourglass, TwinTree, hourglassUp } from "./lineage-charts";
import { twinParts, lineRoot } from "@/lib/tree-layout";
import { twinForest, type Seed } from "@/lib/tree360";
import { where, type PersonView } from "@/lib/tree-data";
import { placeKey } from "@/lib/place-key";
import type { TreeLive } from "@/lib/realtime";
import { buildGraph, family, kinship, halfBy, relativesByDegree, oldestAncestor, ancestorsOf, unionsOf, CLOSE_KIN_DEGREE, type Graph, type Kinship, type Rel } from "@/lib/kinship";
import InvitePanel from "./InvitePanel";
import LiveTree from "./LiveTree";
import PersonForm, { type RelKind } from "./PersonForm";
import ArchiveHint from "./ArchiveHint";
import InfoSource from "./InfoSource";
import type { Sursa } from "@/lib/surse-publice";
import { DocumentUpload, BiographySuggest } from "./PersonTools";
import { Album } from "./Album";
import { Avatar } from "./Avatar";
import { descendants, childrenByUnion, likelyDuplicates, sameLooking, normName, isPlaceholder, isAncestor, parentsFromSiblings, type Duplicate } from "@/lib/family";
import Duplicates, { MergeWith } from "./Duplicates";
import Checks from "./Checks";
import { findChecks, duplicateKey, type Check, type Decisions } from "@/lib/verificari";
import { setDiscreet, setParent } from "@/app/actions";
import ParentChange from "./ParentChange";
import DeletePerson from "./DeletePerson";
import SpouseChildren from "./SpouseChildren";
import SiblingsParents from "./SiblingsParents";
import RaisedBy from "./RaisedBy";
import ZoomBox from "./ZoomBox";
import PhotoPick from "./PhotoPick";
import { carerCandidates, raisedLinks, type Raised } from "@/lib/raised";
import { DATE_WORDS, lifeDates } from "@/lib/person-text";
import Tree360 from "./Tree360";
import TimesStory, { originFor } from "./TimesStory";
import { treeOrigins } from "@/app/vremuri-actions";
import TreeGuide, { type GuideStep } from "./TreeGuide";
import type { Origin } from "@/lib/vremuri";

type Live = TreeLive & { url: string; userId: string };
type Props = {
  treeId: string; treeName: string; slots: Record<number, string>; people: Record<string, PersonView>; rels: Rel[]; raised: Raised[]; centerId: string; generations: number;
  meId: string; isEditor: boolean; isRoot: boolean; canAdd: boolean; canInvite: boolean; live: Live | null; aiEnabled: boolean; storageEnabled: boolean;
  /** Răspunsurile date în „De verificat” (și „nu sunt aceeași persoană”): adevărul arborelui, ținut pentru toți. */
  decisions?: Decisions;
  /** Surse publice: lista (cu schimbările din Admin) și persoanele la care omul a apăsat „Nu mai arăta”. */
  archiveSources?: Sursa[]; archiveDismissed?: string[];
};
type View = "fan" | "classic" | "tree" | "360" | "desc" | "hour";
type Sel = { n: number } | { id: string };

/** Desenele, cu cheia numelui lor în texte (Tree.views). */
const VIEWS = [["hour", "hour"], ["fan", "fan"], ["classic", "classic"], ["tree", "tree"], ["360", "round"], ["desc", "desc"]] as const satisfies readonly [View, string][];

/** La „+ Tată”/„+ Mamă”: frații care nu au încă un asemenea părinte; la „+ Soț/soție”: copiii fără al doilea părinte. */
function shareFor(g: Graph, people: Record<string, PersonView>, id: string, k: RelKind): PersonView[] {
  const fam = family(g, id);
  const by = (ids: string[]) => ids.map((x) => people[x]).filter(Boolean);
  if (k === "father" || k === "mother") {
    const sex = k === "father" ? "M" : "F";
    return by(fam.siblings).filter((x) => !(g.parents.get(x.id) ?? []).some((pid) => people[pid]?.sex === sex));
  }
  return k === "spouse" ? by(fam.children).filter((x) => (g.parents.get(x.id) ?? []).length === 1) : [];
}

export default function TreeScreen(props: Props) {
  const { treeId, treeName, people, rels, centerId, generations, isRoot, canAdd, canInvite, live } = props;
  const t = useTranslations("Tree");
  const locale = useLocale();
  const [view, setView] = useState<View>("hour");
  const [fanDir, setFanDir] = useState<"up" | "down">("up");
  const [trunk, setTrunk] = useState<string | null>(null);
  // Copacul cu două rădăcini: null = ales singur (ambele spițe, când tata și mama au amândoi strămoși trecuți).
  const [twin, setTwin] = useState<boolean | null>(null);
  // Copacul pornește strâns: linia neamului și frații de pe ea; ramurile verilor se desfac la „+N” sau toate deodată.
  const [allBranches, setAllBranches] = useState(false);
  const [patRoot, setPatRoot] = useState<string | null>(null);
  const [matRoot, setMatRoot] = useState<string | null>(null);
  // Spița aleasă, a tatălui sau a mamei, rămâne aleasă și când treci de la un desen la altul (null = amândouă).
  const [side, setSide] = useState<Side | null>(null);
  const [sel, setSel] = useState<Sel>({ n: 1 });
  const [notice, setNotice] = useState<string | null>(null);
  // Desenul pe tot ecranul, cu zoom: pentru arborii mari.
  const [full, setFull] = useState(false);
  // „+ Adaugă persoană” din orice desen (Daniel, 24.11.2026): fișa persoanei alese se deschide cu „Pe cine adaugi?” (sau direct cu formularul).
  const [addFor, setAddFor] = useState<{ id: string; kind?: RelKind } | null>(null);
  const [guideOpen, setGuideOpen] = useState(false);
  const tg = useTranslations("TreeGuide"), tp = useTranslations("Person");
  const router = useRouter();
  const path = usePathname();
  const search = useSearchParams();
  // Pentru „cât folosesc oamenii site-ul” (doar cu acordul lor, src/components/UsageBeat.tsx): ce desen al arborelui e deschis.
  useEffect(() => {
    const el = document.documentElement;
    el.dataset.sectiune = `arbore-${view}`;
    el.dataset.sectiuneCale = `/arbore/${treeId}`;
    window.dispatchEvent(new Event("cn:sectiune"));
  }, [view, treeId]);
  useEffect(() => () => {
    delete document.documentElement.dataset.sectiune;
    delete document.documentElement.dataset.sectiuneCale;
  }, []);
  const go = (changes: Record<string, string | null>) => {
    const q = new URLSearchParams(search.toString());
    for (const [k, v] of Object.entries(changes)) v === null ? q.delete(k) : q.set(k, v);
    router.push(q.size ? `${path}?${q}` : path);
  };
  const center = (id: string) => { setSel({ n: 1 }); go({ p: id }); };
  useEffect(() => setSel({ n: 1 }), [centerId]);
  // Pe telefon fișa stă sub desen, departe: după ce atingi pe cineva, o bară jos îți arată pe cine ai ales și te duce la fișă.
  // Bara dispare cât timp fișa e pe ecran (sau dacă o închizi); pe ecranele late (fișa e alături) n-o arătăm deloc (CSS).
  const [barFor, setBarFor] = useState<string | null>(null);
  const [panelSeen, setPanelSeen] = useState(false);
  const lastSel = useRef(JSON.stringify(sel));
  useEffect(() => {
    const k = JSON.stringify(sel);
    if (k !== lastSel.current) { lastSel.current = k; setBarFor(k); }
  }, [sel]);
  useEffect(() => {
    const el = document.querySelector("aside.panel");
    if (!el || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(([e]) => setPanelSeen(e.isIntersecting), { rootMargin: "0px 0px -35% 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  const toCard = () => document.querySelector("aside.panel")?.scrollIntoView({ behavior: "smooth", block: "start" });
  /** Alege persoana și deschide în fișa ei adăugarea unei rude (kind = direct formularul: tată, mamă, frate…). */
  const askAdd = (id: string, kind?: RelKind) => {
    setFull(false);
    setSel({ id });
    setAddFor({ id, kind });
  };
  const showCard = (id: string) => { setFull(false); setSel({ id }); requestAnimationFrame(() => requestAnimationFrame(toCard)); };
  const box = useRef<HTMLDivElement>(null);
  // Din ce ținut istoric e fiecare om (după satul nașterii), pentru povestea vremurilor. Se caută pe server, după ce se arată arborele.
  const [origins, setOrigins] = useState<Record<string, Origin> | null>(null);
  useEffect(() => {
    let live = true;
    treeOrigins(treeId).then((o) => live && setOrigins(o)).catch(() => live && setOrigins({}));
    return () => { live = false; };
  }, [treeId, people]);

  const slots: Slots = useMemo(() => Object.fromEntries(Object.entries(props.slots).map(([n, id]) => [n, people[id]]).filter(([, p]) => p)), [props.slots, people]);
  const graph = useMemo(() => buildGraph(Object.values(people), rels), [people, rels]);
  const selectedId = "id" in sel ? sel.id : props.slots[sel.n] ?? null;
  const selectedN = "n" in sel ? sel.n : Number(Object.entries(props.slots).find(([, id]) => id === sel.id)?.[0] ?? 0);
  const chartProps = { slots, selected: selectedN, onSelect: (n: number) => setSel({ n }), onCenter: center, generations };
  const ego = people[centerId];
  // Trunchiul copacului: implicit cel mai vechi strămoș din tată în tată; fiecare poate alege oricare ascendent sau chiar persoana din centru.
  const ancestors = useMemo(() => ancestorsOf(graph, centerId), [graph, centerId]);
  const egoPath = useMemo(() => new Set(ancestors.map(([id]) => id)), [ancestors]);
  const placeholder = useMemo(() => (id: string) => isPlaceholder(people[id]?.givenName ?? ""), [people]);
  const firstLine = useMemo(() => {
    const top = lineRoot(graph, centerId, placeholder), parent = (graph.parents.get(centerId) ?? []).find((p) => !placeholder(p));
    return top === centerId && parent ? lineRoot(graph, parent, placeholder) : top;
  }, [graph, centerId, placeholder]);
  const trunkId = trunk && egoPath.has(trunk) ? trunk : firstLine;
  // În desene apar soții care nu sunt discreți; copiii celor discreți pornesc doar din părintele din neam.
  const drawn = useMemo(() => (id: string) => !!people[id] && !people[id].discreet, [people]);
  const lineage = useMemo(() => descendants(graph, drawn, trunkId), [graph, drawn, trunkId]);
  const mine = useMemo(() => descendants(graph, drawn, centerId), [graph, drawn, centerId]);
  // Neamul tatălui și neamul mamei, legate prin părinți: fiecare spiță de la strămoșul ei (implicit cel mai vechi pe linia bărbătească).
  const parts = useMemo(() => twinParts(graph, drawn, centerId, patRoot, matRoot, placeholder), [graph, drawn, centerId, patRoot, matRoot, placeholder]);
  // Pornit singur doar când fiecare părinte are strămoși adevărați (un „Tată necunoscut” fără părinți nu face o spiță).
  const bothSides = !!parts && lineRoot(graph, parts.father, placeholder) !== parts.father && lineRoot(graph, parts.mother, placeholder) !== parts.mother;
  const twinOn = (view === "tree" || view === "360") && !!parts && (twin ?? bothSides);
  const twinKey = twinOn && parts ? `${parts.patRoot}+${parts.matRoot}` : "";
  // Neamul cuiva poartă numele cu care s-a născut (o femeie măritată își duce mai departe neamul de fată).
  const sur = (id: string) => people[id]?.birthSurname?.trim() || people[id]?.surname || "";
  const twinTitle = parts && sur(parts.patRoot) && sur(parts.matRoot) && sur(parts.patRoot) !== sur(parts.matRoot)
    ? t("twinTitleNames", { a: sur(parts.patRoot), b: sur(parts.matRoot) }) : t("twinTitle", { name: ego?.givenName ?? "" });
  // „Spița Igna” / „Spița Todea”: o singură spiță. În Copac, trunchiul ei pornește de la strămoșul ei și coboară prin părintele acela
  // până la persoana din centru; în Clasic, Evantai și Clepsidră se desenează doar strămoșii de pe ea.
  const ancestorView = view === "classic" || view === "hour" || (view === "fan" && fanDir === "up");
  const lineOf = (who: Side) => props.slots[who === "father" ? 2 : 3] as string | undefined;
  const sidesKnown = !!lineOf("father") && !!lineOf("mother");
  const shownSide = ancestorView && sidesKnown ? side : null;
  const rootOf = (who: Side) => {
    if (parts) return who === "father" ? parts.patRoot : parts.matRoot;
    const x = lineOf(who), own = who === "father" ? patRoot : matRoot;
    return !x ? null : own && (own === x || isAncestor(graph, own, x)) ? own : lineRoot(graph, x, placeholder);
  };
  const roots = { father: rootOf("father"), mother: rootOf("mother") };
  const named = !!roots.father && !!roots.mother && !!sur(roots.father) && !!sur(roots.mother) && sur(roots.father) !== sur(roots.mother);
  const sideName = (who: Side) => (named ? t("lineOf", { surname: sur(roots[who]!) }) : who === "father" ? t("lineFather") : t("lineMother"));
  const onLine = (who: Side) => { const x = parts?.[who] ?? lineOf(who); return !!x && !twinOn && (trunkId === x || isAncestor(graph, trunkId, x)); };
  // În Copac butonul apăsat arată ce e desenat; în celelalte desene, spița aleasă.
  const treeLike = view === "tree" || view === "360";
  const pressed = (who: Side | null) => (view === "360" ? (who ? !twinOn && (side === who || (side === null && onLine(who))) : twinOn)
    : treeLike ? (who ? onLine(who) : twinOn) : side === who);
  const chooseSide = (who: Side | null) => {
    setSide(who);
    if (!who) setTwin(true);
    else if (sidesKnown) { setTwin(false); setTrunk(rootOf(who)); }
  };
  // De la ce strămoș pornește fiecare spiță e alegerea fiecăruia: o ținem minte pentru cine se uită, de la persoana din centru.
  const picksKey = `spite:${treeId}:${props.meId}:${centerId}`;
  const picksLoaded = useRef<string | null>(null);
  useEffect(() => {
    if (picksLoaded.current !== picksKey) return;
    try {
      if (trunk || patRoot || matRoot || twin !== null || side) localStorage.setItem(picksKey, JSON.stringify({ trunk, patRoot, matRoot, twin, side }));
      else localStorage.removeItem(picksKey);
    } catch { /* fără localStorage rămâne alegerea doar până la închiderea paginii */ }
  }, [picksKey, trunk, patRoot, matRoot, twin, side]);
  useEffect(() => {
    let saved: { trunk?: string | null; patRoot?: string | null; matRoot?: string | null; twin?: boolean | null; side?: Side | null } = {};
    try { saved = JSON.parse(localStorage.getItem(picksKey) ?? "{}") ?? {}; } catch { /* alegerile implicite */ }
    setTrunk(saved.trunk ?? null); setPatRoot(saved.patRoot ?? null); setMatRoot(saved.matRoot ?? null); setTwin(saved.twin ?? null); setSide(saved.side ?? null);
    picksLoaded.current = picksKey;
  }, [picksKey]);
  const resetPicks = () => { setTrunk(null); setPatRoot(null); setMatRoot(null); setTwin(null); setSide(null); };
  /** Pe ce spiță e un strămoș al persoanei din centru (null pentru ea însăși). */
  const sideOfAncestor = (id: string): Side | null =>
    (["father", "mother"] as const).find((who) => { const x = lineOf(who); return !!x && (id === x || isAncestor(graph, id, x)); }) ?? null;
  const line = shownSide ?? "both";
  // Fișe care par aceeași persoană trecută de două ori (doar proprietarul și editorii le pot uni).
  const decisions = props.decisions ?? {};
  const pairs = useMemo(() => (props.isEditor ? likelyDuplicates(graph, people).filter((d) => !decisions[duplicateKey(d.keep, d.drop)]) : []),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [graph, people, props.isEditor, props.decisions]);
  const checks = useMemo(() => (props.isEditor ? findChecks(graph, people, decisions) : []),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [graph, people, props.isEditor, props.decisions]);
  const checked = (msg: string) => { setNotice(msg); router.refresh(); };
  // Unde se rupe o spiță: părintele fără părinți (spița se oprește la el), ori fără tată când tatăl lui pare să fie deja în arbore.
  const cut = useMemo(() => {
    const discreetOf = (id: string) => !!people[id]?.discreet;
    return (["father", "mother"] as const).flatMap((who) => {
      const start = parts?.[who] ?? props.slots[who === "father" ? 2 : 3];
      if (!start) return [];
      const top = lineRoot(graph, start, placeholder), x = people[top];
      if (!x) return [];
      const found = parentsFromSiblings(graph, x.id, placeholder, discreetOf).length > 0 || pairs.some((d) => d.keep === x.id || d.drop === x.id);
      const hasParents = (graph.parents.get(x.id) ?? []).some((q) => !placeholder(q));
      return top === start || found || hasParents ? [{ who, x, stops: !hasParents, found }] : [];
    });
  }, [parts, props.slots, people, graph, placeholder, pairs]);
  // Doi tați (sau două mame) trecuți la același strămoș, ori un părinte fără sex ales: desenul nu știe pe ce parte să-i pună,
  // așa că spunem pe față, cu fișele de deschis, în loc să se încurce spițele pe tăcute.
  const mixups = useMemo(() => {
    const out: { child: PersonView; who: PersonView[]; kind: "M" | "F" | "U" }[] = [];
    for (const id of new Set(Object.values(props.slots))) {
      const ps = (graph.parents.get(id) ?? []).map((x) => people[x]).filter((x): x is PersonView => !!x && !isPlaceholder(x.givenName));
      const kind = (["M", "F", "U"] as const).find((k) => ps.filter((x) => x.sex === k).length > (k === "U" ? 0 : 1));
      if (kind && people[id]) out.push({ child: people[id], who: ps.filter((x) => x.sex === kind), kind });
    }
    return out.slice(0, 3);
  }, [props.slots, graph, people]);
  // Desenele mari se derulează: pornim cu persoana din centru la vedere, nu cu colțul gol din stânga sus.
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    el.scrollLeft = (el.scrollWidth - el.clientWidth) / 2;
    el.scrollTop = view === "desc" ? 0 : view === "tree" || view === "hour" ? (view === "tree" ? el.scrollHeight : (el.scrollHeight - el.clientHeight) / 2) : (el.scrollHeight - el.clientHeight) * (view === "fan" ? 0.75 : 0.5);
    // În copacul cu două rădăcini, la vedere stă locul unde se unesc cele două trunchiuri: căsătoria părinților.
    // La cadrul următor, după ce desenul și-a luat mărimea (zoom-ul se potrivește din nou la fiecare desen nou).
    const frame = requestAnimationFrame(() => {
      const focus = el.querySelector("[data-focus]");
      if (!focus) return;
      const r = focus.getBoundingClientRect(), b = el.getBoundingClientRect();
      el.scrollLeft += r.left + r.width / 2 - (b.left + el.clientWidth / 2);
      el.scrollTop += r.top + r.height / 2 - (b.top + el.clientHeight * 0.4);
    });
    return () => cancelAnimationFrame(frame);
  }, [view, generations, centerId, fanDir, trunk, twinKey, shownSide]);
  // Copacul 360°: amândouă spițele, fiecare pe jumătatea ei de cerc, sau spița aleasă. Spița aleasă pornește sigur de la
  // strămoșul ei (rădăcina din twinParts, care ține cont de tatăl trecut de două ori), chiar dacă trunchiul a rămas pe altă linie.
  const seeds360 = useMemo((): { seeds: Seed[]; links: [string, string][] } => {
    if (view !== "360") return { seeds: [{ node: lineage, depth: 0 }], links: [] };
    if (twinOn && parts) return twinForest(parts);
    const want = parts && side ? (side === "father" ? parts.patRoot : parts.matRoot) : null;
    const onWanted = !!want && !!parts && (trunkId === parts[side!] || isAncestor(graph, trunkId, parts[side!]));
    return { seeds: [{ node: want && !onWanted ? descendants(graph, drawn, want) : lineage, depth: 0 }], links: [] };
  }, [view, twinOn, parts, side, trunkId, graph, drawn, lineage]);
  const originOf = (id: string) => originFor(id, graph, origins ?? {}, people);
  const showsLineage = view === "tree" || view === "360" || view === "desc" || (view === "fan" && fanDir === "down");
  const kidsCount = (id: string) => graph.children.get(id)?.length ?? 0;
  const merged = (msg: string, keptId: string) => { setNotice(msg); setSel({ id: keptId }); router.refresh(); };
  const lineageProps = { root: lineage, people, selectedId, egoPath, onSelectPerson: (id: string) => setSel({ id }), onCenter: center };
  // Ghidul arborelui: 6 pași, cu bifă la ce e deja făcut în arbore (părinți, bunici, frați, poză).
  const guideSteps = useMemo((): GuideStep[] => {
    if (!ego) return [];
    const fam = family(graph, ego.id);
    const parentsOf = (id: string) => (graph.parents.get(id) ?? []).map((x) => people[x]).filter((x): x is PersonView => !!x && !isPlaceholder(x.givenName));
    const ps = parentsOf(ego.id);
    const dad = ps.find((x) => x.sex === "M"), mom = ps.find((x) => x.sex === "F");
    const missing = (x: PersonView): RelKind | undefined => {
      const q = parentsOf(x.id);
      return !q.some((y) => y.sex === "M") ? "father" : !q.some((y) => y.sex === "F") ? "mother" : undefined;
    };
    const add = canAdd;
    const steps: GuideStep[] = [
      { key: "open", done: true },
      { key: "parents", done: !!dad && !!mom, actions: add ? [{ label: tg("steps.parents.action"), primary: true, run: () => askAdd(ego.id, missing(ego)) }] : [] },
      { key: "grandparents", done: ps.length > 0 && ps.every((x) => parentsOf(x.id).length >= 2),
        note: ps.length === 0 ? tg("steps.grandparents.needParents") : undefined,
        actions: add ? [
          ...(dad ? [{ label: tg("steps.grandparents.father"), primary: true, run: () => askAdd(dad.id, missing(dad)) }] : []),
          ...(mom ? [{ label: tg("steps.grandparents.mother"), primary: !dad, run: () => askAdd(mom.id, missing(mom)) }] : []),
        ] : [] },
      // Asistentul arborelui (03.12.2026): mai departe de bunici, ce lipsește și ce să întrebi în familie.
      { key: "asistent", actions: [{ label: tg("steps.asistent.action"), primary: true, run: () => router.push(`/arbore/${treeId}/asistent`) }] },
      { key: "siblings", done: fam.siblings.length > 0, actions: add ? [{ label: tg("steps.siblings.action"), primary: true, run: () => askAdd(ego.id, "sibling") }] : [] },
      { key: "photo", done: !!ego.photoId, actions: [
        ...(add ? [{ label: tg("steps.photo.photo"), primary: true, run: () => showCard(ego.id) }] : []),
        { label: tg("steps.photo.memory"), run: () => router.push(`/arbore/${treeId}/persoana/${ego.id}${ego.living ? "#lada" : ""}`) },
      ] },
      { key: "invite", actions: [{ label: tg("steps.invite.action"), primary: true, run: () => {
        const box = document.getElementById("invita-ruda");
        if (box) box.scrollIntoView({ behavior: "smooth", block: "start" }); else router.push("/invitatii");
      } }] },
    ];
    return steps;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ego, graph, people, canAdd, treeId, tg]);
  /** „Ion Igna, cca. 1870 · gen. 5” în listele de strămoși. */
  const ancestorOption = (x: PersonView, gen: number) => [x.name, x.birthYear ? `, ${x.approx ? DATE_WORDS[locale].approx : ""}${x.birthYear}` : "", " · ", t("genShort", { gen })].join("");

  return (
    <section className="layout tree-page">
      <div className="stack">
        <div className={`card${full ? " chart-full" : ""}`}>
          <div className="toolbar">
            <div className="title">{view === "hour" ? t("titleHour", { name: ego?.name ?? "", line }) : twinOn ? twinTitle : showsLineage ? t("titleDescendants", { name: people[trunkId]?.name ?? "" }) : t("titleAncestors", { name: ego?.name ?? "", line })}</div>
            <div className="tree-quick">
              {canAdd && <button className="btn primary" onClick={() => askAdd(selectedId && people[selectedId] ? selectedId : centerId)}>{tg("addPerson")}</button>}
              <button className="btn tg-help" onClick={() => setGuideOpen(true)} aria-label={tg("helpLabel")} title={tg("helpLabel")}>?</button>
            </div>
            <div className="seg seg-wrap" role="group" aria-label={t("viewsLabel")}>
              {VIEWS.map(([v, key]) => <button key={v} aria-pressed={view === v} onClick={() => setView(v)}>{t(`views.${key}`)}</button>)}
            </div>
            {view === "fan" && (
              <div className="seg" role="group" aria-label={t("directionLabel")}>
                <button aria-pressed={fanDir === "up"} onClick={() => setFanDir("up")}>{t("ancestors")}</button>
                <button aria-pressed={fanDir === "down"} onClick={() => setFanDir("down")}>{t("descendants")}</button>
              </div>
            )}
            {(treeLike || ancestorView) && sidesKnown && (
              <div className="seg seg-wrap" role="group" aria-label={t("linesLabel")}>
                <button aria-pressed={pressed("father")} onClick={() => chooseSide("father")}>{sideName("father")}</button>
                <button aria-pressed={pressed("mother")} onClick={() => chooseSide("mother")}>{sideName("mother")}</button>
                {(!treeLike || !!parts) && <button aria-pressed={pressed(null)} onClick={() => chooseSide(null)}>{t("both")}</button>}
              </div>
            )}
            {twinOn && parts && ([["father", setPatRoot], ["mother", setMatRoot]] as const).map(([who, set]) => (
              <label key={who} className="gen-select">{who === "father" ? t("fatherRootFrom") : t("motherRootFrom")}
                <select value={who === "father" ? parts.patRoot : parts.matRoot} onChange={(e) => set(e.target.value)}>
                  {ancestorsOf(graph, parts[who]).map(([id, gen]) => people[id] && (
                    <option key={id} value={id}>{gen === 0 ? t("rootSelf", { name: people[id].name, who }) : ancestorOption(people[id], gen + 1)}</option>
                  ))}
                </select>
              </label>
            ))}
            {showsLineage && !twinOn && (
              <label className="gen-select">{t("trunk")}
                <select value={trunkId} onChange={(e) => {
                  const id = e.target.value, on = sideOfAncestor(id);
                  setTrunk(id); setSide(on);
                  if (on === "father") setPatRoot(id); else if (on === "mother") setMatRoot(id);
                }}>
                  {ancestors.map(([id, gen]) => people[id] && (
                    <option key={id} value={id}>{gen === 0 ? t("trunkSelf", { name: people[id].name }) : ancestorOption(people[id], gen)}</option>
                  ))}
                </select>
              </label>
            )}
            {(patRoot || matRoot) && <button className="btn" onClick={resetPicks}>{t("resetLines")}</button>}
            {view === "tree" && <button className="btn" aria-pressed={allBranches} onClick={() => setAllBranches((a) => !a)}>{allBranches ? t("foldBranches") : t("allBranches")}</button>}
            {!showsLineage && view !== "hour" && (
              <label className="gen-select">{t("generations")}
                <select value={generations} onChange={(e) => go({ g: e.target.value })}>
                  {[3, 4, 5, 6, 7, 8, 9, 10].map((g) => <option key={g} value={g}>{g >= 8 ? t("generationsOld", { count: g }) : g}</option>)}
                </select>
              </label>
            )}
            {!isRoot && <button className="btn" onClick={() => go({ p: null })}>{t("backToMe")}</button>}
            {live && <LiveTree key={live.sealedQuery.queryFingerprint} url={live.url} treeId={treeId} userId={live.userId} sealedQuery={live.sealedQuery} initialData={live.initialData} />}
          </div>
          {view === "360" ? (
            <Tree360 seeds={seeds360.seeds} links={seeds360.links} people={people} selectedId={selectedId} egoPath={egoPath} onSelectPerson={(id) => setSel({ id })} onCenter={center} originOf={originOf} />
          ) : <ZoomBox boxRef={box} resetKey={`${view}|${fanDir}|${generations}|${centerId}|${trunkId}|${twinKey}|${shownSide}|${allBranches}`} full={full} onFull={setFull} startZoom={view === "desc" ? 1 : view === "tree" ? 0.8 : undefined} boxClass={view === "tree" ? "copac-bg" : undefined}>
            {view === "fan" && fanDir === "up" && <FanChart {...chartProps} side={shownSide} />}
            {view === "fan" && fanDir === "down" && <DescendantFan {...lineageProps} />}
            {view === "classic" && <ClassicTree {...chartProps} side={shownSide} />}
            {view === "tree" && (twinOn && parts
              ? <TwinTree parts={parts} allBranches={allBranches} people={people} selectedId={selectedId} egoPath={egoPath} onSelectPerson={(id) => setSel({ id })} onCenter={center} />
              : <LineageTree {...lineageProps} allBranches={allBranches} />)}
            {view === "hour" && <Hourglass slots={slots} generations={generations} down={mine} people={people} selectedId={selectedId}
              onSelectPerson={(id) => setSel({ id })} onSelectSlot={(n) => setSel({ n })} onCenter={center} side={shownSide}
              onAddSlot={canAdd ? (n) => slots[Math.floor(n / 2)] && askAdd(slots[Math.floor(n / 2)].id, n % 2 === 0 ? "father" : "mother") : undefined}
              addLabels={{ father: tp("addFather"), mother: tp("addMother") }} />}
            {view === "desc" && <DescendantsChart root={lineage} people={people} selectedId={selectedId} onSelectPerson={(id) => setSel({ id })} onCenter={center} focusId={centerId} />}
          </ZoomBox>}
          {full && selectedId && people[selectedId] && (
            <div className="full-sel">
              <span><b>{people[selectedId].name}</b> <span className="muted">{lifeDates(people[selectedId], locale)}</span></span>
              <button className="btn" onClick={() => { setFull(false); requestAnimationFrame(() => document.querySelector("aside.panel")?.scrollIntoView({ behavior: "smooth", block: "start" })); }}>{t("seeCard")}</button>
              {selectedId !== centerId && <button className="btn" onClick={() => center(selectedId)}>{t("putInCentre")}</button>}
            </div>
          )}
          {!full && !panelSeen && barFor === JSON.stringify(sel) && selectedId && people[selectedId] && (
            <div className="sel-bar" role="status">
              <span className="sel-who"><b>{people[selectedId].name}</b> <span className="muted">{lifeDates(people[selectedId], locale)}</span></span>
              <button className="btn primary" onClick={toCard}>{t("seeCard")}</button>
              {selectedId !== centerId && <button className="btn" onClick={() => center(selectedId)}>{t("putInCentre")}</button>}
              <button className="sel-x" onClick={() => setBarFor(null)} aria-label={t("hideBar")} title={t("hideBar")}>✕</button>
            </div>
          )}
          <div className="legend">
            {view === "360" ? (
              <>
                <span><i className="sw" style={{ background: "var(--accent-soft)", border: "1.5px solid var(--accent)" }} />{t("legendPathTo", { name: ego?.givenName ?? "" })}</span>
                {twinOn && <span><i className="sw" style={{ border: "2px dashed var(--ochre)" }} />{t("legend360Twin")}</span>}
                <span>{t("legend360Help")}</span>
                <span className="only-touch">{t("legend360Pinch")}</span>
              </>
            ) : view === "desc" ? (
              <>
                <span><i className="sw" style={{ background: "var(--desc)" }} />{t("legendDescendant")}</span>
                <span><i className="sw" style={{ border: "1.5px dashed var(--line)" }} />⚭ {t("legendSpouse")}</span>
                <span>{t("legendDescHelp")}</span>
              </>
            ) : view === "hour" ? (
              <>
                {shownSide !== "mother" && <span><i className="sw" style={{ background: "var(--pat-1)" }} />{t("legendFatherLine")}</span>}
                {shownSide !== "father" && <span><i className="sw" style={{ background: "var(--mat-1)" }} />{t("legendMotherLine")}</span>}
                <span><i className="sw" style={{ background: "var(--desc)" }} />{t("descendants")}</span>
                <span>{t("legendHourUp", { count: hourglassUp(generations, shownSide) })}</span>
              </>
            ) : twinOn ? (
              <>
                <span><i className="sw" style={{ background: "var(--accent-soft)", border: "1.5px solid var(--accent)" }} />{t("legendTwinRoots", { name: ego?.givenName ?? "" })}</span>
                <span>{t("legendTwinHelp")}</span>
                {view === "tree" && !allBranches && <span>{t("legendFolded")}</span>}
              </>
            ) : showsLineage ? (
              <>
                <span><i className="sw" style={{ background: "var(--accent-soft)", border: "1.5px solid var(--accent)" }} />{t("legendPathTo", { name: ego?.givenName ?? "" })}</span>
                <span>{view === "tree" ? t("legendTreeHelp") : t("legendFanDownHelp")}</span>
                {view === "tree" && !allBranches && <span>{t("legendFolded")}</span>}
              </>
            ) : (
              <>
                {shownSide !== "mother" && <span><i className="sw" style={{ background: "var(--pat-1)" }} />{t("legendFatherLine")}</span>}
                {shownSide !== "father" && <span><i className="sw" style={{ background: "var(--mat-1)" }} />{t("legendMotherLine")}</span>}
                <span><i className="sw" style={{ border: "1.5px dashed var(--muted)" }} />{t("legendEmpty")}</span>
              </>
            )}
            {view !== "360" && <><span className="only-mouse">{t("legendHowTo")}</span><span className="only-touch">{t("legendHowToTouch")}</span></>}
          </div>
          {/* O spiță care se oprește la părinte, sau îi lipsește tatăl: de obicei părinții lui au fost legați doar de frații lui, ori e trecut de două ori. */}
          {treeLike && cut.map(({ who, x, stops, found }) => {
            const v = { name: x.givenName, sex: x.sex, side: who, stops: stops ? "yes" : "no" };
            const open = (chunks: React.ReactNode) => <button className="linklike" onClick={() => setSel({ id: x.id })}>{chunks}</button>;
            return (
              <p key={who} className="notice" style={{ margin: "10px 0 0" }}>
                {stops ? t("cutStops", v) : t("cutNoFather", v)}{" "}
                {found ? t.rich("cutFound", { ...v, open }) : t.rich("cutOpen", { ...v, open })}
              </p>
            );
          })}
          {view !== "desc" && mixups.map(({ child, who, kind }) => {
            const names = () => who.map((x, i) => (
              <span key={x.id}>{i === 0 ? "" : i === who.length - 1 ? ` ${t("and")} ` : ", "}<button className="linklike" onClick={() => setSel({ id: x.id })}>{x.name}</button></span>
            ));
            return (
              <p key={`${child.id}-${kind}`} className="notice" style={{ margin: "10px 0 0" }}>
                {t.rich(kind === "M" ? "mixTwoFathers" : kind === "F" ? "mixTwoMothers" : "mixNoSex", { child: child.givenName, names })}
              </p>
            );
          })}
        </div>
        <div className="card tree-tools">
          <div className="toolbar" style={{ marginBottom: 0 }}>
            <div className="title" style={{ fontSize: 17 }}>{t("treeCount", { tree: treeName, count: Object.keys(people).length })}</div>
            {/* Legătură obișnuită, nu <Link>: cartea se așază pe pagini într-un document proaspăt. */}
            <a className="btn primary" href={`/arbore/${treeId}/carte?p=${centerId}`}><Ico n="book" />{t("book")}</a>
            <Link className="btn" href={`/arbore/${treeId}/harta`}><Ico n="map" />{t("map")}</Link>
            <Link className="btn" href={`/arbore/${treeId}/cronologie`}><Ico n="clock" />{t("timeline")}</Link>
            <Link className="btn" href={`/arbore/${treeId}/calatorie?p=${centerId}`}><Ico n="ship" />{t("journey")}</Link>
            <Link className="btn" href="/istoria-umanitatii"><Ico n="globe" />{t("humanHistory")}</Link>
            {/* Proiectul de la școală (/scoala): fișa e în română, ca programa școlilor din România. */}
            {locale === "ro" && <Link className="btn" href={`/arbore/${treeId}/scoala?p=${centerId}`}><Ico n="print" />Printează pentru proiectul de la școală</Link>}
            {locale === "ro" && <Link className="btn" href={`/arbore/${treeId}/widget`}><Ico n="tree" />Widget pentru blog sau site</Link>}
            {/* Descărcarea arborelui e deschisă oricând, cu sau fără plan. */}
            <a className="btn" href={`/api/arbore/${treeId}/gedcom`}><Ico n="down" />{t("exportGedcom")}</a>
          </div>
        </div>
        {notice && <div className="card"><p style={{ margin: 0 }}>{notice}</p></div>}
        {checks.length > 0 && <Checks treeId={treeId} checks={checks} people={people} onDone={checked} />}
        {pairs.length > 0 && <Duplicates treeId={treeId} pairs={pairs} people={people} kids={kidsCount} onDone={merged} />}
        {ego && <KinByDegree graph={graph} people={people} ego={ego} onSelect={(id) => setSel({ id })} />}
        {canInvite && (
          <div className="card" id="invita-ruda" style={{ scrollMarginTop: 72 }}>
            <div className="section-label" style={{ marginTop: 0 }}>{t("inviteRelative")}</div>
            <InvitePanel treeId={treeId} />
          </div>
        )}
      </div>
      <aside className="card panel" aria-live="polite">
        {selectedId && people[selectedId]
          ? <PersonPanel key={selectedId} p={people[selectedId]} {...props} askAdd={addFor?.id === selectedId ? addFor : null} onAsked={() => setAddFor(null)} onAskAdd={(id) => askAdd(id)} origin={originOf(selectedId)} originsLoading={origins === null} graph={graph} ego={ego} pairs={pairs} checks={checks} onChecked={checked} onMerged={merged} onSelect={(id) => setSel({ id })} onCenter={center} onChanged={() => router.refresh()} />
          : canAdd && "n" in sel && slots[Math.floor(sel.n / 2)]
            ? <PersonForm key={sel.n} mode="add" kind={sel.n % 2 === 0 ? "father" : "mother"} treeId={treeId} anchor={slots[Math.floor(sel.n / 2)]}
                shareWith={shareFor(graph, people, slots[Math.floor(sel.n / 2)].id, sel.n % 2 === 0 ? "father" : "mother")} onDone={() => router.refresh()} />
            : <p className="muted">{canAdd ? t("pickPerson") : t("viewerOnly")}</p>}
      </aside>
      <TreeGuide steps={guideSteps} auto={canAdd} storageKey={`cn:ghid-arbore:${props.meId}`} open={guideOpen} onOpenChange={setGuideOpen} />
    </section>
  );
}

type PanelProps = Props & {
  p: PersonView; graph: Graph; ego?: PersonView; pairs: Duplicate[]; checks: Check[]; onChecked: (msg: string) => void; origin: Origin | null; originsLoading: boolean;
  onSelect: (id: string) => void; onCenter: (id: string) => void; onChanged: () => void; onMerged: (msg: string, keptId: string) => void;
  /** Cerut din „+ Adaugă persoană” sau din ghid: deschide alegerea rudei (sau direct formularul pentru `kind`). */
  askAdd?: { kind?: RelKind } | null; onAsked?: () => void;
  /** Din fereastra de adăugare: „Lângă cine?” mută adăugarea la altă persoană. */
  onAskAdd?: (id: string) => void;
};

/** Pentru „Unește cu altă fișă”: oamenii de același sex care nu sunt rude directe cu persoana, întâi cei care arată la fel, apoi cei cu aceeași inițială. */
function mergeCandidates(g: Graph, people: Record<string, PersonView>, p: PersonView): PersonView[] {
  const skip = new Set<string>([p.id, ...(g.partners.get(p.id) ?? [])]);
  for (const [dir, start] of [[g.parents, p.id], [g.children, p.id]] as const)
    for (let frontier = [start]; frontier.length; ) {
      const next: string[] = [];
      for (const x of frontier) for (const y of dir.get(x) ?? []) if (!skip.has(y)) { skip.add(y); next.push(y); }
      frontier = next;
    }
  const first = normName(p.givenName)[0];
  const rank = (x: PersonView) => (sameLooking(p, x) ? 0 : normName(x.givenName)[0] === first ? 1 : 2);
  return Object.values(people).filter((x) => !skip.has(x.id) && (x.sex === p.sex || x.sex === "U" || p.sex === "U"))
    .sort((a, b) => rank(a) - rank(b) || a.name.localeCompare(b.name));
}

function PersonPanel({ p, graph, ego, people, raised, treeId, meId, isEditor, canInvite, canAdd, aiEnabled, storageEnabled, pairs, checks, onChecked, origin, originsLoading, onSelect, onCenter, onChanged, onMerged, archiveSources, archiveDismissed, askAdd, onAsked, onAskAdd }: PanelProps) {
  const t = useTranslations("Person"), tArch = useTranslations("Archives"), tg = useTranslations("TreeGuide");
  const locale = useLocale();
  const [form, setForm] = useState<"edit" | RelKind | null>(null);
  // „Pe cine adaugi lângă …?”: tată, mamă, soț/soție, copil, frate/soră, sus în fișă.
  const [chooser, setChooser] = useState(false);
  // „+ Adaugă persoană” (de deasupra desenului, din ghid sau din „+” din clepsidră) deschide o fereastră peste desen, nu fișa din dreapta:
  // fișa poate fi lungă, iar alegerea ajungea sub marginea ecranului și părea că butonul nu face nimic (Daniel, 3.12.2026).
  const [sheet, setSheet] = useState(false);
  useEffect(() => {
    if (!askAdd || !canAdd) return;
    setSheet(true); setDone(null);
    if (askAdd.kind) setForm(askAdd.kind); else { setForm(null); setChooser(true); }
    onAsked?.();
  }, [askAdd, canAdd, onAsked]);
  const closeSheet = () => { setSheet(false); setForm(null); setChooser(false); };
  // „Am găsit ceva” din cardul arhivelor deschide editarea cu câmpul „Sursa informației” în față.
  const [toSource, setToSource] = useState(false);
  const [done, setDone] = useState<string | null>(null);
  const [toggling, startToggle] = useTransition();
  const fam = family(graph, p.id);
  const kin = ego && ego.id !== p.id ? kinship(graph, ego.id, p.id) : null;
  const canEdit = isEditor || (canAdd && (p.createdBy === meId || p.claimedBy === meId));
  const by = (ids: string[]) => ids.map((id) => people[id]).filter(Boolean);
  const hasFather = fam.parents.some((id) => people[id]?.sex === "M"), hasMother = fam.parents.some((id) => people[id]?.sex === "F");
  const father = by(fam.parents).find((x) => x.sex === "M"), mother = by(fam.parents).find((x) => x.sex === "F");
  // Pentru „Schimbă mama”: soțiile tatălui (și invers), ca să alegi mama copiilor din altă căsătorie.
  const partnersOf = (x: PersonView | undefined, sex: "M" | "F") => (x ? by(graph.partners.get(x.id) ?? []).filter((y) => y.sex === sex) : []);
  const finished = (msg: string) => { setForm(null); setDone(msg); onChanged(); };
  // Soții în ordinea căsătoriilor; cei discreți nu se numesc aici, copiii lor apar „din altă relație”.
  const drawn = (id: string) => !!people[id] && !people[id].discreet;
  const spouseIds = unionsOf(graph, p.id).map((u) => u.spouse).filter((s): s is string => !!s && !!people[s]);
  const shownSpouses = by(spouseIds.filter(drawn));
  const kidsBy = childrenByUnion(graph, drawn, p.id);
  // „A crescut-o”: cine l-a crescut pe lângă părinți (mama vitregă, bunicii) și pe cine a crescut el.
  const rl = raisedLinks(graph, raised, p.id);
  const raisedFor = () => {
    const c = carerCandidates(graph, p.id, drawn);
    const step = c.step.map((id) => ({ p: people[id], via: by(fam.parents).find((par) => (graph.partners.get(par.id) ?? []).includes(id))! })).filter((s) => s.p && s.via);
    const near = new Set([...c.step, ...c.grand, ...c.aunts]);
    const skip = new Set([p.id, ...fam.parents, ...rl.carers]);
    const others = Object.values(people).filter((x) => !near.has(x.id) && !skip.has(x.id) && !x.discreet).sort((a, b) => a.name.localeCompare(b.name));
    return { step, family: by([...c.grand, ...c.aunts].filter((x) => !skip.has(x))), others };
  };
  // Pentru „+ Copil”: întâi soțul/soția de acum (ultima căsătorie desenată), apoi ceilalți.
  const childPartners = [...by(spouseIds.filter(drawn)).reverse(), ...by(spouseIds.filter((s) => !drawn(s))).reverse()];
  // O mamă (un tată) nouă, adăugată ca persoană nouă lângă un tată (o mamă) care are deja soție (soț) în desen, e dintr-o altă relație: o propunem discretă.
  // (Soția de acum se alege din „Schimbă mama”, nu se adaugă din nou.)
  const discreetFor = (k: RelKind) => {
    const op = k === "mother" ? father : k === "father" ? mother : undefined;
    return !!op && (graph.partners.get(op.id) ?? []).some((sp) => drawn(sp) && sp !== p.id);
  };
  const half = (x: PersonView) => {
    const via = halfBy(graph, p.id, x.id);
    return via ? t("halfVia", { via }) : "";
  };
  // Cine ar putea fi deja în arbore când adaugi o rudă: soțiile tatălui (mamele fraților) la „+ Mamă”, soții la „+ Soț”, copiii la „+ Copil”, frații la „+ Frate”.
  const lookalikesFor = (k: RelKind): PersonView[] => {
    if (k === "mother" || k === "father") {
      const ids = new Set<string>();
      for (const par of fam.parents) for (const c of [...(graph.partners.get(par) ?? []), ...(graph.children.get(par) ?? []).flatMap((x) => graph.parents.get(x) ?? [])]) ids.add(c);
      for (const sib of fam.siblings) for (const pp of graph.parents.get(sib) ?? []) ids.add(pp);
      return by([...ids]).filter((x) => x.sex === (k === "mother" ? "F" : "M") && !fam.parents.includes(x.id) && x.id !== p.id);
    }
    if (k === "spouse") return by([...new Set([...fam.partners, ...fam.children.flatMap((c) => graph.parents.get(c) ?? [])])].filter((x) => x !== p.id));
    return by(k === "child" ? fam.children : fam.siblings);
  };
  const useExistingFor = (k: RelKind) => (k === "mother" || k === "father")
    ? async (x: PersonView) => (await setParent(treeId, p.id, k, x.id)).error ?? null
    : undefined;
  const toggleDiscreet = () => startToggle(async () => {
    const r = await setDiscreet(treeId, p.id, !p.discreet);
    if (r.error) setDone(r.error);
    else finished(p.discreet ? t("discreetOff", { name: p.givenName }) : t("discreetOn", { name: p.givenName, sex: p.sex }));
  });

  const formEl = form && (form === "edit"
    ? <PersonForm mode="edit" treeId={treeId} person={p} focusSource={toSource} onDone={() => { setToSource(false); finished(t("saved")); }} onCancel={() => { setToSource(false); setForm(null); }} />
    : <PersonForm key={form} mode="add" kind={form} treeId={treeId} anchor={p} partners={childPartners} shareWith={shareFor(graph, people, p.id, form)} discreet={discreetFor(form)}
        lookalikes={lookalikesFor(form)} useExisting={useExistingFor(form)} compact={sheet ? tg("moreDetails") : undefined}
        onDone={(msg) => finished(msg ?? t("added"))} onCancel={() => setForm(null)} />);
  if (formEl && !sheet) return formEl;
  const pick = (k: RelKind) => { setChooser(false); setForm(k); };
  const chooserEl = (
    <div className="add-chooser" role="group" aria-label={tg("addFor", { name: p.givenName })}>
      {!sheet && <p style={{ margin: "0 0 8px" }}><b>{tg("addFor", { name: p.givenName })}</b></p>}
      <div className="actions" style={{ flexWrap: "wrap", marginTop: 0 }}>
        {!hasFather && <button className="btn" onClick={() => pick("father")}>+ {t("addFather")}</button>}
        {!hasMother && <button className="btn" onClick={() => pick("mother")}>+ {t("addMother")}</button>}
        <button className="btn" onClick={() => pick("spouse")}>+ {t("addSpouse")}</button>
        <button className="btn" onClick={() => pick("child")}>+ {t("addChild")}</button>
        <button className="btn" onClick={() => pick("sibling")}>+ {t("addSibling")}</button>
      </div>
      {!sheet && <p className="muted" style={{ margin: "8px 0 0", fontSize: 13 }}>{tg("addHint")}</p>}
    </div>
  );
  // Cine e în arbore, pentru „Lângă cine?”: întâi persoana din centru, apoi ceilalți după nume.
  const anchors = sheet ? Object.values(people).filter((x) => !x.discreet).sort((a, b) => (b.id === ego?.id ? 1 : 0) - (a.id === ego?.id ? 1 : 0) || a.name.localeCompare(b.name)) : [];
  const sheetEl = sheet && (
    <AddSheet title={tg("addFor", { name: p.givenName })} closeLabel={tg("close")} onClose={closeSheet} onEscape={form ? () => setForm(null) : closeSheet}>
      {!form && onAskAdd && anchors.length > 1 && (
        <label className="add-anchor">{tg("nextTo")}
          <select value={p.id} onChange={(e) => onAskAdd(e.target.value)}>
            {anchors.map((x) => <option key={x.id} value={x.id}>{x.name}{x.birthYear ? ` (${x.birthYear})` : ""}</option>)}
          </select>
        </label>
      )}
      {!form && done && <p className="add-done" role="status">✓ {done}</p>}
      {formEl || chooserEl}
      {!form && done && <div className="actions" style={{ marginTop: 0 }}><button className="btn primary" onClick={closeSheet}>{tg("finish")}</button></div>}
    </AddSheet>
  );

  const group = (label: string, list: PersonView[], note?: (x: PersonView, i: number) => string) => list.length > 0 && (
    <div key={label} style={{ display: "contents" }}><dt>{label}</dt><dd>{list.map((x, i) => {
      const n = note?.(x, i);
      return <button key={x.id} onClick={() => onSelect(x.id)}>{x.name}{x.birthYear ? ` (${x.birthYear})` : ""}{n ? ` · ${n}` : ""}</button>;
    })}</dd></div>
  );

  return (
    <>
      {/* Capul fișei (Daniel, 25.11.2026, stilul „Panou cald”): banda maro cu poza, numele, semnele și rudenia. */}
      <div className="pp-cover">
      <div className="section-label" style={{ marginTop: 0 }}>{t("cardTitle")}</div>
      <div className="person-head">
        <Avatar p={p} size={72} />
        <div>
          <h2>{p.name}</h2>
          <div className="meta">{p.birthSurname ? `${t("bornAs", { sex: p.sex, surname: p.birthSurname })} · ` : ""}{lifeDates(p, locale)}</div>
          <Link href={`/arbore/${treeId}/persoana/${p.id}`} style={{ fontSize: 14 }}>{p.living ? t("openProfileLiving") : t("openProfile")}</Link>
          {storageEnabled && (canEdit || (canAdd && !p.photoId)) && (
            <div style={{ fontSize: 14 }}><PhotoPick key={p.id} treeId={treeId} p={p} onDone={() => { setDone(t("photoSet", { name: p.givenName })); onChanged(); }} /></div>
          )}
        </div>
      </div>
      <div className="chips">
        {p.living ? <span className="chip priv">{t("chipLiving")}</span> : <span className="chip">{t("chipDeceased", { sex: p.sex })}</span>}
        {p.claimed && <span className="chip ok">{t("chipClaimed")}</span>}
        {p.approx && <span className="chip">{t("chipApprox")}</span>}
        {p.discreet && <span className="chip">{t("chipDiscreet", { sex: p.sex })}</span>}
        {canEdit && fam.partners.length > 0 && (p.discreet || fam.children.length > 0) && (
          <button className="linklike" style={{ fontSize: 13 }} disabled={toggling} onClick={toggleDiscreet}
            title={p.discreet ? t("showAgainTitle") : t("hideTitle")}>
            {p.discreet ? t("showAgain") : t("hide")}
          </button>
        )}
      </div>
      {kin && ego && (
        <div className="kin">
          {t.rich("kinFor", { name: ego.givenName, kin: kinLabel(kin.term, kin.sex, locale), b: (c) => <b>{c}</b> })}
          {kin.degree ? ` · ${t("kinDegree", { degree: degreeWord(kin.degree, locale) })}` : kin.degree === null ? ` · ${t("kinAffinity")}` : ""}
          {kin.degree !== null && kin.degree > CLOSE_KIN_DEGREE && ` · ${t("kinBeyondSeventh")}`}
          {kin.ancestor && kin.up > 0 && kin.down > 0 && people[kin.ancestor] && (
            <div style={{ fontSize: 13, marginTop: 4 }}>
              {t("commonAncestor")} <button className="linklike" onClick={() => onSelect(kin.ancestor!)}>{people[kin.ancestor].name}</button>
              {people[kin.ancestor].birthPlace ? `, ${t("fromPlace", { place: people[kin.ancestor].birthPlace! })}` : ""}{people[kin.ancestor].birthYear ? `, ${t("bornYear", { year: String(people[kin.ancestor].birthYear), sex: people[kin.ancestor].sex })}` : ""}
            </div>
          )}
        </div>
      )}
      {!kin && ego && ego.id !== p.id && <div className="kin">{t("noKin", { name: ego.givenName })}</div>}
      </div>
      <dl className="facts" style={{ marginTop: 10 }}>
        {(() => {
          // Locul duce pe harta neamului, la satul acela, cu toți cei de acolo.
          const place = (text: string | null, country: string | null, fallback = "") => {
            const w = where(text, country) || fallback, k = placeKey(text, country);
            return w && k ? <Link href={`/arbore/${treeId}/harta?loc=${encodeURIComponent(k)}`} title={t("placeOnMap")}>{w}</Link> : w;
          };
          const fact = (date: string | null, pl: React.ReactNode) => (date || pl ? <>{date}{date && pl ? ", " : ""}{pl}</> : null);
          const born = fact(p.birthText, place(p.birthPlace, p.birthCountry));
          const died = fact(p.deathText, place(p.deathPlace, p.deathCountry));
          const lives = p.living ? place(p.residencePlace, p.residenceCountry, p.residenceCountry ?? "") : null;
          return <>{born && <><dt>{t("born", { sex: p.sex })}</dt><dd>{born}</dd></>}{died && <><dt>{t("died", { sex: p.sex })}</dt><dd>{died}</dd></>}{lives && <><dt>{t("livesIn")}</dt><dd>{lives}</dd></>}</>;
        })()}
        {p.occupation && <><dt>{t("occupation")}</dt><dd>{p.occupation}</dd></>}
      </dl>
      <div className="section-label">{t("whatWeKnow", { name: p.givenName })}</div>
      {p.biography ? <p className="bio">{p.biography}</p> : <p className="muted" style={{ margin: 0, fontSize: 14 }}>{canEdit ? t("nothingYetEdit") : t("nothingYet")}</p>}
      {p.notes && <><div className="section-label">{t("notes")}</div><p className="notes">{p.notes}</p></>}
      <InfoSource label={tArch("sourceLabel")} text={p.infoSource} url={p.infoSourceUrl} />
      <TimesStory p={p} origin={origin} loading={originsLoading} />
      {archiveSources && archiveSources.length > 0 && (
        <ArchiveHint key={`ah${p.id}`} treeId={treeId} p={p} parents={fam.parents.length} partners={fam.partners.length} origin={origin} loading={originsLoading}
          sources={archiveSources} canEdit={canEdit} dismissed={(archiveDismissed ?? []).includes(p.id)}
          onFound={() => { setToSource(true); setForm("edit"); }} />
      )}
      <div className="actions">
        {canEdit && <button className="btn primary" onClick={() => setForm("edit")}>{t("edit")}</button>}
        {canAdd && <button className="btn" aria-expanded={chooser} onClick={() => setChooser((c) => !c)}>{tg("addRelative")}</button>}
        {ego?.id !== p.id && <button className="btn" onClick={() => onCenter(p.id)}>{t("putInCentre")}</button>}
        {(isEditor || (canAdd && p.createdBy === meId)) && (!p.claimed || p.claimedBy === meId) && ego?.id !== p.id &&
          <DeletePerson key={`del${p.id}`} treeId={treeId} p={p} onDeleted={() => { onSelect(ego?.id ?? p.id); finished(t("deleted", { name: p.name, sex: p.sex })); }} />}
        {isEditor && <MergeWith key={`mg${p.id}`} treeId={treeId} p={p} candidates={mergeCandidates(graph, people, p)} onDone={onMerged} />}
      </div>
      {canAdd && chooser && !sheet && chooserEl}
      {sheetEl}
      {done && <p className="muted" style={{ fontSize: 14 }}>{done}</p>}
      {aiEnabled && canAdd && !p.living && <BiographySuggest key={`bio-${p.id}`} treeId={treeId} personId={p.id} canSave={isEditor} onSaved={onChanged} />}

      <div className="section-label">{t("relatives")}</div>
      <dl className="rel-group rel">
        {group(t("parents"), by(fam.parents))}
        {group(t("raisedBy", { sex: p.sex }), by(rl.carers))}
        {group(t("spouses", { count: shownSpouses.length, sex: p.sex }), shownSpouses,
          shownSpouses.length > 1 ? (_, i) => t("marriageNth", { n: i + 1 }) : undefined)}
        {kidsBy.named.length > 0
          ? <>
              {kidsBy.named.map((u) => group(t("childrenWith", { name: people[u.spouse]?.givenName ?? "", count: u.children.length }), by(u.children)))}
              {group(t("otherRelation", { count: kidsBy.other.length }), by(kidsBy.other))}
            </>
          : group(t("children", { count: fam.children.length }), by(kidsBy.other))}
        {group(fam.children.length ? t("raisedAlso") : t("raised"), by(rl.raised))}
        {group(t("siblings", { count: fam.siblings.length }), by(fam.siblings), half)}
      </dl>
      {canAdd && parentsFromSiblings(graph, p.id, (id) => isPlaceholder(people[id]?.givenName ?? ""), (id) => !!people[id]?.discreet).map((s) => people[s.id] && (
        <SiblingsParents key={`sp${p.id}${s.role}`} treeId={treeId} p={p} role={s.role} parent={people[s.id]} current={s.current ? people[s.current] : undefined}
          alsoFor={s.current ? by((graph.children.get(s.current) ?? []).filter((c) => c !== p.id)) : []} onDone={finished} />
      ))}
      {canAdd && by(fam.partners).map((sp) => {
        // Copiii soțului/soției care au un singur părinte trecut: propunem să fie și ai acestei persoane.
        const kids = by(graph.children.get(sp.id) ?? []).filter((c) => (graph.parents.get(c.id) ?? []).length === 1 && c.id !== p.id);
        return kids.length > 0 && <SpouseChildren key={`sc${sp.id}`} treeId={treeId} p={p} spouse={sp} kids={kids} onDone={finished} />;
      })}
      {!fam.parents.length && !fam.partners.length && !fam.children.length && <p className="muted" style={{ margin: 0, fontSize: 14 }}>{t("noRelatives")}</p>}
      {isEditor && <Checks inline treeId={treeId} people={people} onDone={onChecked}
        checks={checks.filter((c) => Object.values(c).some((v) => v === p.id || (Array.isArray(v) && v.some((x) => x === p.id || (typeof x === "object" && x?.person === p.id)))))} />}
      {isEditor && <Duplicates inline treeId={treeId} pairs={pairs.filter((d) => d.keep === p.id || d.drop === p.id)} people={people}
        kids={(id) => graph.children.get(id)?.length ?? 0} onDone={onMerged} />}
      {canAdd && (
        <div className="actions" style={{ flexWrap: "wrap" }}>
          {!hasFather && <button className="btn" onClick={() => setForm("father")}>+ {t("addFather")}</button>}
          {!hasMother && <button className="btn" onClick={() => setForm("mother")}>+ {t("addMother")}</button>}
          <button className="btn" onClick={() => setForm("spouse")}>+ {t("addSpouse")}</button>
          <button className="btn" onClick={() => setForm("child")}>+ {t("addChild")}</button>
          <button className="btn" onClick={() => setForm("sibling")}>+ {t("addSibling")}</button>
        </div>
      )}
      {canAdd && (
        <div className="actions" style={{ flexWrap: "wrap" }}>
          {(mother || father) && <ParentChange key={`m${p.id}`} treeId={treeId} p={p} role="mother" current={mother} candidates={partnersOf(father, "F")} onAddNew={() => setForm("mother")} onChanged={finished} />}
          {(father || mother) && <ParentChange key={`f${p.id}`} treeId={treeId} p={p} role="father" current={father} candidates={partnersOf(mother, "M")} onAddNew={() => setForm("father")} onChanged={finished} />}
          <RaisedBy key={`r${p.id}`} treeId={treeId} p={p} carers={by(rl.carers)} {...raisedFor()} onChanged={finished} />
        </div>
      )}

      <div className="section-label">{t("album")}</div>
      <Album p={p} treeId={treeId} canEdit={canAdd} onChanged={onChanged} />
      {storageEnabled && canAdd && <DocumentUpload key={`doc-${p.id}`} treeId={treeId} personId={p.id} personName={p.givenName} onUploaded={onChanged} />}
      {p.living && !p.claimed && canInvite && (
        <>
          <div className="section-label">{t("unclaimed")}</div>
          <p className="muted" style={{ margin: "0 0 8px", fontSize: 14 }}>{t("unclaimedText", { name: p.givenName, sex: p.sex })}</p>
          <InvitePanel key={p.id} treeId={treeId} personId={p.id} personName={p.givenName} />
        </>
      )}
    </>
  );
}

/** Neamul persoanei din centru pe grade de rudenie: I–VII nominal, dincolo de VII grupat după ascendentul comun și locul lui. */
function KinByDegree({ graph, people, ego, onSelect }: { graph: Graph; people: Record<string, PersonView>; ego: PersonView; onSelect: (id: string) => void }) {
  const t = useTranslations("Tree");
  const locale = useLocale();
  const [open, setOpen] = useState<number | null>(null);
  // Rudele prin alianță fără cei discreți (o fostă soție apare doar în fișele copiilor ei).
  const { byDegree, affinity } = useMemo(() => {
    const r = relativesByDegree(graph, ego.id);
    return { byDegree: r.byDegree, affinity: r.affinity.filter((x) => !people[x.id]?.discreet) };
  }, [graph, ego.id, people]);
  const degrees = [...byDegree.keys()].sort((a, b) => a - b);
  const close = degrees.filter((d) => d <= CLOSE_KIN_DEGREE);
  const far = degrees.filter((d) => d > CLOSE_KIN_DEGREE).flatMap((d) => byDegree.get(d)!);
  const farGroups = new Map<string, number>();
  for (const { k } of far) {
    const a = k.ancestor && people[k.ancestor];
    if (!a) continue;
    const key = a.birthPlace ? t("nameFrom", { name: a.name, place: a.birthPlace }) : a.name;
    farGroups.set(key, (farGroups.get(key) ?? 0) + 1);
  }
  const chips = (list: { id: string; k: Kinship }[]) => (
    <dd>{list.filter((x) => people[x.id]).map((x) => {
      const label = kinLabel(x.k.term, x.k.sex, locale);
      return <button key={x.id} onClick={() => onSelect(x.id)} title={label}>{people[x.id].name} · {label}</button>;
    })}</dd>
  );
  return (
    <div className="card">
      <div className="section-label" style={{ marginTop: 0 }}>{t("byDegreeTitle", { name: ego.name })}</div>
      <dl className="rel-group rel">
        {close.map((d) => (
          <div key={d} style={{ display: "contents" }}>
            <dt><button className="linklike" onClick={() => setOpen(open === d ? null : d)}>{t("degreeCount", { degree: degreeWord(d, locale), count: byDegree.get(d)!.length })}</button></dt>
            {open === d ? chips(byDegree.get(d)!) : <dd className="muted" style={{ fontSize: 13, paddingTop: 4 }}>{byDegree.get(d)!.slice(0, 4).map((x) => people[x.id]?.givenName).join(", ")}{byDegree.get(d)!.length > 4 ? "…" : ""}</dd>}
          </div>
        ))}
        {affinity.length > 0 && (
          <>
            <dt><button className="linklike" onClick={() => setOpen(open === 0 ? null : 0)}>{t("affinityCount", { count: affinity.length })}</button></dt>
            {open === 0 ? chips(affinity) : <dd className="muted" style={{ fontSize: 13, paddingTop: 4 }}>{t("affinityHint")}</dd>}
          </>
        )}
      </dl>
      {far.length > 0 && (
        <p className="muted" style={{ fontSize: 14, margin: "10px 0 0" }}>
          {t("beyond", { count: far.length, groups: [...farGroups].map(([k, n]) => t("beyondGroup", { name: k, count: n })).join("; ") })}
        </p>
      )}
      <p className="muted" style={{ fontSize: 13, margin: "8px 0 0" }}>{t("degreeHelp")}</p>
    </div>
  );
}

/** Fereastra „Pe cine adaugi lângă …?”: în mijlocul ecranului pe calculator, de jos în sus pe telefon. Esc întâi închide formularul, apoi fereastra. */
function AddSheet({ title, closeLabel, onClose, onEscape, children }: { title: string; closeLabel: string; onClose: () => void; onEscape: () => void; children: React.ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const d = ref.current;
    if (d && !d.open) d.showModal?.();
    return () => { if (d?.open) d.close(); };
  }, []);
  return (
    <dialog ref={ref} className="tree-guide add-sheet" aria-labelledby="add-sheet-title" onCancel={(e) => { e.preventDefault(); onEscape(); }}>
      <div className="tg-in">
        <div className="tg-head">
          <h2 id="add-sheet-title" className="tg-title">{title}</h2>
          <button type="button" className="tg-x" onClick={onClose} aria-label={closeLabel} title={closeLabel}>✕</button>
        </div>
        {children}
      </div>
    </dialog>
  );
}
