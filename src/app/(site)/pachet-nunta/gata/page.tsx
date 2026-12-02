import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { db } from "@/db";
import { getLocale } from "@/i18n/server";
import { PRIVATE_ROBOTS } from "@/lib/page-metadata";
import { BUNDLE_MANAGE_PATH, BUNDLE_PATH } from "@/lib/pachet-nunta";
import { bundleText } from "@/lib/pachet-nunta-texte";
import { bundleById, fetchBundleSession, fulfilBundle, manageToken } from "@/lib/pachet-nunta-server";
import { siteOrigin } from "@/lib/site";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  return { title: bundleText(await getLocale()).doneTitle, robots: PRIVATE_ROBOTS };
}

/**
 * După plată (Stripe trimite aici cu ?session_id=…): dacă webhook-ul n-a trecut încă pachetul, sesiunea se citește din Stripe și
 * pachetul (cu codurile) se trece de aici, o singură dată. Apoi omul merge pe linkul privat al pachetului.
 */
export default async function BundleDone({ searchParams }: { searchParams: Promise<Record<string, string | undefined>> }) {
  const id = (await searchParams).session_id ?? "";
  const valid = /^cs_[A-Za-z0-9_]{10,200}$/.test(id);
  let found = valid ? await bundleById(db, id).catch(() => null) : null;
  let pending = false;
  if (valid && !found) {
    const paid = await fetchBundleSession(id).catch(() => null);
    if (paid) found = (await fulfilBundle(db, paid, await siteOrigin())).bundle;
    else pending = true;
  }
  if (found) redirect(`${BUNDLE_MANAGE_PATH}/${manageToken(found.id)}?nou=1`);
  const t = bundleText(await getLocale());
  return (
    <section className="stack" style={{ maxWidth: 640, margin: "0 auto" }}>
      <div className="card">
        <h1 style={{ marginTop: 0 }}>{t.doneTitle}</h1>
        <p>{pending ? t.pending : t.notFound}</p>
        <p style={{ marginBottom: 0 }}>
          {pending ? <Link href={`/pachet-nunta/gata?session_id=${encodeURIComponent(id)}`}>↻</Link> : <Link href="/contact">→</Link>} <Link href={BUNDLE_PATH}>{t.crumb}</Link>
        </p>
      </div>
    </section>
  );
}
