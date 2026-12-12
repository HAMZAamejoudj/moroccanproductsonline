import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Albert_Sans, IBM_Plex_Sans_Arabic } from "next/font/google";
import "@/app/globals.css";
import {
  COMPANY,
  LOCALES,
  SITE_URL,
  isValidLocale,
  type Locale,
  buildLocalizedAlternates,
} from "@/lib/site";
import { getDictionary } from "@/lib/i18n";
import { EditorialMotion } from "@/components/EditorialMotion";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { JsonLd } from "@/components/JsonLd";
import { organizationSchema, websiteSchema } from "@/lib/schema";

const albertSans = Albert_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-albert-sans",
  display: "swap",
});

const ibmPlexSansArabic = IBM_Plex_Sans_Arabic({
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-ibm-plex-arabic",
  display: "swap",
});

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale: Locale = isValidLocale(rawLocale) ? rawLocale : "en";

  const titles: Record<Locale, string> = {"en": "Moroccan Products Online | Mixed-product wholesale catalogue", "fr": "Moroccan Products Online | Catalogue multi-produits de gros", "ar": "Moroccan Products Online | كتالوج المنتجات المغربية بالجملة"};

  const descriptions: Record<Locale, string> = {"en": "Explore 18 products across botanical oils, hammam, traditional beauty, fragrance and food specialties. Prepare a mixed-product quotation from Marrakech.", "fr": "Découvrez 18 produits : huiles, hammam, beauté traditionnelle, parfums et spécialités alimentaires. Préparez un devis multi-produits depuis Marrakech.", "ar": "اكتشف 18 منتجا من الزيوت والحمام والجمال التقليدي والعطور والأغذية. جهز طلب عرض سعر متعدد المنتجات من مراكش."};

  return {
    metadataBase: new URL(SITE_URL),
    title: {
      default: titles[locale],
      template: `%s | ${COMPANY.name}`,
    },
    description: descriptions[locale],
    alternates: buildLocalizedAlternates(locale, "/"),
    openGraph: {
      type: "website",
      siteName: COMPANY.name,
      title: titles[locale],
      description: descriptions[locale],
      url: SITE_URL,
      locale: locale === "fr" ? "fr_FR" : locale === "ar" ? "ar_MA" : "en_US",
      images: [
        {
          url: `${SITE_URL}/favicon/og-image.png`,
          width: 1200,
          height: 630,
          alt: "Moroccan Products Online — Bulk Cosmetic Ingredients & Private Label Export",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: titles[locale],
      description: descriptions[locale],
      images: [`${SITE_URL}/favicon/og-image.png`],
    },
    icons: {
      icon: [
        { url: "/favicon/favicon.ico" },
        { url: "/favicon/favicon-16x16.png", sizes: "16x16", type: "image/png" },
        { url: "/favicon/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      ],
      apple: [{ url: "/favicon/apple-touch-icon.png", sizes: "180x180" }],
    },
    manifest: "/favicon/site.webmanifest",
    robots: {
      index: true,
      follow: true,
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  if (!isValidLocale(rawLocale)) {
    notFound();
  }

  const locale: Locale = rawLocale;
  const dict = getDictionary(locale);

  return (
    <html
      lang={locale}
      dir={dict.dir}
      className={`${albertSans.variable} ${ibmPlexSansArabic.variable}`}
    >
      <body className="min-h-screen flex flex-col bg-[var(--color-alabaster)] text-[var(--color-obsidian)]">
        <JsonLd data={[organizationSchema(), websiteSchema()]} />
        <Header locale={locale} dict={dict} />
        <main className="flex-1">{children}</main>
        <EditorialMotion />
        <Footer locale={locale} dict={dict} />
      </body>
    </html>
  );
}
