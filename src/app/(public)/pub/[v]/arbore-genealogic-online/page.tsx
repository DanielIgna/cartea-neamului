import type { Metadata } from "next";
import GhidComparatie, { ghidComparatieMetadata } from "@/components/GhidComparatie";
import { readVariant, type VariantParams } from "@/lib/public-variant-server";
export const dynamic = "force-static";
export const revalidate = 86400;

export async function generateMetadata(props: VariantParams): Promise<Metadata> {
  await readVariant(props);
  return ghidComparatieMetadata();
}

/** Aceeași pagină ca /arbore-genealogic-online, gata făcută pentru vizitatorii fără cont, în fiecare limbă. */
export default async function PublicPage(props: VariantParams) {
  await readVariant(props);
  return <GhidComparatie />;
}
