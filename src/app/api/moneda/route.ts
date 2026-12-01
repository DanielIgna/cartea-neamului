import { NextResponse, type NextRequest } from "next/server";
import { isLocale } from "@/i18n/locales";
import { publicPlanSettings } from "@/lib/plan-cache";
import { currencyFor, rateOf } from "@/lib/plati";

/**
 * Moneda în care vede prețurile vizitatorul (Daniel, 01.12.2026): paginile publice vin gata făcute din cache, la fel pentru
 * toți, cu prețuri în euro; pagina întreabă aici, din browser, și le trece în dolari, dolari canadieni, lire sau franci
 * (src/components/PreturiLocale.tsx). Aceeași regulă ca la plată (currencyFor), deci omul plătește exact ce a văzut.
 * Nu se scrie nimic și nu se pune niciun cookie; se folosește doar țara din care vine cererea.
 */
export async function GET(req: NextRequest) {
  const l = req.nextUrl.searchParams.get("l") ?? "";
  const s = await publicPlanSettings();
  const cur = isLocale(l) ? currencyFor(l, req.headers.get("x-vercel-ip-country"), s) : "eur";
  const local = cur !== "eur" && cur !== "ron";
  return NextResponse.json(local ? { cur, rate: rateOf(cur, s) } : { cur: null }, {
    headers: { "Cache-Control": "private, max-age=3600", Vary: "x-vercel-ip-country" },
  });
}
