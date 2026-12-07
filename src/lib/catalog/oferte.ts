/**
 * Stratul de catalog (Daniel, 02.12.2026): o singură listă de oferte, cu aceeași formă, din trei surse:
 * - produsele publicate din `shop_product` (invitații, accesorii, jurnale și ce categorii vor mai veni), doar din rubricile pornite;
 * - ofertele fixe: planurile, cartea PDF, darul și Păstrarea (prețurile din Admin → Manager control, doar cât vânzările sunt
 *   pornite), școala;
 * - serviciile partenere și designul tematic (din src/lib/studiouri.ts, până se mută în baza de date, în Etapa 4).
 * Paginile de momente, căutarea, sitemap-ul și Admin → Catalog citesc doar de aici, deci la Etapa 4 se schimbă sursa, nu paginile.
 * Paginile de momente sunt în română, deci textele de aici sunt în română.
 */
import type { Db } from "@/db";
import { shopProduct } from "@/db/schema";
import { asc, eq } from "drizzle-orm";
import { CATEGORY_KEYS, SHOP_CATEGORIES, categoryOf, modelPath, modelText, shopPrice, type ShopCategory, type ShopImage } from "@/lib/invitatii-nunta";
import { shopOpen } from "@/lib/invitatii-nunta-server";
import { BUNDLE_PATH, DEFAULT_SETTINGS, bundlePrice, type BundleSettings } from "@/lib/pachet-nunta";
import { bundleSettings } from "@/lib/pachet-nunta-server";
import { categoryText } from "@/lib/magazin-texte";
import { publicPlanSettings } from "@/lib/plan-cache";
import { tierPrice, type PlanSettings } from "@/lib/plans";
import { money } from "@/lib/plati";
import { shopPageText } from "@/lib/produse-texte";
import { DESIGN_PATH_STUDIO, SECTOR5, SECTOR5_IMAGES, SECTOR5_PATH } from "@/lib/studiouri";
import {
  MOMENTS, MIN_INDEX, isOfferType, isPriceMode, itemRef, momentsFor, plainText,
  type BuiltinKey, type Moment, type OfferType, type PriceMode,
} from "./momente";

type Reader = Pick<Db, "select">;

export type Offer = {
  /** Cheia stabilă: „jurnal:bunica”, „plan:carte”, „studio:sector-5”. */
  ref: string;
  /** Categoria magazinului sau „plan” / „studio” / „serviciu” / „scoala” pentru ofertele fixe. */
  kind: ShopCategory | "plan" | "studio" | "serviciu" | "scoala";
  offerType: OfferType;
  title: string;
  text: string;
  href: string;
  /** Prețul afișat („45 lei”, „de la 69 lei”), sau nimic la servicii la cerere. */
  price?: string;
  priceMode: PriceMode;
  img?: { src: string; width: number; height: number };
  moments: string[];
  tags: string[];
  bilingual: string | null;
  /** Fără cont (produsele digitale) sau cu cont (planurile). */
  noAccount: boolean;
  /** Cine oferă: „Cartea Neamului” sau numele partenerului. */
  by: string;
  /** Textul pentru căutare, fără diacritice. */
  search: string;
};

type Row = typeof shopProduct.$inferSelect;
const list = (v: unknown) => (Array.isArray(v) ? v.filter((x): x is string => typeof x === "string") : []);

/** Un rând din `shop_product` → oferta din catalog (textele în română). */
export function productOffer(r: Row): Offer | null {
  const category = categoryOf(r.category);
  const m = {
    slug: r.slug, category, texts: (r.texts ?? {}) as never, priceLei: r.priceRon / 100, priceEur: r.priceEur / 100,
    images: Array.isArray(r.images) ? (r.images as ShopImage[]) : [],
  };
  const t = modelText(m, "ro");
  if (!t) return null;
  const tags = list(r.tags);
  const moments = momentsFor({ category, moments: list(r.moments), bilingual: r.bilingual });
  const priceMode: PriceMode = isPriceMode(r.priceMode) ? r.priceMode : "fix";
  const label = shopPrice(m, "ro").label;
  const ct = categoryText(category, "ro");
  return {
    ref: itemRef(category, r.slug), kind: category, offerType: isOfferType(r.offerType) ? r.offerType : "digital",
    title: t.name, text: t.tagline || t.description.slice(0, 240), href: modelPath(m),
    price: priceMode === "la_cerere" ? undefined : priceMode === "de_la" ? `de la ${label}` : label, priceMode,
    img: m.images[0], moments, tags, bilingual: r.bilingual ?? null, noAccount: true, by: r.author?.trim() || "Cartea Neamului",
    search: plainText([t.name, t.title, t.tagline, r.region, ct.prodTitle, ...tags].filter(Boolean).join(" ")),
  };
}

