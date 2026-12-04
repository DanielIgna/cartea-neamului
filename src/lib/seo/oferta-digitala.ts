/**
 * Livrarea și returul pentru produsele digitale din schema Product (Daniel, 04.12.2026: Search Console a cerut „shippingDetails”
 * și „hasMerchantReturnPolicy” la Înregistrările comercianților). Toate produsele magazinului sunt fișiere (ZIP, PDF) sau coduri
 * trimise pe email imediat după plată, deci datele sunt adevărate: livrare gratuită, în aceeași zi, și fără retur, pentru că
 * cumpărătorul cere livrarea imediată și renunță astfel la cele 14 zile de retragere (OUG 34/2014, bifa de la plată).
 */
/** Țările în care vindem (România, Moldova și diaspora). */
export const SALE_COUNTRIES = ["RO", "MD", "IT", "ES", "DE", "GB", "FR", "AT", "BE", "IE", "NL", "PT", "CH", "US", "CA"];

export function digitalOfferExtras(currency: string) {
  return {
    shippingDetails: {
      "@type": "OfferShippingDetails",
      shippingRate: { "@type": "MonetaryAmount", value: 0, currency },
      shippingDestination: SALE_COUNTRIES.map((c) => ({ "@type": "DefinedRegion", addressCountry: c })),
      deliveryTime: {
        "@type": "ShippingDeliveryTime",
        handlingTime: { "@type": "QuantitativeValue", minValue: 0, maxValue: 0, unitCode: "DAY" },
        transitTime: { "@type": "QuantitativeValue", minValue: 0, maxValue: 0, unitCode: "DAY" },
      },
    },
    hasMerchantReturnPolicy: {
      "@type": "MerchantReturnPolicy",
      applicableCountry: SALE_COUNTRIES,
      returnPolicyCategory: "https://schema.org/MerchantReturnNotPermitted",
    },
  };
}
