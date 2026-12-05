import IstoriaNeamului, { istoriaNeamuluiMetadata } from "@/components/continut/IstoriaNeamului";

export const generateMetadata = istoriaNeamuluiMetadata;

/** Pagina pilon „Istoria Neamului” pentru cine are sesiune; vizitatorii și roboții primesc varianta gata făcută din app/(public)/pub/[v]/istoria-neamului. */
export default function Page() {
  return <IstoriaNeamului />;
}
