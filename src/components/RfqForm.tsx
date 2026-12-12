"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { CheckCircle2, ArrowRight, MessageSquare, ShieldCheck, ChevronDown, X, Check } from "lucide-react";
import { COMPANY, localePath } from "@/lib/site";
import type { Dictionary } from "@/lib/i18n";
import { productCopy } from "@/data/product-copy";
import { PRODUCTS } from "@/data/products";

interface RfqFormProps {
  dict: Dictionary;
  defaultProductSlug?: string;
  defaultOrderType?: string;
  defaultNotes?: string;
}

export function RfqForm({
  dict,
  defaultProductSlug = "",
  defaultOrderType = "Bulk Raw Materials",
  defaultNotes = "",
}: RfqFormProps) {
  const defaultProduct = PRODUCTS.find((p) => p.slug === defaultProductSlug && p.slug !== "traditional-moroccan-kohl");
  const locale = dict.dir === "rtl" ? "ar" : dict.nav.products === "Produits" ? "fr" : "en";
  const selectable = PRODUCTS.filter(p=>p.slug!=="traditional-moroccan-kohl");
  const [selection,setSelection] = useState<Record<string,string>>(defaultProduct?{[defaultProduct.slug]:""}:{});
  const [productQuery,setProductQuery] = useState("");
  const lineItems = selectable.filter(p=>Object.hasOwn(selection,p.slug)).map(p=>({slug:p.slug,name:p.name,quantity:selection[p.slug].trim()}));
  const chosenNames=lineItems.map(p=>p.name).join(", ");
  const listSummary=lineItems.map(p=>`${p.name}: ${p.quantity}`).join("\n");
  const ui=locale==="fr"?{choose:"Sélectionnez les produits",quantity:"Quantité et unité",error:"Choisissez au moins un produit et indiquez la quantité pour chacun.",terms:"À convenir",multi:"Liste d'achat",help:"Précisez le grade et le format de chaque produit dans les notes.",pick:"Choisir dans la liste",selected:"produit(s) sélectionné(s)",search:"Rechercher un produit...",noResults:"Aucun produit trouvé.",remove:"Retirer"}:locale==="ar"?{choose:"اختر المنتجات",quantity:"الكمية والوحدة",error:"اختر منتجا واحدا على الأقل وحدد كمية كل منتج.",terms:"حسب الاتفاق",multi:"قائمة الشراء",help:"حدد الدرجة والشكل لكل منتج في الملاحظات.",pick:"اختر من القائمة",selected:"منتج (منتجات) مختارة",search:"ابحث عن منتج...",noResults:"لا توجد نتائج.",remove:"إزالة"}:{choose:"Select products",quantity:"Quantity and unit",error:"Select at least one product and enter a quantity for each.",terms:"To be agreed",multi:"Buying list",help:"Specify the grade and format for each item in the notes.",pick:"Choose from the list",selected:"product(s) selected",search:"Search a product...",noResults:"No products found.",remove:"Remove"};

  const [form, setForm] = useState({
    companyName: "",
    contactName: "",
    email: "",
    phone: "",
    country: "",
    orderType: defaultOrderType,
    productInterest: defaultProduct ? defaultProduct.name : PRODUCTS[0].name,
    volume: "",
    incoterms: "To be agreed",
    notes: defaultNotes,
  });

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    if(!lineItems.length || lineItems.some(p=>!p.quantity)){setError(ui.error);return;}
    setSubmitting(true);

    try {
      const res = await fetch("/api/rfq", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({...form, productInterest:chosenNames, volume:listSummary, items:lineItems}),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Unable to submit request. Please try again.");
      }
      setSubmittedRef(data.referenceId);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Submission failed.");
    } finally {
      setSubmitting(false);
    }
  }

  const whatsappSummary = `Hello Moroccan Products Online (Ref: ${submittedRef || "NEW"}),\nCompany: ${form.companyName}\nName: ${form.contactName}\nCountry: ${form.country}\nInquiry: ${form.orderType}\nProduct: ${chosenNames}\nVolume: ${listSummary}\nIncoterms: ${form.incoterms}\nNotes: ${form.notes || "Please confirm product availability, terms and applicable documents."}`;

  if (submittedRef) {
    return (
      <div className="rounded-2xl border border-[var(--color-olive)]/30 bg-[var(--color-sand)] p-8 lg:p-10 space-y-6">
        <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[var(--color-olive)] text-white">
          <CheckCircle2 className="h-6 w-6" />
        </div>
        <div className="space-y-2">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--color-olive)]">
            Reference ID: {submittedRef}
          </p>
          <h3 className="text-3xl font-semibold text-[var(--color-obsidian)]">
            {dict.rfq.successTitle}
          </h3>
          <p className="text-sm leading-relaxed text-[var(--color-stone-muted)]">
            {dict.rfq.successDesc}
          </p>
        </div>
        <div className="rounded-xl border border-[var(--color-border-warm)] bg-white p-4 text-sm space-y-1 text-[var(--color-charcoal)]">
          <p><strong>Company:</strong> {form.companyName}</p>
          <p><strong>Product:</strong> {chosenNames}</p>
          <p><strong>Type / Volume:</strong> {form.orderType} — {listSummary}</p>
          <p><strong>Destination:</strong> {form.country}</p>
        </div>
        <div className="flex flex-wrap gap-3 pt-2">
          <a
            href={COMPANY.whatsappUrl(whatsappSummary)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-[var(--color-olive)] px-6 py-3 text-sm font-semibold text-white hover:opacity-90 transition-opacity"
          >
            <MessageSquare className="h-4 w-4" />
            Fast-Track via WhatsApp Desk
          </a>
          <button
            type="button"
            onClick={() => setSubmittedRef(null)}
            className="rounded-full border border-[var(--color-border-warm)] bg-white px-5 py-3 text-sm font-medium text-[var(--color-charcoal)] hover:border-[var(--color-obsidian)] transition-colors"
          >
            Submit Another Inquiry
          </button>
        </div>
      </div>
    );
  }

  const inputClass =
    "w-full rounded-xl border border-[var(--color-border-warm)] bg-white px-4 py-3 text-sm text-[var(--color-obsidian)] placeholder:text-[var(--color-stone-muted)]/60 focus:border-[var(--color-crimson)] focus:outline-none focus:ring-2 focus:ring-[var(--color-crimson)]/15 transition-colors";

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-[var(--color-border-warm)] bg-white p-6 sm:p-8 lg:p-10 shadow-sm space-y-6"
    >
      <div className="space-y-2 border-b border-[var(--color-border-warm)] pb-5">
        <h2 className="text-3xl font-semibold text-[var(--color-obsidian)]">
          {dict.rfq.title}
        </h2>
        <p className="text-sm text-[var(--color-stone-muted)]">{dict.rfq.subtitle}</p>
      </div>

      {error && (
        <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">
          <p role="alert">{dict.dir === "rtl" ? "لم يتم تأكيد إرسال الطلب. استخدم البريد الإلكتروني أو واتساب." : error}</p>
          <div className="mt-3 flex flex-wrap gap-4"><a className="underline" href={`${COMPANY.emailHref}?subject=${encodeURIComponent("B2B inquiry")}&body=${encodeURIComponent(whatsappSummary)}`}>Email</a><a className="underline" href={COMPANY.whatsappUrl(whatsappSummary)} target="_blank" rel="noopener noreferrer">WhatsApp</a></div>
        </div>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-[var(--color-charcoal)] mb-2">
            {dict.rfq.companyName} *
          </label>
          <input
            required
            type="text"
            value={form.companyName}
            onChange={(e) => setForm({ ...form, companyName: e.target.value })}
            placeholder="e.g. Atelier Botanique Paris"
            className={inputClass}
          />
        </div>
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-[var(--color-charcoal)] mb-2">
            {dict.rfq.contactName} *
          </label>
          <input
            required
            type="text"
            value={form.contactName}
            onChange={(e) => setForm({ ...form, contactName: e.target.value })}
            placeholder="Full Name"
            className={inputClass}
          />
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-[var(--color-charcoal)] mb-2">
            {dict.rfq.email} *
          </label>
          <input
            required
            type="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            placeholder="procurement@yourbrand.com"
            className={inputClass}
          />
        </div>
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-[var(--color-charcoal)] mb-2">
            {dict.rfq.phone} *
          </label>
          <input
            required
            type="tel"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            placeholder="+33 / +1 / +44 / +971 ..."
            className={inputClass}
          />
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-[var(--color-charcoal)] mb-2">
            {dict.rfq.country} *
          </label>
          <input
            required
            type="text"
            value={form.country}
            onChange={(e) => setForm({ ...form, country: e.target.value })}
            placeholder="e.g. France, United States, UAE, Germany"
            className={inputClass}
          />
        </div>
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-[var(--color-charcoal)] mb-2">
            {dict.rfq.orderType}
          </label>
          <select
            value={form.orderType}
            onChange={(e) => setForm({ ...form, orderType: e.target.value })}
            className={inputClass}
          >
            <option>Bulk Raw Materials</option>
            <option>Private Label / OEM Manufacturing</option>
            <option>Evaluation Sample Kit</option>
            <option>Spa &amp; Hospitality Supply</option>
            <option>Exclusive Distribution Inquiry</option>
          </select>
        </div>

        <fieldset className="sm:col-span-2 border border-[var(--color-border-warm)] rounded-xl p-4 space-y-3">
          <legend className="font-semibold px-2">{ui.choose}</legend>
          <p className="text-sm">{ui.help}</p>
          <details className="group">
            <summary className="cursor-pointer list-none flex items-center justify-between gap-3 rounded-xl border border-[var(--color-border-warm)] bg-white px-4 py-3 text-sm font-medium text-[var(--color-charcoal)] hover:border-[var(--color-obsidian)] transition-colors">
              <span>{lineItems.length ? `${lineItems.length} ${ui.selected}` : ui.pick}</span>
              <ChevronDown className="h-4 w-4 shrink-0 transition-transform group-open:rotate-180" />
            </summary>
            <div className="mt-2 rounded-xl border border-[var(--color-border-warm)] p-3 space-y-2">
              <input
                type="search"
                value={productQuery}
                onChange={(e) => setProductQuery(e.target.value)}
                placeholder={ui.search}
                className={inputClass}
              />
              <div className="max-h-72 overflow-y-auto divide-y divide-[var(--color-border-warm)]">
                {selectable
                  .filter((p) => productCopy(p, locale).title.toLowerCase().includes(productQuery.toLowerCase()))
                  .map((p) => {
                    const isSelected = Object.hasOwn(selection, p.slug);
                    return (
                      <button
                        key={p.slug}
                        type="button"
                        aria-pressed={isSelected}
                        onClick={() => {
                          setSelection((prev) => {
                            const next = { ...prev };
                            if (isSelected) delete next[p.slug];
                            else next[p.slug] = "";
                            return next;
                          });
                        }}
                        className={`flex w-full items-center justify-between gap-3 py-2.5 px-2 text-sm text-start rounded-lg transition-colors ${
                          isSelected ? "bg-[var(--color-crimson)]/10 text-[var(--color-crimson)] font-medium" : "hover:bg-[var(--color-sand)]"
                        }`}
                      >
                        <span>{productCopy(p, locale).title}</span>
                        {isSelected && <Check className="h-4 w-4 shrink-0" />}
                      </button>
                    );
                  })}
                {!selectable.some((p) => productCopy(p, locale).title.toLowerCase().includes(productQuery.toLowerCase())) && (
                  <p className="py-2 text-xs text-[var(--color-stone-muted)]">{ui.noResults}</p>
                )}
              </div>
            </div>
          </details>
          {lineItems.length > 0 && (
            <div className="space-y-2 pt-1">
              {lineItems.map((item) => {
                const p = selectable.find((sp) => sp.slug === item.slug)!;
                return (
                  <div key={item.slug} className="grid gap-2 sm:grid-cols-[1fr_1fr] items-center border-b border-[var(--color-border-warm)] py-2">
                    <span className="flex items-center justify-between gap-2 text-sm">
                      <Link href={localePath(locale, `/products/${p.slug}`)} target="_blank" rel="noopener noreferrer" className="hover:underline hover:text-[var(--color-crimson)]">
                        {productCopy(p, locale).title}
                      </Link>
                      <button
                        type="button"
                        aria-label={`${ui.remove}: ${productCopy(p, locale).title}`}
                        onClick={() => setSelection((prev) => { const next = { ...prev }; delete next[p.slug]; return next; })}
                        className="text-[var(--color-stone-muted)] hover:text-[var(--color-crimson)] shrink-0"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </span>
                    <input
                      required
                      aria-label={`${ui.quantity}: ${productCopy(p, locale).title}`}
                      maxLength={100}
                      value={item.quantity}
                      onChange={(e) => setSelection((prev) => ({ ...prev, [p.slug]: e.target.value }))}
                      placeholder={ui.quantity}
                      className={inputClass}
                    />
                  </div>
                );
              })}
            </div>
          )}
        </fieldset>
        <div className="sm:col-span-2">
          <label className="block text-xs font-semibold uppercase tracking-wider text-[var(--color-charcoal)] mb-2">
            {dict.rfq.incoterms}
          </label>
          <select
            value={form.incoterms}
            onChange={(e) => setForm({ ...form, incoterms: e.target.value })}
            className={inputClass}
          >
            <option value="To be agreed">{ui.terms}</option><option>DAP</option>
            <option>EXW</option>
            <option>FOB</option>
            <option>CIF (sea freight)</option>
            <option>Unsure — Recommend Most Cost-Effective Option</option>
          </select>
        </div>

        <div className="sm:col-span-2">
          <label className="block text-xs font-semibold uppercase tracking-wider text-[var(--color-charcoal)] mb-2">
            {dict.rfq.notes}
          </label>
          <textarea
            rows={4}
            value={form.notes}
            onChange={(e) => setForm({ ...form, notes: e.target.value })}
            placeholder="Specify intended grade, packaging, required documentation and target delivery date."
            className={inputClass}
          />
        </div>
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
        <div className="flex items-center gap-2 text-xs text-[var(--color-stone-muted)]">
          <ShieldCheck className="h-4 w-4 text-[var(--color-olive)] shrink-0" />
          <span>Confidential B2B inquiry • COA &amp; MSDS included with quote</span>
        </div>
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex items-center justify-center gap-2 rounded-full bg-[var(--color-crimson)] px-7 py-3.5 text-sm font-semibold text-white shadow-sm hover:bg-[var(--color-crimson-dark)] disabled:opacity-60 transition-colors cursor-pointer"
        >
          {submitting ? dict.rfq.submitting : dict.rfq.submit}
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </form>
  );
}
