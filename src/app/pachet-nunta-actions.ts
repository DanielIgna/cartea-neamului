"use server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { db } from "@/db";
import { currentUser } from "@/lib/access";
import { adminReady } from "@/lib/admin-access";
import { BUNDLE_MANAGE_PATH, BUNDLE_SIZES, parseSettings } from "@/lib/pachet-nunta";
import { bundleByToken, resendBundleMail, saveBundleSettings, updateBundle } from "@/lib/pachet-nunta-server";
import { siteOrigin } from "@/lib/site";

/* ---------- Pagina mirilor (linkul privat) ---------- */

const back = (token: string, q: string) => redirect(`${BUNDLE_MANAGE_PATH}/${token}?${q}`);

export async function updateBundleAction(form: FormData) {
  const token = String(form.get("token") ?? "");
  const b = await bundleByToken(db, token);
  if (!b) redirect("/pachet-nunta");
  const r = await updateBundle(db, b!, form);
  back(token, r === "ok" ? "salvat=1" : "eroare=data");
}

export async function resendBundleAction(form: FormData) {
  const token = String(form.get("token") ?? "");
  const b = await bundleByToken(db, token);
  if (!b) redirect("/pachet-nunta");
  const r = await resendBundleMail(db, b!, await siteOrigin());
  back(token, `trimis=${r}`);
}

/* ---------- Admin → Pachet de nuntă ---------- */

export async function saveBundleSettingsAction(form: FormData) {
  const me = await currentUser();
  if (!me || !(await adminReady(me))) redirect("/");
  const num = (k: string) => Number(String(form.get(k) ?? "").replace(",", "."));
  const prices = Object.fromEntries(BUNDLE_SIZES.map((n) => [String(n), { lei: num(`lei_${n}`), eur: num(`eur_${n}`) }]));
  const s = parseSettings({ on: form.get("on") === "on", prices });
  await saveBundleSettings(db, s, me!.id);
  revalidatePath("/admin/pachet-nunta");
  revalidatePath("/pachet-nunta");
  redirect("/admin/pachet-nunta?ok=1");
}
