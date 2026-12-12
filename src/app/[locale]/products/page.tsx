import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import {
  type Locale,
  isValidLocale,
  localePath,
  absoluteUrl,
  buildLocalizedAlternates,
} from "@/lib/site";
import { ProductCatalogClient } from "@/components/ProductCatalogClient";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";

export async function generateMetadata({
  params, searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ search?: string; category?:string }>;
}): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale: Locale = isValidLocale(rawLocale) ? rawLocale : "en";
  return {
    title: locale === "fr" ? "Catalogue professionnel de produits marocains" : locale === "ar" ? "كتالوج المنتجات المغربية بالجملة" : "Moroccan products & ingredients | Wholesale catalogue",
    description: locale === "fr" ? "Explorez 18 références : huiles, poudres, hammam, parfums, accessoires et spécialités alimentaires." : locale === "ar" ? "تصفح 18 مرجعا من الزيوت والمساحيق والحمام والعطور والأدوات والمواد الغذائية." : "Browse 18 products across oils, powders, hammam accessories, fragrance, beauty and food specialties.",
    alternates: buildLocalizedAlternates(locale, "/products"),
    ...((await searchParams).search?{robots:{index:false,follow:true}}:{}),
  };
}

export default async function ProductsPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ category?: string; search?: string }>;
}) {
  const { locale: rawLocale } = await params;
  const { category, search } = await searchParams;
  const locale: Locale = isValidLocale(rawLocale) ? rawLocale : "en";

  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", url: absoluteUrl(locale, "/") },
          { name: "B2B Product Catalog", url: absoluteUrl(locale, "/products") },
        ])}
      />

      <section className="bg-[var(--color-background)] border-b border-[var(--color-border-warm)] py-9 lg:py-12">
        <div className="container-main flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-3xl space-y-4">
            <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[var(--color-crimson)]">
              {locale === "fr" ? "Catalogue professionnel" : locale === "ar" ? "دليل المنتجات المهنية" : "Our ingredient collection"}
            </p>
            <h1 className="mpo-catalog-heading font-bold text-[var(--color-obsidian)]">
              {locale === "fr" ? "Catalogue de produits marocains" : locale === "ar" ? "كتالوج المنتجات المغربية" : "Explore our Moroccan products"}
            </h1>
            <p className="text-base text-[var(--color-stone-muted)]">
              {locale === "fr" ? "Filtrez le catalogue par catégorie ou recherchez un produit par nom, INCI ou référence." : locale === "ar" ? "تصفح الفئات أو ابحث عن المنتج بالاسم أو بالمكون أو بالمرجع." : "Browse the collection by category or search by product name, INCI or reference. Explore specifications and request a tailored quotation."}
            </p>
          </div>
          <Link
            href={localePath(locale, "/request-quote")}
            className="inline-flex items-center gap-2 rounded-full bg-[var(--color-crimson)] px-6 py-3.5 text-sm font-semibold text-white hover:bg-[var(--color-crimson-dark)] transition-colors self-start"
          >
            {locale === "fr" ? "Demander un devis" : locale === "ar" ? "اطلب عرض سعر" : "Request a quote"}
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      <section className="mpo-catalog-section bg-[var(--color-alabaster)]">
        <div className="container-main">
          <ProductCatalogClient locale={locale} initialCategory={category} initialQuery={search} />
        </div>
      </section>
    </>
  );
}
