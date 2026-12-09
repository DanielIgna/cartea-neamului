import Link from "next/link";
import { ALEGERE_PATH } from "@/lib/seo/aeo-pagini";
import { HUB_PATH } from "@/lib/seo/ghid-comparatie-nav";

/**
 * Legăturile dintre clustere (Daniel, 09.12.2026, audit SEO): pe paginile de nume, localități, unelte și glosar, câteva legături
 * potrivite spre celelalte grupe (ghid, glosar, unealtă) și spre comparația „arbore online vs. desenat de mână” cu prețurile.
 * Cel mult 5 legături, aceleași pentru tot tipul de pagină, fără liste lungi. Doar în română (paginile acestea sunt în română).
 */
export type ClusterKind = "nume" | "localitate" | "unealta" | "glosar";

type L = { href: string; text: string };
const HUB: L = { href: HUB_PATH, text: "Arbore genealogic online sau desenat de mână: comparație, pachete și prețuri" };
const ALEGE: L = { href: ALEGERE_PATH, text: "Cel mai bun site de arbore genealogic: cum alegi" };

const LINKS: Record<ClusterKind, L[]> = {
  nume: [
    { href: "/ghid/cum-incepi-arborele-genealogic", text: "Cum începi arborele genealogic, pas cu pas" },
    { href: "/glosar/spita-neamului", text: "Ce este spița neamului" },
    { href: "/unelte/calculator-grad-de-rudenie", text: "Calculatorul de rudenie: ce grad sunteți" },
    HUB,
  ],
  localitate: [
    { href: "/ghid/cum-citesti-un-registru-parohial", text: "Cum citești un registru parohial vechi" },
    { href: "/glosar/registru-parohial", text: "Ce este un registru parohial" },
    { href: "/unelte/intrebari-pentru-bunici-pdf", text: "Întrebări pentru bunici, de tipărit gratuit" },
    HUB,
  ],
  unealta: [
    { href: "/ghid/arbore-genealogic-gratuit-online-pas-cu-pas", text: "Arbore genealogic gratuit online, pas cu pas" },
    { href: "/glosar/spita-neamului", text: "Ce este spița neamului" },
    HUB,
    ALEGE,
  ],
  glosar: [
    { href: "/ghid/cum-incepi-arborele-genealogic", text: "Cum începi arborele genealogic, pas cu pas" },
    { href: "/unelte/calculator-grad-de-rudenie", text: "Calculatorul de rudenie" },
    HUB,
  ],
};

export const clusterLinks = (k: ClusterKind, self?: string) => LINKS[k].filter((l) => l.href !== self);

export default function LegaturiCluster({ kind, self }: { kind: ClusterKind; self?: string }) {
  const links = clusterLinks(kind, self);
  return (
    <nav className="card" aria-label="Mai departe">
      <h2 style={{ marginTop: 0 }}>Mai departe</h2>
      <ul className="hub-list">{links.map((l) => <li key={l.href}><Link href={l.href}>{l.text}</Link></li>)}</ul>
    </nav>
  );
}
