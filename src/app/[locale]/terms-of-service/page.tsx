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
    title: "Terms of Service & B2B Export Conditions",
    description:
      "Commercial terms of service, quotation validity, Incoterms, and B2B export conditions for MoroccanProductsOnline.com.",
    alternates: buildLocalizedAlternates(locale, "/terms-of-service"),
  };
}

export default function TermsOfServicePage() {
  return (
    <section className="section-pad bg-[var(--color-alabaster)]">
      <div className="container-main max-w-3xl space-y-6 text-sm leading-relaxed text-[var(--color-charcoal)]">
        <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[var(--color-crimson)]">
          Commercial Terms
        </p>
        <h1 className="text-4xl font-semibold text-[var(--color-obsidian)]">
          Terms of Service &amp; B2B Export Conditions
        </h1>
        <p className="text-xs text-[var(--color-stone-muted)]">
          Last Updated: December 2026
        </p>

        <h2 className="text-2xl font-semibold text-[var(--color-obsidian)] pt-2">
          1. Commercial Quotations &amp; Orders
        </h2>
        <p>
          All product specifications published on MoroccanProductsOnline.com are provided for B2B procurement evaluation. Formal pricing, MOQs, lead times, and Incoterms are confirmed via written Proforma Invoice issued by our Marrakesh export desk.
        </p>

        <h2 className="text-2xl font-semibold text-[var(--color-obsidian)] pt-2">
          2. Quality &amp; Natural Botanical Variance
        </h2>
        <p>
          Natural materials may vary in colour or aroma. The applicable specifications and documentation must be agreed for each product and lot.
        </p>

        <h2 className="text-2xl font-semibold text-[var(--color-obsidian)] pt-2">
          3. International Shipping &amp; Regulatory Compliance
        </h2>
        <p>
          Shipments are governed by the agreed Incoterms (EXW, FOB, CIF, or DAP). Buyers are responsible for local import registration (e.g., EU CPNP, UKCP, US FDA MoCRA) in their destination market; the documents applicable to the agreed shipment are confirmed in writing before purchase.
        </p>

        <h2 className="text-2xl font-semibold text-[var(--color-obsidian)] pt-2">
          4. Contact
        </h2>
        <p>
          For commercial disputes, quality claims, or contractual inquiries, contact {COMPANY.email} or call {COMPANY.phone}.
        </p>
      </div>
    </section>
  );
}
