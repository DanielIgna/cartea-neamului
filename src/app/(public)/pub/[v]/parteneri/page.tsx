import type { Metadata } from "next";
import PartnersView from "@/components/PartnersView";
import { generateMetadata as siteMetadata } from "@/app/(site)/parteneri/page";
import { readVariant, type VariantParams } from "@/lib/public-variant-server";
import JsonLd from "@/components/JsonLd";
import { webPageJsonLd } from "@/lib/page-metadata";
import { getT } from "@/i18n/server";
export const dynamic = "force-static";
export const revalidate = 86400;

export async function generateMetadata(props: VariantParams): Promise<Metadata> {
  await readVariant(props);
  return siteMetadata();
}

/** Partenerii, gata făcuți pentru vizitatori (fără acordul cuiva intrat în cont). */
export default async function PublicPartners(props: VariantParams) {
  await readVariant(props);
  const t = await getT("PartnersPage");
  return <><JsonLd data={webPageJsonLd({ path: "/parteneri", title: t("metaTitle"), description: t("metaDescription") })} /><PartnersView state={null} /></>;
}
