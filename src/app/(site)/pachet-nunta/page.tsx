import type { Metadata } from "next";
import QRCode from "qrcode";
import { db } from "@/db";
import { getLocale } from "@/i18n/server";
import PachetNunta from "@/components/PachetNunta";
import { canonicalUrl, publicPageMetadata } from "@/lib/page-metadata";
import { BUNDLE_PATH } from "@/lib/pachet-nunta";
import { bundleText } from "@/lib/pachet-nunta-texte";
import { bundleOpen, bundleSettings } from "@/lib/pachet-nunta-server";
import { partnerByRef } from "@/lib/parteneri-crm";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const t = bundleText(locale);
  return publicPageMetadata({ path: BUNDLE_PATH, title: t.metaTitle, description: t.metaDescription, locale });
}

type Props = { searchParams?: Promise<Record<string, string | undefined>> };

/** Pachetul de nuntă (02.12.2026). ?p=<cod> = legătura unei săli sau a unui fotograf din City Partners; ?eroare= de la formular. */
export default async function PachetNuntaPage({ searchParams }: Props) {
  const q = (await searchParams) ?? {};
  const [locale, settings] = await Promise.all([getLocale(), bundleSettings(db)]);
  const p = q.p ? await partnerByRef(db, q.p).catch(() => null) : null;
  const partner = p && p.etapa !== "respins" ? { ref: q.p!.toUpperCase(), name: p.nume } : null;
  const demoQr = await QRCode.toString(canonicalUrl(BUNDLE_PATH), { type: "svg", margin: 0, errorCorrectionLevel: "M", color: { dark: "#2a1d17", light: "#ffffff" } }).catch(() => undefined);
  return <PachetNunta locale={locale} settings={settings} open={bundleOpen(settings)} error={q.eroare ?? null} partner={partner} demoQr={demoQr} />;
}
