import type { Metadata } from "next";
import { publicPageMetadata } from "@/lib/page-metadata";
import { ABSOLVIRE_ARTICLE as A } from "@/lib/studiouri-articole";
import { StudioArticlePage } from "@/components/StudiouriPagini";

export async function generateMetadata(): Promise<Metadata> {
  return publicPageMetadata({ path: A.path, title: A.metaTitle, description: A.metaDescription, locales: ["ro"] });
}

/** Pagina SEO a studiourilor partenere (Daniel, 02.12.2026); textul e în src/lib/studiouri-articole.ts. */
export default function StudioAbsolvire() {
  return <StudioArticlePage a={A} />;
}
