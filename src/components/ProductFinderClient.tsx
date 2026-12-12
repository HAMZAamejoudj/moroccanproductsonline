"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { productCopy } from "@/data/product-copy";
import { categoryCopy } from "@/data/category-copy";
import { ArrowLeft, ArrowRight, RotateCcw, ArrowUpRight } from "lucide-react";
import { PRODUCT_CATEGORIES, PRODUCTS, type ProductCategorySlug } from "@/data/products";
import { getProductImage } from "@/data/product-images";
import { ProductImage } from "@/components/ProductImage";
import { type Locale, localePath } from "@/lib/site";
import type { Dictionary } from "@/lib/i18n";

interface ProductFinderClientProps {
  locale: Locale;
  dict: Dictionary;
}

const APPLICATION_KEYWORDS: Record<string, string[]> = {
  "Face Care": ["face", "facial", "under-eye"],
  "Hair Care": ["hair", "scalp"],
  "Body Care": ["body"],
  "Cosmetic Formulation": ["formulation", "emulsion", "cream", "lotion", "serum", "lipid phase"],
  "Professional Hammam": ["hammam"],
  "Spa Products": ["spa", "wrap", "massage"],
};

function matchesApplication(product: (typeof PRODUCTS)[number], label: string): boolean {
  const keywords = APPLICATION_KEYWORDS[label] ?? [];
  const haystack = product.applications.join(" ").toLowerCase();
  return keywords.some((k) => haystack.includes(k));
}

function matchesPurchasing(product: (typeof PRODUCTS)[number], label: string, purchasingOptions: string[]): boolean {
  const [bulkLabel, , retailLabel] = purchasingOptions;
  if (label === bulkLabel) return product.slug !== "traditional-moroccan-kohl";
  if (label === retailLabel) return ["private-label-skincare","clays-hammam","food-specialties"].includes(product.category) && product.slug !== "traditional-moroccan-kohl";
  // Private Label option: any product that is offered with a private-label MOQ
  return Boolean(product.privateLabelMoq) && (product.inquiryOnly || product.privateLabelMoq !== "");
}