const art = (k: string) => ({ src: `/produse/${k}.webp`, width: 1280, height: 640 });

/** Ofertele fixe, cu prețurile de acum. Planurile, cartea, darul și Păstrarea apar doar cât vânzările sunt pornite. */
export function builtinOffers(s: PlanSettings, bundle: BundleSettings = DEFAULT_SETTINGS): Record<BuiltinKey, Offer | null> {
  const t = shopPageText("ro");
  const lei = (p: { lei: number; eur: number }) => money(p.lei, "ro").label;
  const base = { tags: [] as string[], bilingual: null as string | null, priceMode: "fix" as PriceMode, by: "Cartea Neamului" };
  const mk = (key: BuiltinKey, o: Omit<Offer, "moments" | "search" | keyof typeof base> & Partial<typeof base>): Offer => ({
    ...base, ...o, moments: MOMENTS.filter((m) => m.builtins.includes(key)).map((m) => m.slug), search: plainText(`${o.title} ${o.text}`),
  });
  const year = (k: "basic" | "familie" | "premium") => lei(tierPrice(k, true, s));
  return {
    abonament: s.on ? mk("abonament", {
      ref: itemRef("plan", "abonament"), kind: "plan", offerType: "digital", title: t.plansTitle, text: t.plansText, href: "/produse#planuri",
      price: `de la ${year("basic")} pe an`, priceMode: "de_la", img: art("arbore"), noAccount: false,
    }) : null,
    carte: s.on ? mk("carte", {
      ref: itemRef("plan", "carte"), kind: "plan", offerType: "digital", title: t.bookTitle, text: t.bookText, href: "/plata",
      price: lei({ lei: s.bookLei, eur: s.bookEur }), img: art("carte"), noAccount: false,
    }) : null,
    cadou: s.on ? mk("cadou", {
      ref: itemRef("plan", "cadou"), kind: "plan", offerType: "digital", title: t.giftTitle, text: t.giftText, href: "/cadou-de-sarbatori",
      price: `de la ${year("basic")}`, priceMode: "de_la", img: art("cadou"), noAccount: false,
    }) : null,
    pastrare: s.on && s.keepLei > 0 ? mk("pastrare", {
      ref: itemRef("plan", "pastrare"), kind: "plan", offerType: "digital", title: t.keepTitle, text: t.keepText, href: "/plata",
      price: `${lei({ lei: s.keepLei, eur: s.keepEur })} pe an`, img: art("pastrare"), noAccount: false,
    }) : null,
    "studio-sector-5": mk("studio-sector-5", {
      ref: itemRef("studio", "sector-5"), kind: "studio", offerType: "serviciu_partener", title: `${SECTOR5.name}, ${SECTOR5.city}`,
      text: "Studio tematic amenajat ca o navă spațială, pentru poze de familie, de absolvire și de grup. Pozele rămân apoi în arborele familiei.",
      href: SECTOR5_PATH, priceMode: "la_cerere", img: SECTOR5_IMAGES[0], noAccount: true, by: SECTOR5.name,
      tags: ["studio foto", "timis", "sannicolau mare", "absolvire"],
    }),
    "design-tematic": mk("design-tematic", {
      ref: itemRef("serviciu", "design-tematic"), kind: "serviciu", offerType: "serviciu", title: "Design tematic pentru spații de copii și studiouri",
      text: "Concept și implementare pentru spații care vor să devină locuri pentru amintiri de familie: tema, decorul, colțurile de poze.",
      href: DESIGN_PATH_STUDIO, priceMode: "la_cerere", img: art("design-tematic"), noAccount: true, by: "Irene's World", tags: ["design", "amenajare", "spatiu tematic"],
    }),
    "pachet-nunta": bundle.on ? mk("pachet-nunta", {
      ref: itemRef("serviciu", "pachet-nunta"), kind: "serviciu", offerType: "digital", title: "Mărturii de nuntă: cadou pentru nuntași",
      text: "Coduri pentru familiile invitate: fiecare primește un an în Cartea Neamului, cu arborele familiei. Cartonașe de masă cu QR de printat și trimitere pe WhatsApp.",
      href: BUNDLE_PATH, price: `de la ${bundlePrice(bundle, 25, "ro").label}`, priceMode: "de_la", img: art("cadou"), noAccount: true,
      tags: ["nunta", "marturii", "marturii nunta", "cadouri nuntasi", "miri", "invitati", "qr", "sala evenimente", "fotograf"],
    }) : null,
    scoala: mk("scoala", {
      ref: itemRef("scoala", "fise"), kind: "scoala", offerType: "digital", title: "Fișe de arbore genealogic pentru școală",
      text: "Fișe gratuite pentru proiectul „arborele familiei”, de printat pentru toată clasa, cu întrebări pentru bunici.",
      href: "/scoala", price: "gratuit", img: art("scoala"), noAccount: true, tags: ["scoala", "fise", "gratuit"],
    }),
  };
}

