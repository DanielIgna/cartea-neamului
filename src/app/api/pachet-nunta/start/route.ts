import { db } from "@/db";
import { isLocale, localizedPath, type Locale } from "@/i18n/locales";
import { BUNDLE_PATH } from "@/lib/pachet-nunta";
import { bundleOpen, bundleSettings, createBundleCheckout, parseBundleForm } from "@/lib/pachet-nunta-server";
import { REF_COOKIE, partnerByRef } from "@/lib/parteneri-crm";
import { siteOrigin } from "@/lib/site";

/**
 * „Plătește și primește codurile” de pe /pachet-nunta: fără cont. Prețul vine din setări după limba paginii (lei pe română,
 * euro în rest), niciodată din formular. Partenerul (sala, fotograful): din formular (?p=) sau din cookie-ul de recomandare.
 */
export async function POST(req: Request) {
  const origin = await siteOrigin();
  const form = await req.formData();
  const l = form.get("locale");
  const locale: Locale = isLocale(l) ? l : "ro";
  const ref = String(form.get("p") ?? "").trim() || (req.headers.get("cookie") ?? "").match(new RegExp(`(?:^|;\\s*)${REF_COOKIE}=([A-Za-z0-9]{6})`))?.[1] || "";
  const back = (e: string) => Response.redirect(`${origin}${localizedPath(BUNDLE_PATH, locale)}?${new URLSearchParams({ eroare: e, ...(form.get("p") ? { p: String(form.get("p")) } : {}) })}#cumpara`, 303);
  const settings = await bundleSettings(db);
  if (!bundleOpen(settings)) return back("oprit");
  const r = parseBundleForm(form);
  if ("error" in r) return back(r.error);
  const p = ref ? await partnerByRef(db, ref).catch(() => null) : null;
  try {
    const url = await createBundleCheckout({ order: r.ok, locale, origin, settings, partner: p && p.etapa !== "respins" ? { id: p.id, ref: ref.toUpperCase() } : null });
    return Response.redirect(url, 303);
  } catch (e) {
    console.error("pachet-nunta start", e instanceof Error ? e.message : "Error");
    return back("1");
  }
}