export function ProductFinderClient({ locale, dict }: ProductFinderClientProps) {
  const pf = dict.productFinder;
  const [step, setStep] = useState(0);
  const [category, setCategory] = useState<ProductCategorySlug | null>(null);
  const [application, setApplication] = useState<string | null>(null);
  const [purchasing, setPurchasing] = useState<string | null>(null);

  const results = useMemo(() => {
    if (step < 2 && category === null && application === null) return [];
    return PRODUCTS.filter((p) => {
      if(p.slug==="traditional-moroccan-kohl") return false;
      if (category && p.category !== category) return false;
      if (application && !matchesApplication(p, Object.keys(APPLICATION_KEYWORDS)[pf.applications.indexOf(application)] ?? application)) return false;
      if (purchasing && !matchesPurchasing(p, purchasing, pf.purchasing)) return false;
      return true;
    });
  }, [category, application, purchasing, step, pf.purchasing, pf.applications]);

  const showResults = step === 3;

  const reset = () => {
    setStep(0);
    setCategory(null);
    setApplication(null);
    setPurchasing(null);
  };

  const steps = [
    { title: pf.step1Title },
    { title: pf.step2Title },
    { title: pf.step3Title },
  ];

  return (
    <div className="space-y-10">
      {/* Progress */}
      <div className="flex items-center gap-2">
        {steps.map((s, i) => (
          <div key={s.title} className="flex-1">
            <div
              className={`h-1.5 rounded-full ${
                i <= step || showResults ? "bg-[var(--color-crimson)]" : "bg-[var(--color-border-warm)]"
              }`}
            />
          </div>
        ))}
      </div>

      {!showResults && (
        <div className="space-y-6">
          <h2 className="text-xl font-semibold text-[var(--color-obsidian)]">{steps[step].title}</h2>

          {step === 0 && (
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {PRODUCT_CATEGORIES.map((cat) => (
                <button
                  key={cat.slug}
                  type="button"
                  onClick={() => {
                    setCategory(cat.slug);
                    setStep(1);
                  }}
                  className={`rounded-xl border p-4 text-start transition-colors ${
                    category === cat.slug
                      ? "border-[var(--color-crimson)] bg-[var(--color-sand)]"
                      : "border-[var(--color-border-warm)] bg-white hover:border-[var(--color-crimson)]"
                  }`}
                >
                  <p className="font-semibold text-[var(--color-obsidian)]">{categoryCopy(locale, cat.slug).name}</p>
                </button>
              ))}
            </div>
          )}

          {step === 1 && (
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {pf.applications.map((app) => (
                <button
                  key={app}
                  type="button"
                  onClick={() => {
                    setApplication(app);
                    setStep(2);
                  }}
                  className={`rounded-xl border p-4 text-start transition-colors ${
                    application === app
                      ? "border-[var(--color-crimson)] bg-[var(--color-sand)]"
                      : "border-[var(--color-border-warm)] bg-white hover:border-[var(--color-crimson)]"
                  }`}
                >
                  <p className="font-semibold text-[var(--color-obsidian)]">{app}</p>
                </button>
              ))}
            </div>
          )}

          {step === 2 && (
            <div className="grid gap-3 sm:grid-cols-3">
              {pf.purchasing.map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => {
                    setPurchasing(p);
                    setStep(3);
                  }}
                  className={`rounded-xl border p-4 text-start transition-colors ${
                    purchasing === p
                      ? "border-[var(--color-crimson)] bg-[var(--color-sand)]"
                      : "border-[var(--color-border-warm)] bg-white hover:border-[var(--color-crimson)]"
                  }`}
                >
                  <p className="font-semibold text-[var(--color-obsidian)]">{p}</p>
                </button>
              ))}
            </div>
          )}

          <div className="flex items-center justify-between pt-2">
            <button
              type="button"
              onClick={() => setStep((s) => Math.max(0, s - 1))}
              disabled={step === 0}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--color-charcoal)] disabled:opacity-30"
            >
              <ArrowLeft className="h-4 w-4" />
              {pf.back}
            </button>
            <button
              type="button"
              onClick={() => setStep((s) => Math.min(3, s + 1))}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--color-stone-muted)] hover:text-[var(--color-crimson)]"
            >
              {pf.skip}
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}

      {showResults && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold text-[var(--color-obsidian)]">{pf.resultsTitle}</h2>
            <button
              type="button"
              onClick={reset}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--color-charcoal)] hover:text-[var(--color-crimson)]"
            >
              <RotateCcw className="h-4 w-4" />
              {pf.reset}
            </button>
          </div>

          {results.length === 0 ? (
            <div className="rounded-2xl border border-[var(--color-border-warm)] bg-[var(--color-sand)] p-10 text-center space-y-3">
              <p className="text-lg font-semibold text-[var(--color-obsidian)]">{pf.noResultsTitle}</p>
              <p className="text-sm text-[var(--color-stone-muted)]">{pf.noResultsDesc}</p>
              <Link
                href={localePath(locale, "/products")}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--color-crimson)] hover:underline"
              >
                {pf.browseAll} <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          ) : (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {results.map((product) => (
                <div
                  key={product.slug}
                  className="rounded-2xl border border-[var(--color-border-warm)] bg-white overflow-hidden"
                >
                  <div className="h-40 overflow-hidden">
                    <ProductImage locale={locale}
                      {...getProductImage(product.slug, product.category)}
                      label={productCopy(product,locale).title}
                      category={product.category}
                    />
                  </div>
                  <div className="p-5 space-y-3">
                    <h3 className="font-semibold text-[var(--color-obsidian)]">{productCopy(product,locale).title}</h3>
                    <p className="text-xs text-[var(--color-stone-muted)] line-clamp-2">{productCopy(product,locale).summary}</p>{product.inquiryOnly && <p className="text-xs text-[var(--color-stone-muted)]">{locale==="fr"?"Disponibilité sur demande":locale==="ar"?"التوفر عند الطلب":"Availability on request"}</p>}
                    <div className="flex items-center gap-2 pt-1">
                      <Link
                        href={localePath(locale, `/products/${product.slug}`)}
                        className="flex-1 inline-flex items-center justify-center rounded-full border border-[var(--color-obsidian)] px-3 py-2 text-xs font-semibold text-[var(--color-obsidian)] hover:bg-[var(--color-obsidian)] hover:text-white transition-colors"
                      >
                        {pf.viewProduct}
                      </Link>
                      <Link
                        href={localePath(locale, `/request-quote?product=${product.slug}`)}
                        className="inline-flex items-center justify-center rounded-full bg-[var(--color-crimson)] px-3 py-2 text-xs font-semibold text-white hover:bg-[var(--color-crimson-dark)] transition-colors"
                      >
                        {pf.requestQuote}
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
