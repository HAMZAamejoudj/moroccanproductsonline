import type { Metadata } from "next";
import { MapPin, Factory, Phone, Mail, Clock, ShieldCheck } from "lucide-react";
import {
  COMPANY,
  type Locale,
  isValidLocale,
  absoluteUrl,
  buildLocalizedAlternates,
} from "@/lib/site";
import { getDictionary } from "@/lib/i18n";
import { RfqForm } from "@/components/RfqForm";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";
import { getIndustryBySlug } from "@/data/industries";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale: Locale = isValidLocale(rawLocale) ? rawLocale : "en";
  return {
    title: "Request a B2B Wholesale Quote or Sample Kit",
    description:
      "Prepare a mixed-product buying list and request availability, quantities, documentation and destination-specific terms.",
    alternates: buildLocalizedAlternates(locale, "/request-quote"),
  };
}

export default async function RequestQuotePage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ product?: string; type?: string; industry?: string }>;
}) {
  const { locale: rawLocale } = await params;
  const { product, type, industry: industrySlug } = await searchParams;
  const locale: Locale = isValidLocale(rawLocale) ? rawLocale : "en";
  const dict = getDictionary(locale);
  const industry = industrySlug ? getIndustryBySlug(industrySlug) : undefined;
  const industryLabel = industry
    ? dict.megaMenu.industriesItems.find((i) => i.href.endsWith(`/industries/${industry.slug}`))?.label
    : undefined;
  const defaultNotes = industryLabel
    ? `Inquiry from the "${industryLabel}" industry page. `
    : "";

  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", url: absoluteUrl(locale, "/") },
          { name: "Request Quote", url: absoluteUrl(locale, "/request-quote") },
        ])}
      />

      <section className="bg-[var(--color-sand)] border-b border-[var(--color-border-warm)] py-14 lg:py-20">
        <div className="container-main grid gap-10 lg:grid-cols-12 items-start">
          <div className="lg:col-span-8"><h1 className="text-page-heading font-semibold mb-8">{dict.nav.requestQuote}</h1>
            <RfqForm
              dict={dict}
              defaultProductSlug={product}
              defaultOrderType={type || "Bulk Raw Materials"}
              defaultNotes={defaultNotes}
            />
          </div>

          <aside className="lg:col-span-4 space-y-6">
            <div className="rounded-2xl border border-[var(--color-border-warm)] bg-[var(--color-obsidian)] text-[var(--color-sand)] p-7 space-y-5">
              <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[var(--color-gold-light)]">
                Direct Export Desk
              </p>
              <h2 className="text-2xl font-semibold text-white">
                Prefer Direct WhatsApp or Email?
              </h2>
              <div className="space-y-3 text-sm text-[var(--color-sand)]/85">
                <p className="flex items-center gap-2.5">
                  <Phone className="h-4 w-4 text-[var(--color-gold-light)]" />
                  <a href={COMPANY.phoneHref} dir="ltr" className="hover:text-white">
                    {COMPANY.phone}
                  </a>
                </p>
                <p className="flex items-center gap-2.5">
                  <Mail className="h-4 w-4 text-[var(--color-gold-light)]" />
                  <a href={COMPANY.emailHref} className="hover:text-white">
                    {COMPANY.email}
                  </a>
                </p>
                <p className="flex items-start gap-2.5">
                  <Clock className="h-4 w-4 text-[var(--color-gold-light)] shrink-0 mt-0.5" />
                  <span>Response times depend on the request.</span>
                </p>
              </div>
              <a
                href={COMPANY.whatsappUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center rounded-full bg-[var(--color-olive)] px-5 py-3 text-sm font-semibold text-white hover:opacity-90 transition-opacity"
              >
                Chat on WhatsApp Now
              </a>
            </div>

            <div className="rounded-2xl border border-[var(--color-border-warm)] bg-white p-7 space-y-4 text-sm">
              <div className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-[var(--color-crimson)] shrink-0 mt-1" />
                <div>
                  <p className="font-semibold text-[var(--color-obsidian)]">Marrakesh Commercial HQ</p>
                  <p className="text-[var(--color-stone-muted)]">{COMPANY.hqAddress.full}</p>
                </div>
              </div>
              
              <div className="flex items-start gap-2.5 pt-2 border-t border-[var(--color-border-warm)]">
                
                <p className="text-xs text-[var(--color-stone-muted)]">
                  Sample availability, documentation and freight are confirmed in the quotation.
                </p>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
