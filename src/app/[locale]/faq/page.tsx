import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { getFaqs } from "@/data/faqs";
import {
  type Locale,
  isValidLocale,
  localePath,
  absoluteUrl,
  buildLocalizedAlternates,
} from "@/lib/site";
import { FaqAccordion } from "@/components/FaqAccordion";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema, faqSchema } from "@/lib/schema";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale: Locale = isValidLocale(rawLocale) ? rawLocale : "en";
  return {
    title: "B2B Wholesale, Private Label & Export FAQ",
    description:
      "Answers to procurement questions regarding Moroccan Argan oil MOQs, organic certifications, COA/MSDS export documentation, Incoterms, lead times, and international payment methods.",
    alternates: buildLocalizedAlternates(locale, "/faq"),
  };
}

export default async function FaqPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  const locale: Locale = isValidLocale(rawLocale) ? rawLocale : "en";

  return (
    <>
      <JsonLd
        data={[
          faqSchema(getFaqs(locale)),
          breadcrumbSchema([
            { name: "Home", url: absoluteUrl(locale, "/") },
            { name: "FAQ", url: absoluteUrl(locale, "/faq") },
          ]),
        ]}
      />

      <section className="bg-[var(--color-obsidian)] text-[var(--color-sand)] py-16 lg:py-20">
        <div className="container-main max-w-3xl space-y-4">
          <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[var(--color-gold-light)]">
            B2B Procurement Answers
          </p>
          <h1 className="text-4xl sm:text-5xl font-semibold text-white">
            {locale === "fr" ? "Questions fréquentes" : locale === "ar" ? "الأسئلة الشائعة" : "Frequently asked questions"}
          </h1>
          <p className="text-base text-[var(--color-sand)]/80">
            {locale === "fr" ? "Questions pratiques sur les commandes mixtes, les documents et le transport." : locale === "ar" ? "أسئلة عملية حول الطلبات المتعددة والوثائق والنقل." : "Practical questions about mixed orders, documents and transport."}
          </p>
        </div>
      </section>

      <section className="section-pad bg-[var(--color-alabaster)]">
        <div className="container-main max-w-4xl space-y-10">
          <FaqAccordion items={getFaqs(locale)}  />

          <div className="rounded-2xl border border-[var(--color-border-warm)] bg-[var(--color-sand)] p-8 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <h2 className="text-2xl font-semibold text-[var(--color-obsidian)]">
                Have a Specific Regulatory or Volume Question?
              </h2>
              <p className="text-sm text-[var(--color-stone-muted)] mt-1">
                Our Marrakesh export desk responds directly with tailored answers and documentation.
              </p>
            </div>
            <Link
              href={localePath(locale, "/request-quote")}
              className="shrink-0 inline-flex items-center gap-2 rounded-full bg-[var(--color-crimson)] px-6 py-3 text-sm font-semibold text-white"
            >
              Contact Export Desk <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
