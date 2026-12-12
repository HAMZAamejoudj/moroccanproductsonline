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
import { getDictionary } from "@/lib/i18n";
import { PRODUCT_CATEGORIES, PRODUCTS } from "@/data/products";
import { categoryCopy } from "@/data/category-copy";
import { productCopy } from "@/data/product-copy";
import { CATEGORY_IMAGES } from "@/data/product-images";
import { ProductImage } from "@/components/ProductImage";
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
    title: locale==="fr"?"Usages et choix des produits":locale==="ar"?"استعمالات المنتجات واختيارها":"Product applications and selection",
    description: locale==="fr"?"Comparez les catégories et usages avant votre achat.":locale==="ar"?"قارن الفئات والاستعمالات قبل الشراء.":"Compare categories and intended applications before buying.",
    alternates: buildLocalizedAlternates(locale, "/benefits"),
  };
}

export default async function BenefitsPage({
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
          { name: "Benefits", url: absoluteUrl(locale, "/benefits") },
        ])}
      />

      <section className="bg-[var(--color-background)] border-b border-[var(--color-border-warm)] py-14 lg:py-16">
        <div className="container-main max-w-3xl space-y-4">
          <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[var(--color-crimson)]">
            {dict.benefits.eyebrow}
          </p>
          <h1 className="text-page-heading font-bold text-[var(--color-obsidian)]">
            {dict.benefits.title}
          </h1>
          <p className="text-base text-[var(--color-stone-muted)]">{dict.benefits.intro}</p>
        </div>
      </section>

      <section className="section-pad bg-[var(--color-alabaster)]">
        <div className="container-main space-y-16">
          {PRODUCT_CATEGORIES.map((cat, i) => {
            const relatedProducts = PRODUCTS.filter((p) => p.category === cat.slug).slice(0, 3);
            const applications = Array.from(
              new Set(relatedProducts.flatMap((p) => productCopy(p,locale).applications))
            ).slice(0, 6);
            return (
              <div
                key={cat.slug}
                className={`grid gap-10 lg:grid-cols-12 items-center ${
                  i % 2 === 1 ? "lg:[&>*:first-child]:order-2" : ""
                }`}
              >
                <div className="mpo-benefits-card-image lg:col-span-5 overflow-hidden rounded-2xl border border-[var(--color-border-warm)]">
                  <ProductImage locale={locale} {...CATEGORY_IMAGES[cat.slug]} label={categoryCopy(locale,cat.slug).name} category={cat.slug} />
                </div>
                <div className="lg:col-span-7 space-y-4">
                  <h2 className="text-section-heading font-bold text-[var(--color-obsidian)]">
                    {categoryCopy(locale,cat.slug).name}
                  </h2>
                  <p className="text-base leading-relaxed text-[var(--color-stone-muted)]">
                    {categoryCopy(locale,cat.slug).description}
                  </p>
                  {applications.length > 0 && (
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-[var(--color-stone-muted)] mb-2">
                        {dict.benefits.applicationsLabel}
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {applications.map((app) => (
                          <span
                            key={app}
                            className="rounded-full bg-[var(--color-sand)] border border-[var(--color-border-warm)] px-3 py-1.5 text-xs font-medium text-[var(--color-charcoal)]"
                          >
                            {app}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                  <Link
                    href={localePath(locale, `/products?category=${cat.slug}`)}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--color-crimson)] hover:underline pt-1"
                  >
                    {dict.benefits.exploreLabel} <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="bg-[var(--color-sand)] border-t border-[var(--color-border-warm)]">
        <div className="container-main py-14 lg:py-16 flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-start">
          <div className="max-w-xl space-y-2">
            <h2 className="text-xl font-semibold text-[var(--color-obsidian)]">
              {dict.benefits.ctaTitle}
            </h2>
            <p className="text-sm text-[var(--color-stone-muted)]">{dict.benefits.ctaDesc}</p>
          </div>
          <Link
            href={localePath(locale, "/contact")}
            className="shrink-0 inline-flex items-center gap-2 rounded-full bg-[var(--color-crimson)] px-6 py-3.5 text-sm font-semibold text-white hover:bg-[var(--color-crimson-dark)] transition-colors"
          >
            {dict.benefits.ctaButton}
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </>
  );
}
