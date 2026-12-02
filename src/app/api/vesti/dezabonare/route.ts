import { db } from "@/db";
import { recordConsent } from "@/lib/consent";
import { checkUnsubscribe } from "@/lib/crestere";
import { checkUnsub } from "@/lib/conversie";
import { checkOffersUnsub } from "@/lib/campanii-email";

/** Dezabonarea „dintr-un clic” cerută de programele de email (antetul List-Unsubscribe-Post, RFC 8058). */
export async function POST(req: Request) {
  const url = new URL(req.url);
  const u = url.searchParams.get("u") ?? "", t = url.searchParams.get("t") ?? "";
  const q = url.searchParams.get("l");
  const l = q === "conversie" ? "conversie" : q === "oferte" ? "oferte" : "news";
  if (!u || !t || !(l === "conversie" ? checkUnsub(u, t) : l === "oferte" ? checkOffersUnsub(u, t) : checkUnsubscribe(u, t))) return new Response("invalid", { status: 400 });
  await recordConsent(db, u, l, false);
  return new Response("ok");
}
