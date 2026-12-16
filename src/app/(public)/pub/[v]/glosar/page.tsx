import type { Metadata } from "next";
import { HubPage, hubMetadata } from "@/components/continut/ArticlePages";
import { readVariant, type VariantParams } from "@/lib/public-variant-server";
export const dynamic = "force-static";
export const revalidate = 86400;

export async function generateMetadata(props: VariantParams): Promise<Metadata> {
  await readVariant(props);
  return hubMetadata("glosar", 1);
}

/** Hubul /glosar gata făcut pentru vizitatori (prima pagină; ?pagina=N merge la pagina făcută pe loc). */
export default async function PublicHub(props: VariantParams) {
  await readVariant(props);
  return <HubPage c="glosar" page={1} />;
}
