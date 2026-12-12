import type { Metadata } from "next";
import {
  type Locale,
  isValidLocale,
  absoluteUrl,
  buildLocalizedAlternates,
} from "@/lib/site";
import { getDictionary } from "@/lib/i18n";
import { ProductFinderClient } from "@/components/ProductFinderClient";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale: Locale = isValidLocale(rawLocale) ? rawLocale : "en";
  return {
    title: "Product Finder — Find the Right Moroccan Ingredient",
    description:
      "Find relevant products by category, intended use and purchasing requirements.",
    alternates: buildLocalizedAlternates(locale, "/product-finder"),
  };
}

export default async function ProductFinderPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  const locale: Locale = isValidLocale(rawLocale) ? rawLocale : "en";
  const dict = getDictionary(locale);

  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", url: absoluteUrl(locale, "/") },
          { name: "Product Finder", url: absoluteUrl(locale, "/product-finder") },
        ])}
      />

      <section className="bg-[var(--color-background)] border-b border-[var(--color-border-warm)] py-14 lg:py-16">
        <div className="container-main max-w-3xl space-y-4">
          <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[var(--color-crimson)]">
            {dict.productFinder.eyebrow}
          </p>
          <h1 className="text-page-heading font-bold text-[var(--color-obsidian)]">
            {dict.productFinder.title}
          </h1>
          <p className="text-base text-[var(--color-stone-muted)]">{dict.productFinder.intro}</p>
        </div>
      </section>

      <section className="section-pad bg-[var(--color-alabaster)]">
        <div className="container-main max-w-4xl">
          <ProductFinderClient locale={locale} dict={dict} />
        </div>
      </section>
    </>
  );
}
