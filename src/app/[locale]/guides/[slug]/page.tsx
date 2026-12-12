import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, CheckCircle2 } from "lucide-react";
import { GUIDES, getGuideBySlug } from "@/data/guides";
import { PRODUCTS } from "@/data/products";
import {
  LOCALES,
  type Locale,
  isValidLocale,
  localePath,
  absoluteUrl,
  buildLocalizedAlternates,
} from "@/lib/site";
import { JsonLd } from "@/components/JsonLd";
import { articleSchema, breadcrumbSchema } from "@/lib/schema";

export function generateStaticParams() {
  return LOCALES.flatMap((locale) =>
    GUIDES.map((g) => ({ locale, slug: g.slug }))
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale: rawLocale, slug } = await params;
  const locale: Locale = isValidLocale(rawLocale) ? rawLocale : "en";
  const guide = getGuideBySlug(slug, locale);
  if (!guide) return { title: "Guide Not Found" };

  return {
    title: guide.title,
    description: guide.summary,
    alternates: buildLocalizedAlternates(locale, `/guides/${guide.slug}`),
  };
}

export default async function GuideDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: rawLocale, slug } = await params;
  const locale: Locale = isValidLocale(rawLocale) ? rawLocale : "en";
  const guide = getGuideBySlug(slug, locale);
  if (!guide) notFound();

  const relatedProducts = PRODUCTS.filter((p) =>
    guide.relatedProductSlugs.includes(p.slug)
  );

  return (
    <>
      <JsonLd
        data={[
          articleSchema(guide, locale),
          breadcrumbSchema([
            { name: "Home", url: absoluteUrl(locale, "/") },
            { name: "Knowledge Hub", url: absoluteUrl(locale, "/guides") },
            { name: guide.title, url: absoluteUrl(locale, `/guides/${guide.slug}`) },
          ]),
        ]}
      />

      <article className="bg-[var(--color-alabaster)]">
        <header className="bg-[var(--color-sand)] border-b border-[var(--color-border-warm)] py-14 lg:py-20">
          <div className="container-main max-w-4xl space-y-6">
            <Link
              href={localePath(locale, "/guides")}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--color-crimson)] hover:underline"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back to Knowledge Hub
            </Link>
            <div className="flex flex-wrap items-center gap-3 text-xs text-[var(--color-stone-muted)]">
              <span className="rounded-full bg-white border border-[var(--color-border-warm)] px-3 py-1 font-semibold text-[var(--color-crimson)]">
                {guide.category}
              </span>
              <span>{guide.readTime}</span>
              <span>•</span>
              <span>Updated {guide.updatedAt}</span>
              <span>•</span>
              <span>By {guide.author}</span>
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-semibold leading-tight text-[var(--color-obsidian)]">
              {guide.title}
            </h1>
            <p className="text-base sm:text-lg text-[var(--color-stone-muted)] leading-relaxed">
              {guide.subtitle}
            </p>
          </div>
        </header>

        <div className="container-main max-w-4xl py-12 lg:py-16 space-y-12">
          {/* Key Takeaways GEO Box */}
          <div className="rounded-2xl border border-[var(--color-gold)]/40 bg-white p-6 sm:p-8 space-y-4">
            <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[var(--color-gold)]">
              Key Procurement Takeaways
            </p>
            <ul className="space-y-2.5 text-sm leading-relaxed text-[var(--color-charcoal)]">
              {guide.keyTakeaways.map((point) => (
                <li key={point} className="flex items-start gap-2.5">
                  
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Article Body Sections */}
          <div className="space-y-10">
            {guide.sections.map((section) => (
              <section key={section.heading} className="space-y-4">
                <h2 className="text-2xl sm:text-3xl font-semibold text-[var(--color-obsidian)]">
                  {section.heading}
                </h2>
                {section.body.map((paragraph, i) => (
                  <p
                    key={i}
                    className="text-base leading-relaxed text-[var(--color-charcoal)]"
                  >
                    {paragraph}
                  </p>
                ))}
                {section.table && (
                  <div className="overflow-x-auto rounded-2xl border border-[var(--color-border-warm)] bg-white mt-4">
                    <table className="w-full text-sm text-start">
                      <thead className="bg-[var(--color-sand)] text-xs uppercase tracking-wider text-[var(--color-charcoal)]">
                        <tr>
                          {section.table.headers.map((h) => (
                            <th key={h} className="px-4 py-3 text-start">
                              {h}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[var(--color-border-warm)]">
                        {section.table.rows.map((row, idx) => (
                          <tr key={idx}>
                            {row.map((cell, ci) => (
                              <td
                                key={ci}
                                className={`px-4 py-3 ${
                                  ci === 0
                                    ? "font-medium text-[var(--color-obsidian)]"
                                    : "text-[var(--color-stone-muted)]"
                                }`}
                              >
                                {cell}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </section>
            ))}
          </div>

          {/* Related Products */}
          {relatedProducts.length > 0 && (
            <div className="border-t border-[var(--color-border-warm)] pt-10 space-y-5">
              <h2 className="text-2xl font-semibold text-[var(--color-obsidian)]">
                Related Bulk &amp; Private Label Specifications
              </h2>
              <div className="grid gap-4 sm:grid-cols-2">
                {relatedProducts.map((p) => (
                  <Link
                    key={p.slug}
                    href={localePath(locale, `/products/${p.slug}`)}
                    className="rounded-2xl border border-[var(--color-border-warm)] bg-white p-5 hover:border-[var(--color-crimson)] transition-colors space-y-1.5"
                  >
                    <p className="text-xs font-mono text-[var(--color-stone-muted)]">
                      {p.sku} • HS {p.hsCode}
                    </p>
                    <h3 className="text-xl font-semibold text-[var(--color-obsidian)]">
                      {p.shortTitle}
                    </h3>
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--color-crimson)] pt-1">
                      Inspect Technical Sheet <ArrowUpRight className="h-3.5 w-3.5" />
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </article>
    </>
  );
}
