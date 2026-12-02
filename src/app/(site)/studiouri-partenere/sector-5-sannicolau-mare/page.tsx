import type { Metadata } from "next";
import { publicPageMetadata } from "@/lib/page-metadata";
import { SECTOR5_PATH, SECTOR5_TEXT } from "@/lib/studiouri";
import { Sector5Page } from "@/components/StudiouriPagini";

export async function generateMetadata(): Promise<Metadata> {
  return publicPageMetadata({ path: SECTOR5_PATH, title: SECTOR5_TEXT.metaTitle, description: SECTOR5_TEXT.metaDescription, locales: ["ro"] });
}

/** Studioul partener Sector 5 din Sânnicolau Mare (Etapa 1, Daniel 02.12.2026). */
export default function Sector5() {
  return <Sector5Page />;
}
