import PaginaAeo, { paginaAeoMetadata } from "@/components/PaginaAeo";

export const generateMetadata = () => paginaAeoMetadata("despre");

/** Pagina-răspuns AEO pentru cine are sesiune; vizitatorii și roboții primesc varianta gata făcută din app/(public)/pub/[v]. */
export default function Page() {
  return <PaginaAeo kind="despre" />;
}
