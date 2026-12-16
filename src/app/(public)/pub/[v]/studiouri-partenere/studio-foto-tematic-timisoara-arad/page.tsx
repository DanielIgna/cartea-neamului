import type { Metadata } from "next";
import Page, { generateMetadata as siteMetadata } from "@/app/(site)/studiouri-partenere/studio-foto-tematic-timisoara-arad/page";
import { readVariant, type VariantParams } from "@/lib/public-variant-server";
export const dynamic = "force-static";
export const revalidate = 86400;

export async function generateMetadata(props: VariantParams): Promise<Metadata> {
  await readVariant(props);
  return siteMetadata();
}

/** Varianta gata făcută pentru vizitatori. */
export default async function PublicStudioZona(props: VariantParams) {
  await readVariant(props);
  return <Page />;
}
