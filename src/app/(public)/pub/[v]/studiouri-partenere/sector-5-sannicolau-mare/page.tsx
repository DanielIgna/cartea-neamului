import type { Metadata } from "next";
import { generateMetadata as siteMetadata } from "@/app/(site)/studiouri-partenere/sector-5-sannicolau-mare/page";
import { Sector5Page } from "@/components/StudiouriPagini";
import { readVariant, type VariantParams } from "@/lib/public-variant-server";
export const dynamic = "force-static";
export const revalidate = 86400;

export async function generateMetadata(props: VariantParams): Promise<Metadata> {
  await readVariant(props);
  return siteMetadata();
}

/** Pagina studioului Sector 5, gata făcută pentru vizitatori. */
export default async function PublicSector5(props: VariantParams) {
  await readVariant(props);
  return <Sector5Page />;
}
