import type { Metadata } from "next";
import { COMPANY, type Locale, isValidLocale, buildLocalizedAlternates } from "@/lib/site";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale: Locale = isValidLocale(rawLocale) ? rawLocale : "en";
  return {
    title: "Privacy Policy",
    description:
      "Privacy policy and B2B data handling standards for MoroccanProductsOnline.com.",
    alternates: buildLocalizedAlternates(locale, "/privacy-policy"),
  };
}

export default function PrivacyPolicyPage() {
  return (
    <section className="section-pad bg-[var(--color-alabaster)]">
      <div className="container-main max-w-3xl space-y-6 text-sm leading-relaxed text-[var(--color-charcoal)]">
        <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[var(--color-crimson)]">
          Legal &amp; Compliance
        </p>
        <h1 className="text-4xl font-semibold text-[var(--color-obsidian)]">
          Privacy Policy
        </h1>
        <p className="text-xs text-[var(--color-stone-muted)]">
          Last Updated: December 2026
        </p>

        <h2 className="text-2xl font-semibold text-[var(--color-obsidian)] pt-2">
          1. Data Controller
        </h2>
        <p>
          {COMPANY.name} operates from {COMPANY.hqAddress.full}. Inquiries regarding personal or corporate data may be directed to{" "}
          <a href={COMPANY.emailHref} className="text-[var(--color-crimson)] underline">
            {COMPANY.email}
          </a>
          .
        </p>

        <h2 className="text-2xl font-semibold text-[var(--color-obsidian)] pt-2">
          2. Information We Collect
        </h2>
        <p>
          When you submit a Request for Quotation (RFQ), sample kit order, or contact inquiry, we collect business contact details including your company name, full name, business email address, phone/WhatsApp number, destination country, and product specifications.
        </p>

        <h2 className="text-2xl font-semibold text-[var(--color-obsidian)] pt-2">
          3. How We Use Your Data
        </h2>
        <p>
          We use submitted B2B information exclusively to prepare commercial quotations, transmit technical dossiers (COA, MSDS, TDS), coordinate sample and freight shipments, and satisfy international customs and invoicing obligations. We never sell or rent client contact data to third parties.
        </p>

        <h2 className="text-2xl font-semibold text-[var(--color-obsidian)] pt-2">
          4. Data Retention &amp; Rights
        </h2>
        <p>
          Commercial correspondence and export records are retained as required by Moroccan and international trade law. You may request access, correction, or deletion of your inquiry data at any time by emailing {COMPANY.email}.
        </p>
      </div>
    </section>
  );
}
