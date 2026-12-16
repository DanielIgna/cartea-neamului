import type { Metadata } from "next";
import Page, { generateMetadata as siteMetadata } from "@/app/(site)/libertatea-de-a-crede/page";
import { readVariant, type VariantParams } from "@/lib/public-variant-server";
export const dynamic = "force-static";
export const revalidate = 86400;

export async function generateMetadata(props: VariantParams): Promise<Metadata> {
  await readVariant(props);
  return siteMetadata();
}

/** Aceeași pagină ca /libertatea-de-a-crede, gata făcută pentru vizitatorii fără cont (vezi ../layout.tsx). */
export default async function PublicPage(props: VariantParams) {
  await readVariant(props);
  return <Page />;
}
