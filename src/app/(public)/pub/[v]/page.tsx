import type { Metadata } from "next";
import Landing from "@/components/Landing";
import { generateMetadata as siteMetadata } from "@/app/(site)/page";
import { readVariant, type VariantParams } from "@/lib/public-variant-server";
export const dynamic = "force-static";
export const revalidate = 86400;

export async function generateMetadata(props: VariantParams): Promise<Metadata> {
  await readVariant(props);
  return siteMetadata();
}

/** Prima pagină pentru vizitatorii fără cont, gata făcută (vezi layout.tsx de alături). */
export default async function PublicHome(props: VariantParams) {
  await readVariant(props);
  return <Landing deleted={false} />;
}
