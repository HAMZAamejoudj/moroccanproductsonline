import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { getGuides } from "@/data/guides";
import {
  type Locale,
  isValidLocale,
  localePath,
  absoluteUrl,
  buildLocalizedAlternates,
} from "@/lib/site";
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
    title: locale==="fr"?"Guides d’achat professionnels":locale==="ar"?"أدلة الشراء المهنية":"Professional buying guides",
    description: locale==="fr"?"Préparez une commande multi-produits et comparez les documents, échantillons et formats.":locale==="ar"?"جهز طلبا متعدد المنتجات وقارن الوثائق والعينات والتعبئة.":"Prepare mixed-product orders and compare documentation, samples and packaging.",
    alternates: buildLocalizedAlternates(locale, "/guides"),
  };
}

export default async function GuidesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  const locale: Locale = isValidLocale(rawLocale) ? rawLocale : "en";

  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", url: absoluteUrl(locale, "/") },
          { name: "Knowledge Hub", url: absoluteUrl(locale, "/guides") },
        ])}
      />

      <section className="bg-[var(--color-background)] py-16 lg:py-20">
        <div className="container-main max-w-3xl space-y-4">
          <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[var(--color-crimson)]">
            {locale === "fr" ? "Le journal" : locale === "ar" ? "المجلة" : "Our journal"}
          </p>
          <h1 className="text-page-heading font-semibold text-[var(--color-obsidian)]">
            {locale === "fr" ? "Les ingrédients marocains, en pratique" : locale === "ar" ? "المكونات المغربية: دليل مهني" : "Stories from Moroccan ingredients"}
          </h1>
          <p className="text-lg text-[var(--color-stone-muted)]">
            {locale === "fr" ? "Guides pratiques pour les professionnels de la beauté, les formulateurs et les acheteurs." : locale === "ar" ? "أدلة عملية لمحترفي التجميل ومطوري التركيبات والمشترين." : "Practical guides for beauty professionals, formulators and buyers."}
          </p>
        </div>
      </section>

      <section className="section-pad bg-[var(--color-alabaster)]">
        <div className="container-main grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {getGuides(locale).map((guide) => (
            <article
              key={guide.slug}
              className="editorial-product group overflow-hidden flex flex-col transition-all"
            >
              <div className="aspect-[4/3] overflow-hidden rounded-xl">
                <img
                  src={guide.image}
                  alt={guide.title}
                  className={`h-full w-full ${guide.image.includes("/botanical/") ? "object-contain bg-[var(--color-sand-deep)] p-5" : "object-cover"} group-hover:scale-105 transition-transform duration-500`}
                />
              </div>
              <div className="flex-1 py-5 flex flex-col justify-between space-y-5">
                <div className="space-y-3">
                  <div className="flex items-center gap-3 text-xs text-[var(--color-stone-muted)]">
                    <span className="rounded-full bg-[var(--color-sand)] px-3 py-1 font-semibold text-[var(--color-crimson)]">
                      {guide.category}
                    </span>
                    <span>{guide.readTime}</span>
                    <span>Updated {guide.updatedAt}</span>
                  </div>
                  <h2 className="text-2xl font-semibold text-[var(--color-obsidian)] group-hover:text-[var(--color-crimson)] transition-colors">
                    <Link href={localePath(locale, `/guides/${guide.slug}`)}>
                      {guide.title}
                    </Link>
                  </h2>
                  <p className="text-sm leading-relaxed text-[var(--color-stone-muted)]">
                    {guide.summary}
                  </p>
                </div>
                <Link
                  href={localePath(locale, `/guides/${guide.slug}`)}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--color-crimson)] hover:underline"
                >
                  {locale === "fr" ? "Lire l’article" : locale === "ar" ? "اقرأ المقال" : "Read article"} <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
