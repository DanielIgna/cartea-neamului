import Link from "next/link";
import ShopLink from "@/components/ShopLink";
import { dirOf, localizedPath } from "@/i18n/locales";
// Fonturile vin din pachete npm (fără descărcare de la Google la build, care pica intermitent pe Vercel).
import "@fontsource/alegreya/500.css";
import "@fontsource/alegreya/700.css";
import "@fontsource/alegreya-sans/400.css";
import "@fontsource/alegreya-sans/500.css";
import "@fontsource/alegreya-sans/700.css";
// Ebraica (Daniel, 2026-11-14): Alegreya n-are litere ebraice; aceste fonturi se descarcă doar pe paginile cu text în ebraică.
import "@fontsource/frank-ruhl-libre/hebrew-500.css";
import "@fontsource/frank-ruhl-libre/hebrew-700.css";
import "@fontsource/assistant/hebrew-400.css";
import "@fontsource/assistant/hebrew-500.css";
import "@fontsource/assistant/hebrew-700.css";
import { preloadCriticalFonts } from "@/lib/fonturi";
import "../../../globals.css";
import { Logo } from "@/components/Logo";
import ThemeSwitch from "@/components/ThemeSwitch";
import { PwaSetup } from "@/components/InstallApp";
import CookieNotice from "@/components/CookieNotice";
import LanguagePicker from "@/components/LanguagePicker";
import SignInLink from "@/components/SignInLink";
import SiteFooter from "@/components/SiteFooter";
import VisitBeacon from "@/components/VisitBeacon";
import CatalogBeacon from "@/components/CatalogBeacon";
import SourceTracker from "@/components/SourceTracker";
import PreturiLocale from "@/components/PreturiLocale";
import IntlClient from "@/i18n/IntlClient";
import { clientMessages } from "@/i18n/messages";
import { getAppName, getMessages, getT } from "@/i18n/server";
import { rootMetadata } from "@/lib/root-metadata";
import { readVariant, variantParams, type VariantParams } from "@/lib/public-variant-server";

export { viewport } from "@/lib/root-metadata";
export const dynamic = "force-static";
export const revalidate = 86400;
export const generateStaticParams = variantParams;
// Altă variantă decât cele 54 nu există: readVariant() dă 404 (iar middleware.ts nu trimite decât la ele). Nu „false” aici,
// ca paginile din secțiuni (ghiduri, glosar…) să se poată face la prima cerere în celelalte variante (Next ia „false” de
// pe layout pentru toate paginile de sub el).
export const dynamicParams = true;

export async function generateMetadata(props: VariantParams) {
  await readVariant(props);
  return rootMetadata();
}

/**
 * Cadrul paginilor publice pentru vizitatorii fără cont, făcut o dată și servit din cache (middleware.ts trimite aici).
 * E același antet și subsol ca în app/(site)/layout.tsx, fără ce ține de cont: limba, tema și anunțul despre cookie-uri
 * vin din adresa internă („ro.auto.0”), nu din cookie-uri, ca pagina să fie aceeași pentru toți cei cu aceleași alegeri.
 */
export default async function PublicLayout({ children, params }: { children: React.ReactNode } & VariantParams) {
  preloadCriticalFonts();
  const v = await readVariant({ params });
  const [messages, t, appName] = await Promise.all([getMessages(v.locale), getT("Layout"), getAppName()]);
  return (
    <html lang={v.locale} dir={dirOf(v.locale)} data-theme={v.theme === "auto" ? undefined : v.theme}>
      <body>
        <IntlClient locale={v.locale} messages={clientMessages(messages)}>
          <PwaSetup />
          <div className="wrap">
            <header className="top">
              <div className="brand"><Link href={localizedPath("/", v.locale)} className="brand-link"><Logo /><span className="brand-name">{appName}</span></Link></div>
              <ShopLink locale={v.locale} />
              <div className="prefs">
                <ThemeSwitch />
                <LanguagePicker />
                <SignInLink label={t("signIn")} short={t("signInShort")} />
              </div>
            </header>
            {!v.cookieSeen && <CookieNotice lead={t("cookieLead")} text={t("cookieText")} more={t("cookieMore")} ok={t("cookieOk")} necessary={t("cookieNecessary")} />}
            <main id="continut">{children}</main>
            <VisitBeacon />
            <CatalogBeacon />
            <SourceTracker />
            <PreturiLocale />
            <SiteFooter signedIn={false} />
          </div>
        </IntlClient>
      </body>
    </html>
  );
}
