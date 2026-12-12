export const SITE_URL = "https://www.moroccanproductsonline.com";

export const LOCALES = ["en", "fr", "ar"] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = "en";

export function isValidLocale(value: string): value is Locale {
  return (LOCALES as readonly string[]).includes(value);
}

export function localePath(locale: Locale, path: string = "/"): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  if (locale === DEFAULT_LOCALE) {
    return normalized;
  }
  return normalized === "/" ? `/${locale}` : `/${locale}${normalized}`;
}

export function absoluteUrl(locale: Locale, path: string = "/"): string {
  const lp = localePath(locale, path);
  return lp === "/" ? `${SITE_URL}/` : `${SITE_URL}${lp}`;
}

export function buildAlternates(path: string = "/") {
  return {
    canonical: absoluteUrl("en", path),
    languages: {
      en: absoluteUrl("en", path),
      fr: absoluteUrl("fr", path),
      ar: absoluteUrl("ar", path),
      "x-default": absoluteUrl("en", path),
    },
  };
}

export function buildLocalizedAlternates(locale: Locale, path: string = "/") {
  return {
    canonical: absoluteUrl(locale, path),
    languages: {
      en: absoluteUrl("en", path),
      fr: absoluteUrl("fr", path),
      ar: absoluteUrl("ar", path),
      "x-default": absoluteUrl("en", path),
    },
  };
}

export const COMPANY = {
  name: "Moroccan Products Online",
  legalEntity: "Moroccan Products Online",
  tagline: "Moroccan products catalogue and professional purchasing inquiries",
  phone: "+212 633-760405",
  phoneHref: "tel:+212633760405",
  whatsappNumber: "212648273228",
  whatsappUrl: (message?: string) =>
    `https://wa.me/212648273228?text=${encodeURIComponent(
      message ||
        "Hello Moroccan Products Online, I would like to request a B2B wholesale or private-label quote."
    )}`,
  email: "sales@moroccanproductsonline.com",
  emailHref: "mailto:sales@moroccanproductsonline.com",
  hqAddress: {
    street: "Lot 377 N°3/6 Sidi Ghanem, Zone Industrielle",
    postalCode: "40110",
    city: "Marrakesh",
    country: "Morocco",
    countryCode: "MA",
    full: "Lot 377 N°3/6 Sidi Ghanem, Zone Industrielle, 40110 Marrakesh, Morocco",
  },
  factoryLocation: "Agadir, Souss-Massa Region, Morocco",
  sisterBrand: {
    name: "Moroccan Organica",
    url: "https://www.moroccanorganica.com/",
    relationship:
      "Affiliated Moroccan manufacturing and botanical sourcing partner.",
  },
  socials: {
    instagram: "https://www.instagram.com/moroccanorganic/",
    facebook: "https://www.facebook.com/moroccanorganica/",
    tiktok: "https://www.tiktok.com/@moroccanorganica",
  },
  certifications: [] as {code:string;title:string;badge:string;scope:string}[],
  carriers: ["DHL Express", "FedEx", "UPS", "Aramex", "Chronopost", "TNT"],
  paymentMethods: [
    "Bank Transfer (T/T)",
    "Wise Business",
    "Visa / Mastercard",
    "Stripe",
    "Western Union",
    "MoneyGram",
  ],
  stats: [] as {value:string;label:string}[],
} as const;