/** Produsele publicate din toate rubricile pornite (nimic dacă baza nu se poate citi). */
async function productOffers(db: Reader): Promise<Offer[]> {
  try {
    const open = await Promise.all(CATEGORY_KEYS.map((c) => shopOpen(db, c)));
    const cats = CATEGORY_KEYS.filter((_, i) => open[i]);
    if (!cats.length) return [];
    const rows = await db.select().from(shopProduct).where(eq(shopProduct.status, "published")).orderBy(asc(shopProduct.sort), asc(shopProduct.publishedAt));
    return rows.filter((r) => cats.includes(categoryOf(r.category))).map(productOffer).filter((o): o is Offer => !!o);
  } catch (e) {
    console.error("catalog produse", e instanceof Error ? e.name : "Error");
    return [];
  }
}

/** Tot catalogul: produsele, apoi ofertele fixe. */
export async function catalogOffers(db: Reader, s?: PlanSettings): Promise<Offer[]> {
  const [products, settings] = await Promise.all([productOffers(db), s ? Promise.resolve(s) : publicPlanSettings()]);
  const fixed = Object.values(builtinOffers(settings, await bundleSettings(db))).filter((o): o is Offer => !!o);
  return [...products, ...fixed];
}

/** Ofertele unui moment, în ordinea: produsele lui, apoi ofertele fixe (în ordinea din momentul respectiv). */
export function offersOf(m: Moment, all: Offer[]): Offer[] {
  return all.filter((o) => o.moments.includes(m.slug));
}

/** Câte oferte are fiecare moment și dacă trece pragul pentru Google. */
export function momentStats(all: Offer[]) {
  return MOMENTS.map((m) => {
    const n = offersOf(m, all).length;
    return { moment: m, n, indexed: n >= MIN_INDEX };
  });
}

/** Ofertele potrivite pentru o căutare (pentru /cauta): numele întâi, apoi orice potrivire. */
export function searchOffers(all: Offer[], q: string, limit = 12): Offer[] {
  const query = plainText(q).slice(0, 80);
  if (query.length < 2) return [];
  const words = query.split(" ");
  return all
    .map((o) => {
      const title = plainText(o.title);
      const score = title.startsWith(query) ? 60 : ` ${title}`.includes(` ${query}`) ? 40 : ` ${o.search}`.includes(` ${query}`) ? 25 : words.every((w) => o.search.includes(w)) ? 10 : 0;
      return { o, score };
    })
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((x) => x.o);
}

/** Pentru Admin → Catalog: toate produsele (în orice stare) cu câmpurile de catalog. */
export async function adminCatalogRows(db: Reader) {
  const rows = await db.select().from(shopProduct).orderBy(asc(shopProduct.category), asc(shopProduct.sort));
  return rows.map((r) => ({
    id: r.id, slug: r.slug, category: categoryOf(r.category), status: r.status, name: ((r.texts ?? {}) as Record<string, { name?: string }>).ro?.name ?? r.slug,
    offerType: isOfferType(r.offerType) ? r.offerType : "digital", priceMode: isPriceMode(r.priceMode) ? r.priceMode : "fix",
    moments: list(r.moments), tags: list(r.tags), bilingual: r.bilingual, author: r.author, partnerOrgId: r.partnerOrgId,
    effective: momentsFor({ category: categoryOf(r.category), moments: list(r.moments), bilingual: r.bilingual }),
    admin: `${SHOP_CATEGORIES[categoryOf(r.category)].admin}/${r.id}`,
  }));
}
