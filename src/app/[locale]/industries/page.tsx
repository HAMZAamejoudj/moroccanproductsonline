import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Compass, PackageCheck, FlaskConical, Globe2 } from "lucide-react";
import {
  type Locale,
  isValidLocale,
  localePath,
  absoluteUrl,
  buildLocalizedAlternates,
} from "@/lib/site";
import { getDictionary } from "@/lib/i18n";
import { INDUSTRIES } from "@/data/industries";
import { EDITORIAL_IMAGES } from "@/data/product-images";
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
    title: "Industries We Serve — Moroccan B2B Ingredient & Private Label Supply",
    description:
      "Natural Moroccan ingredients for every industry: cosmetic brands, beauty distributors, importers, cosmetic manufacturers, spas & hammams, hotels & hospitality, and professional retailers.",
    alternates: buildLocalizedAlternates(locale, "/industries"),
  };
}

export default async function IndustriesPage({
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
          { name: "Industries", url: absoluteUrl(locale, "/industries") },
        ])}
      />

      {/* Editorial hero */}
      <section className="bg-[var(--color-background)] border-b border-[var(--color-border-warm)]">
        <div className="container-main py-14 lg:py-16 grid gap-10 lg:grid-cols-12 items-center">
          <div className="lg:col-span-7 space-y-4">
            <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[var(--color-crimson)]">
              {dict.industries.eyebrow}
            </p>
            <h1 className="text-page-heading font-bold text-[var(--color-obsidian)]">
              {dict.industries.title}
            </h1>
            <p className="text-base text-[var(--color-stone-muted)] max-w-xl">{dict.industries.intro}</p>
          </div>
          <div className="lg:col-span-5">
            <div className="h-56 lg:h-72 overflow-hidden rounded-3xl">
              <img
                src={EDITORIAL_IMAGES.sourcingLandscape}
                alt="Moroccan natural ingredient sourcing landscape"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Industry discovery — varied panel sizes, each linking to its dedicated page */}
      <section className="section-pad bg-[var(--color-alabaster)]">
        <div className="container-main grid gap-6 sm:grid-cols-2 lg:grid-cols-6 lg:grid-rows-2">
          {dict.industries.items.map((item, i) => {
            const slug = INDUSTRIES[i]?.slug;
            const large = i === 0 || i === 4;
            return (
              <Link
                key={item.name}
                href={localePath(locale, `/industries/${slug}`)}
                className={`group flex flex-col justify-end overflow-hidden rounded-2xl border border-[var(--color-border-warm)] bg-[var(--color-sand)] p-6 hover:border-[var(--color-crimson)]  transition-all ${
                  large ? "lg:col-span-3 lg:row-span-1 min-h-[14rem]" : "lg:col-span-3 min-h-[11rem]"
                }`}
              >
                <h2 className="text-xl font-semibold text-[var(--color-obsidian)] group-hover:text-[var(--color-crimson)] transition-colors">
                  {item.name}
                </h2>
                <p className="text-sm leading-relaxed text-[var(--color-stone-muted)] line-clamp-2 mt-1">
                  {item.description}
                </p>
                <span className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--color-crimson)]">
                  Explore Industry
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Professional solutions */}
      <section className="section-pad bg-[var(--color-sand)] border-y border-[var(--color-border-warm)]">
        <div className="container-main space-y-10">
          <h2 className="text-section-heading font-bold text-[var(--color-obsidian)]">
            {dict.sections.servicesTitle}
          </h2>
          <div className="grid gap-6 md:grid-cols-3">
            <div className="rounded-2xl border border-[var(--color-border-warm)] bg-white p-6 space-y-2">
              
              <h3 className="font-semibold text-[var(--color-obsidian)]">{dict.nav.wholesale}</h3>
              <Link href={localePath(locale, "/wholesale")} className="text-sm font-semibold text-[var(--color-crimson)] hover:underline">
                Learn More
              </Link>
            </div>
            <div className="rounded-2xl border border-[var(--color-border-warm)] bg-white p-6 space-y-2">
              
              <h3 className="font-semibold text-[var(--color-obsidian)]">{dict.nav.privateLabel}</h3>
              <Link href={localePath(locale, "/private-label")} className="text-sm font-semibold text-[var(--color-crimson)] hover:underline">
                Learn More
              </Link>
            </div>
            <div className="rounded-2xl border border-[var(--color-border-warm)] bg-white p-6 space-y-2">
              
              <h3 className="font-semibold text-[var(--color-obsidian)]">{dict.nav.export}</h3>
              <Link href={localePath(locale, "/export")} className="text-sm font-semibold text-[var(--color-crimson)] hover:underline">
                Learn More
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Product discovery via Product Finder */}
      <section className="section-pad bg-[var(--color-background)]">
        <div className="container-main rounded-2xl border border-[var(--color-border-warm)] bg-[var(--color-sand)] p-8 sm:p-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            
            <div>
              <h2 className="text-xl font-semibold text-[var(--color-obsidian)]">{dict.productFinder.title}</h2>
              <p className="text-sm text-[var(--color-stone-muted)] mt-1">{dict.productFinder.intro}</p>
            </div>
          </div>
          <Link
            href={localePath(locale, "/product-finder")}
            className="shrink-0 inline-flex items-center gap-2 rounded-full bg-[var(--color-crimson)] px-6 py-3.5 text-sm font-semibold text-white hover:bg-[var(--color-crimson-dark)] transition-colors"
          >
            {dict.megaMenu.productFinderLink}
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      <section className="bg-[var(--color-sand)] border-t border-[var(--color-border-warm)]">
        <div className="container-main py-14 lg:py-16 flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-start">
          <div className="max-w-xl space-y-2">
            <h2 className="text-xl font-semibold text-[var(--color-obsidian)]">{dict.industries.ctaTitle}</h2>
            <p className="text-sm text-[var(--color-stone-muted)]">{dict.industries.ctaDesc}</p>
          </div>
          <Link
            href={localePath(locale, "/contact")}
            className="shrink-0 inline-flex items-center gap-2 rounded-full bg-[var(--color-crimson)] px-6 py-3.5 text-sm font-semibold text-white hover:bg-[var(--color-crimson-dark)] transition-colors"
          >
            {dict.industries.ctaButton}
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </>
  );
}
