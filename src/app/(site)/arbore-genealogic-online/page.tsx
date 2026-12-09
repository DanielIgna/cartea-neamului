import GhidComparatie, { ghidComparatieMetadata } from "@/components/GhidComparatie";

export const generateMetadata = ghidComparatieMetadata;

/** „Ghid și comparație” pentru cine are sesiune; vizitatorii și roboții primesc varianta gata făcută din app/(public)/pub/[v]. */
export default function Page() {
  return <GhidComparatie />;
}
