import type { Metadata } from "next";
import PaginaAeo, { paginaAeoMetadata } from "@/components/PaginaAeo";
import { readVariant, type VariantParams } from "@/lib/public-variant-server";
export const dynamic = "force-static";
export const revalidate = 86400;

export async function generateMetadata(props: VariantParams): Promise<Metadata> {
  await readVariant(props);
  return paginaAeoMetadata("alegere");
}

/** Aceeași pagină ca /cel-mai-bun-site-arbore-genealogic, gata făcută pentru vizitatorii fără cont, în fiecare limbă. */
export default async function PublicPage(props: VariantParams) {
  await readVariant(props);
  return <PaginaAeo kind="alegere" />;
}
