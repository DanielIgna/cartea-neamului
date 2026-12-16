import type { Metadata } from "next";
import ProdusePage, { generateMetadata as siteMetadata } from "@/app/(site)/produse/page";
import { readVariant, type VariantParams } from "@/lib/public-variant-server";
export const dynamic = "force-static";
export const revalidate = 86400;

export async function generateMetadata(props: VariantParams): Promise<Metadata> {
  await readVariant(props);
  return siteMetadata();
}

/** Magazinul gata făcut pentru vizitatori; modelele și prețurile noi apar pe loc (salvarea din Admin reface pagina), altfel o dată pe zi. */
export default async function PublicProduse(props: VariantParams) {
  await readVariant(props);
  return <ProdusePage />;
}
