import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  LOCALES,
  type Locale,
  isValidLocale,
  absoluteUrl,
  buildLocalizedAlternates,
} from "@/lib/site";
import { INDUSTRIES, getIndustryBySlug } from "@/data/industries";
import { INDUSTRY_CONTENT } from "@/data/industries-content";
import { IndustryPageTemplate } from "@/components/IndustryPageTemplate";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema, faqSchema } from "@/lib/schema";

export function generateStaticParams() {
  return LOCALES.flatMap((locale) =>
    INDUSTRIES.map((industry) => ({ locale, slug: industry.slug }))
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale: rawLocale, slug } = await params;
  const locale: Locale = isValidLocale(rawLocale) ? rawLocale : "en";
  const industry = getIndustryBySlug(slug);
  if (!industry) return { title: "Industry Not Found" };
  const content = INDUSTRY_CONTENT[locale][industry.slug];
  return {
    title: content.metaTitle,
    description: content.metaDescription,
    alternates: buildLocalizedAlternates(locale, `/industries/${industry.slug}`),
  };
}

export default async function IndustryDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: rawLocale, slug } = await params;
  const locale: Locale = isValidLocale(rawLocale) ? rawLocale : "en";
  const industry = getIndustryBySlug(slug);

  if (!industry) {
    notFound();
  }

  const content = INDUSTRY_CONTENT[locale][industry.slug];
  const index = INDUSTRIES.findIndex((i) => i.slug === industry.slug);

  const schemas: Record<string, unknown>[] = [
    breadcrumbSchema([
      { name: "Home", url: absoluteUrl(locale, "/") },
      { name: "Industries", url: absoluteUrl(locale, "/industries") },
      { name: content.h1, url: absoluteUrl(locale, `/industries/${industry.slug}`) },
    ]),
  ];
  if (content.faqs.length > 0) {
    schemas.push(faqSchema(content.faqs));
  }

  return (
    <>
      <JsonLd data={schemas} />
      <IndustryPageTemplate locale={locale} industry={industry} content={content} index={index} />
    </>
  );
}
