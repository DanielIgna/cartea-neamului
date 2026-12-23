import { SITE_URL } from "@/lib/site-url";

/**
 * Livrarea și returul pentru produsele digitale din schema Product (Daniel, 04.12.2026: Search Console a cerut „shippingDetails”
 * și „hasMerchantReturnPolicy” la Înregistrările comercianților). Toate produsele magazinului sunt fișiere (ZIP, PDF) sau coduri
 * trimise pe email imediat după plată, deci datele sunt adevărate: livrare gratuită, în aceeași zi, și fără retur, pentru că
 * cumpărătorul cere livrarea imediată și renunță astfel la cele 14 zile de retragere (OUG 34/2014, bifa de la plată).
 */
/** Țările în care vindem (România, Moldova și diaspora). */
export const SALE_COUNTRIES = ["RO", "MD", "IT", "ES", "DE", "GB", "FR", "AT", "BE", "IE", "NL", "PT", "CH", "US", "CA"];

/** Pagina cu politica de retur (fără retur pentru conținut digital livrat imediat), aceeași ca în Google Merchant Center. */
export const RETURN_POLICY_URL = `${SITE_URL}/termeni`;

/**
 * Prețurile în lei sunt pentru România, exact ca setările din Google Merchant Center (Daniel, 23.12.2026: țara RO, moneda RON,
 * livrare gratuită 0–1 zile, fără retur, politica pe /termeni). Paginile în euro (diaspora) păstrează țările în care vindem.
 */
export function digitalOfferExtras(currency: string) {
  const countries = currency === "RON" ? ["RO"] : SALE_COUNTRIES;
  const one = countries.length === 1;
  return {
    shippingDetails: {
      "@type": "OfferShippingDetails",
      shippingRate: { "@type": "MonetaryAmount", value: 0, currency },
      shippingDestination: one
        ? { "@type": "DefinedRegion", addressCountry: countries[0] }
        : countries.map((c) => ({ "@type": "DefinedRegion", addressCountry: c })),
      deliveryTime: {
        "@type": "ShippingDeliveryTime",
        handlingTime: { "@type": "QuantitativeValue", minValue: 0, maxValue: 0, unitCode: "DAY" },
        transitTime: { "@type": "QuantitativeValue", minValue: 0, maxValue: 1, unitCode: "DAY" },
      },
    },
    hasMerchantReturnPolicy: {
      "@type": "MerchantReturnPolicy",
      applicableCountry: one ? countries[0] : countries,
      returnPolicyCategory: "https://schema.org/MerchantReturnNotPermitted",
      merchantReturnLink: RETURN_POLICY_URL,
    },
  };
}
