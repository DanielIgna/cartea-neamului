import type { Metadata } from "next";
import { publicPageMetadata } from "@/lib/page-metadata";
import { HUB_TEXT, STUDIO_HUB, isStudioKind, isPartnerCategory } from "@/lib/studiouri";
import { StudiosHubPage } from "@/components/StudiouriPagini";

export async function generateMetadata(): Promise<Metadata> {
  return publicPageMetadata({ path: STUDIO_HUB, title: HUB_TEXT.metaTitle, description: HUB_TEXT.metaDescription, locales: ["ro"] });
}

/** Studiourile partenere din țară + design tematic și implementare (Etapa 2, Daniel 02.12.2026). ?pentru=design alege formularul. */
export default async function StudiosHub({ searchParams }: { searchParams?: Promise<{ pentru?: string; cine?: string }> }) {
  const q = (await searchParams) ?? {};
  return <StudiosHubPage kind={isStudioKind(q.pentru) ? q.pentru : undefined} category={isPartnerCategory(q.cine) ? q.cine : undefined} />;
}
