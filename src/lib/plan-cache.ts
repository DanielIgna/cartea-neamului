import { unstable_cache } from "next/cache";
import { db } from "@/db";
import { DEFAULT_SETTINGS, PLANS_TAG, planSettings, type PlanSettings } from "@/lib/plans";

/** 6 ore (Daniel, 16.12.2026, ca baza Neon să doarmă): o salvare din Admin golește oricum cache-ul pe loc (PLANS_TAG). */
export const PLAN_CACHE_SECONDS = 21_600;

const cached = unstable_cache(() => planSettings(db), ["plan-settings"], { tags: [PLANS_TAG], revalidate: PLAN_CACHE_SECONDS });

/** Ultimele prețuri citite cu bine pe serverul acesta: dacă baza nu răspunde, se arată ele, nu valorile de pornire. */
let lastGood: PlanSettings | null = null;

/**
 * Prețurile și plafoanele din Admin → Manager control pentru paginile publice: în cache 6 ore, golit pe loc la salvare.
 * Dacă baza nu răspunde (sau la construirea fără bază, verificarea de pe GitHub): ultimele prețuri bune, altfel valorile din cod.
 * O eroare nu rămâne în cache.
 */
export const publicPlanSettings = (): Promise<PlanSettings> =>
  cached().then((s) => (lastGood = s), () => lastGood ?? DEFAULT_SETTINGS);
