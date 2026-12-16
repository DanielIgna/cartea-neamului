import type { Metadata } from "next";
import IstoriaNeamului, { istoriaNeamuluiMetadata } from "@/components/continut/IstoriaNeamului";
import { readVariant, type VariantParams } from "@/lib/public-variant-server";
export const dynamic = "force-static";
export const revalidate = 86400;

export async function generateMetadata(props: VariantParams): Promise<Metadata> {
  await readVariant(props);
  return istoriaNeamuluiMetadata();
}

/** Aceeași pagină ca /istoria-neamului, gata făcută pentru vizitatorii fără cont. */
export default async function PublicPage(props: VariantParams) {
  await readVariant(props);
  return <IstoriaNeamului />;
}
