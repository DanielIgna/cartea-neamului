import type { Metadata } from "next";
import { generateMetadata as siteMetadata } from "@/app/(site)/studiouri-partenere/page";
import { StudiosHubPage } from "@/components/StudiouriPagini";
import { readVariant, type VariantParams } from "@/lib/public-variant-server";
export const dynamic = "force-static";
export const revalidate = 86400;

export async function generateMetadata(props: VariantParams): Promise<Metadata> {
  await readVariant(props);
  return siteMetadata();
}

/** Studiourile partenere, gata făcută pentru vizitatori. */
export default async function PublicStudios(props: VariantParams) {
  await readVariant(props);
  return <StudiosHubPage />;
}
