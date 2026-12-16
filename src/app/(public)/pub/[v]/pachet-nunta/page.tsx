import type { Metadata } from "next";
import PachetNuntaPage, { generateMetadata as siteMetadata } from "@/app/(site)/pachet-nunta/page";
import { readVariant, type VariantParams } from "@/lib/public-variant-server";
export const dynamic = "force-static";
export const revalidate = 86400;

export async function generateMetadata(props: VariantParams): Promise<Metadata> {
  await readVariant(props);
  return siteMetadata();
}

/** Pachetul de nuntă gata făcut pentru vizitatori (fără ?p= și fără erori; cu ele pagina se face pe loc). */
export default async function PublicPachetNunta(props: VariantParams) {
  await readVariant(props);
  return <PachetNuntaPage />;
}
