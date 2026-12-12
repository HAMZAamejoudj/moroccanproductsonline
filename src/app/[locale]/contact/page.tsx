import type { Metadata } from "next";
import { MapPin, Factory, Phone, Mail, MessageSquare } from "lucide-react";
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

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale: Locale = isValidLocale(rawLocale) ? rawLocale : "en";
  return {
    title: "Contact Moroccan Products Online — Marrakech",
    description:
      "Contact our Marrakech commercial desk by phone, email, WhatsApp or a mixed-product quotation request.",
    alternates: buildLocalizedAlternates(locale, "/contact"),
  };
}

export default async function ContactPage({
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
          { name: "Contact Us", url: absoluteUrl(locale, "/contact") },
        ])}
      />

      <section className="bg-[var(--color-obsidian)] text-[var(--color-sand)] py-16 lg:py-20">
        <div className="container-main max-w-3xl space-y-4">
          <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[var(--color-gold-light)]">
            Marrakech, Morocco
          </p>
          <h1 className="text-4xl sm:text-5xl font-semibold text-white">
            Contact Our International B2B Team
          </h1>
          <p className="text-base text-[var(--color-sand)]/80">
            Send your product list, intended use, quantities and destination for a quotation.
          </p>
        </div>
      </section>

      <section className="section-pad bg-[var(--color-alabaster)]">
        <div className="container-main space-y-12">
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            <div className="rounded-2xl border border-[var(--color-border-warm)] bg-white p-6 space-y-2">
              <MapPin className="h-5 w-5 text-[var(--color-crimson)]" />
              <h2 className="text-xl font-semibold text-[var(--color-obsidian)]">Commercial Office</h2>
              <p className="text-sm text-[var(--color-stone-muted)]">{COMPANY.hqAddress.full}</p>
            </div>
            
            <div className="rounded-2xl border border-[var(--color-border-warm)] bg-white p-6 space-y-2">
              <Phone className="h-5 w-5 text-[var(--color-crimson)]" />
              <h2 className="text-xl font-semibold text-[var(--color-obsidian)]">Phone &amp; WhatsApp</h2>
              <p className="text-sm text-[var(--color-stone-muted)]">
                <a href={COMPANY.phoneHref} dir="ltr" className="hover:text-[var(--color-crimson)]">
                  {COMPANY.phone}
                </a>
              </p>
              <a
                href={COMPANY.whatsappUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--color-olive)] hover:underline pt-1"
              >
                <MessageSquare className="h-3.5 w-3.5" /> Open WhatsApp Desk
              </a>
            </div>
            <div className="rounded-2xl border border-[var(--color-border-warm)] bg-white p-6 space-y-2">
              <Mail className="h-5 w-5 text-[var(--color-crimson)]" />
              <h2 className="text-xl font-semibold text-[var(--color-obsidian)]">Export Email</h2>
              <p className="text-sm text-[var(--color-stone-muted)]">
                <a href={COMPANY.emailHref} className="hover:text-[var(--color-crimson)]">
                  {COMPANY.email}
                </a>
              </p>
            </div>
          </div>

          <div className="max-w-4xl mx-auto">
            <RfqForm dict={dict} />
          </div>
        </div>
      </section>
    </>
  );
}
