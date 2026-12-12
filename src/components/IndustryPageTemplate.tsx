import { productCopy } from "@/data/product-copy";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2, ArrowLeft } from "lucide-react";
import { type Locale, localePath } from "@/lib/site";
import { getDictionary } from "@/lib/i18n";
import { getProductBySlug } from "@/data/products";
import { getProductImage, EDITORIAL_IMAGES } from "@/data/product-images";
import type { IndustryDef } from "@/data/industries";
import type { IndustryContent } from "@/data/industries-content";
import { ProductImage } from "@/components/ProductImage";

const HERO_IMAGE: Record<IndustryDef["visualVariant"], string> = {
  editorial: EDITORIAL_IMAGES.productionLab,
  collection: EDITORIAL_IMAGES.exportLogistics,
  documentation: EDITORIAL_IMAGES.exportLogistics,
  technical: EDITORIAL_IMAGES.productionLab,
  immersive: EDITORIAL_IMAGES.sourcingLandscape,
  hospitality: EDITORIAL_IMAGES.sourcingLandscape,
  retail: EDITORIAL_IMAGES.productionLab,
};

const SECTION_STYLE: Record<IndustryDef["visualVariant"], "accent" | "checklist" | "feature"> = {
  editorial: "accent",
  collection: "accent",
  retail: "accent",
  documentation: "checklist",
  technical: "checklist",
  immersive: "feature",
  hospitality: "feature",
};

interface Props {
  locale: Locale;
  industry: IndustryDef;
  content: IndustryContent;
  index: number;
}

export function IndustryPageTemplate({ locale, industry, content, index }: Props) {
  const dict = getDictionary(locale);
  const heroImage = HERO_IMAGE[industry.visualVariant];
  const style = SECTION_STYLE[industry.visualVariant];
  const imageRight = index % 2 === 0;
  const products = content.recommendedProductSlugs
    .map((slug) => getProductBySlug(slug))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  return (
    <>
      {/* Hero */}
      <section className="bg-[var(--color-background)] border-b border-[var(--color-border-warm)]">
        <div className="container-main py-14 lg:py-16 grid gap-10 lg:grid-cols-12 items-center">
          <div className={`lg:col-span-7 space-y-4 ${imageRight ? "" : "lg:order-2"}`}>
            <Link
              href={localePath(locale, "/industries")}
              className="inline-flex items-center gap-1 text-xs font-medium text-[var(--color-crimson)] hover:underline"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              {dict.industries.title}
            </Link>
            <h1 className="text-page-heading font-bold text-[var(--color-obsidian)]">{content.h1}</h1>
            <p className="text-base leading-relaxed text-[var(--color-stone-muted)] max-w-xl">
              {content.heroIntro}
            </p>
            <Link
              href={localePath(locale, `/request-quote?industry=${industry.slug}`)}
              className="inline-flex items-center gap-2 rounded-full bg-[var(--color-crimson)] px-6 py-3.5 text-sm font-semibold text-white hover:bg-[var(--color-crimson-dark)] transition-colors"
            >
              {content.ctaLabel}
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
          <div className={`lg:col-span-5 ${imageRight ? "" : "lg:order-1"}`}>
            <div className="h-56 lg:h-80 overflow-hidden rounded-3xl">
              <img src={heroImage} alt={content.h1} className="h-full w-full object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* Understanding */}
      <section className="section-pad bg-[var(--color-alabaster)]">
        <div className="container-main max-w-3xl">
          <p className="text-base leading-relaxed text-[var(--color-charcoal)]">{content.understanding}</p>
        </div>
      </section>

      {/* Sections — varied composition per industry visual variant */}
      <section className="section-pad bg-[var(--color-sand)] border-y border-[var(--color-border-warm)]">
        <div className="container-main">
          {style === "accent" && (
            <div className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
              {content.sections.map((s) => (
                <div key={s.heading} className="border-s-2 border-[var(--color-crimson)] ps-5 space-y-2">
                  <h2 className="text-2xl font-semibold text-[var(--color-obsidian)]">{s.heading}</h2>
                  <p className="text-base leading-relaxed text-[var(--color-stone-muted)]">{s.body}</p>
                </div>
              ))}
            </div>
          )}

          {style === "checklist" && (
            <div className="grid gap-5 sm:grid-cols-2">
              {content.sections.map((s) => (
                <div key={s.heading} className="border-t border-[var(--color-border-warm)] py-6 space-y-2.5">
                  <div className="flex items-start gap-2">
                    
                    <h2 className="text-2xl font-semibold text-[var(--color-obsidian)]">{s.heading}</h2>
                  </div>
                  <p className="text-base leading-relaxed text-[var(--color-stone-muted)]">{s.body}</p>
                </div>
              ))}
            </div>
          )}

          {style === "feature" && (
            <div className="space-y-10">
              {content.sections.map((s, i) => (
                <div key={s.heading} className={`flex flex-col gap-3 max-w-2xl ${i % 2 === 1 ? "ms-auto text-start" : ""}`}>
                  <h2 className="text-xl font-semibold text-[var(--color-obsidian)]">{s.heading}</h2>
                  <p className="text-base leading-relaxed text-[var(--color-stone-muted)]">{s.body}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Recommended products */}
      {products.length > 0 && (
        <section className="section-pad bg-[var(--color-alabaster)]">
          <div className="container-main space-y-8">
            <h2 className="text-section-heading font-bold text-[var(--color-obsidian)]">
              {dict.sections.featuredTitle}
            </h2>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {products.map((product) => (
                <Link
                  key={product.slug}
                  href={localePath(locale, `/products/${product.slug}`)}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-[var(--color-border-warm)] bg-white hover:border-[var(--color-crimson)] transition-colors"
                >
                  <div className="aspect-square overflow-hidden">
                    <ProductImage locale={locale}
                      {...getProductImage(product.slug, product.category)}
                      label={productCopy(product,locale).title}
                      category={product.category}
                    />
                  </div>
                  <div className="p-5 space-y-1.5">
                    <h3 className="font-semibold text-[var(--color-obsidian)] group-hover:text-[var(--color-crimson)] transition-colors">
                      {productCopy(product,locale).title}
                    </h3>
                    <p className="text-sm text-[var(--color-stone-muted)] line-clamp-2">{productCopy(product,locale).summary}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* FAQ */}
      <section className="section-pad bg-[var(--color-sand)] border-t border-[var(--color-border-warm)]">
        <div className="container-main max-w-3xl space-y-6">
          <h2 className="text-xl font-semibold text-[var(--color-obsidian)]">{dict.sections.faqTitle}</h2>
          <div className="space-y-4">
            {content.faqs.map((faq) => (
              <div key={faq.question} className="border-t border-[var(--color-border-warm)] py-6 space-y-2">
                <h3 className="text-base font-semibold text-[var(--color-obsidian)]">{faq.question}</h3>
                <p className="text-base leading-relaxed text-[var(--color-stone-muted)]">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[var(--color-crimson)] text-white">
        <div className="container-main py-14 lg:py-16 flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-start">
          <h2 className="text-xl font-semibold max-w-xl">{content.h1}</h2>
          <Link
            href={localePath(locale, `/request-quote?industry=${industry.slug}`)}
            className="shrink-0 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-[var(--color-crimson)] hover:bg-white/90 transition-colors"
          >
            {content.ctaLabel}
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </>
  );
}
