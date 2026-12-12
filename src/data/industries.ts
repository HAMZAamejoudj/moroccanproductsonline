import type { ProductCategorySlug } from "./products";

export type IndustrySlug =
  | "cosmetic-brands"
  | "beauty-distributors"
  | "importers"
  | "cosmetic-manufacturers"
  | "spas-hammams"
  | "hotels-hospitality"
  | "professional-retailers";

export interface IndustryDef {
  slug: IndustrySlug;
  /** Which catalog categories are most relevant to this industry (drives
   * "recommended products" and cross-links from product detail pages). */
  relatedCategories: ProductCategorySlug[];
  /** Distinct visual composition per industry (per design-system spec). */
  visualVariant: "editorial" | "collection" | "documentation" | "technical" | "immersive" | "hospitality" | "retail";
}

export const INDUSTRIES: IndustryDef[] = [
  {
    slug: "cosmetic-brands",
    relatedCategories: ["botanical-oils", "private-label-skincare"],
    visualVariant: "editorial",
  },
  {
    slug: "beauty-distributors",
    relatedCategories: ["botanical-oils", "botanical-powders", "clays-hammam", "essential-oils"],
    visualVariant: "collection",
  },
  {
    slug: "importers",
    relatedCategories: ["botanical-oils", "botanical-powders", "clays-hammam", "essential-oils", "private-label-skincare"],
    visualVariant: "documentation",
  },
  {
    slug: "cosmetic-manufacturers",
    relatedCategories: ["botanical-oils", "essential-oils", "botanical-powders", "clays-hammam"],
    visualVariant: "technical",
  },
  {
    slug: "spas-hammams",
    relatedCategories: ["clays-hammam", "botanical-powders"],
    visualVariant: "immersive",
  },
  {
    slug: "hotels-hospitality",
    relatedCategories: ["clays-hammam", "private-label-skincare"],
    visualVariant: "hospitality",
  },
  {
    slug: "professional-retailers",
    relatedCategories: ["private-label-skincare", "clays-hammam", "botanical-oils"],
    visualVariant: "retail",
  },
];

export function getIndustryBySlug(slug: string): IndustryDef | undefined {
  return INDUSTRIES.find((i) => i.slug === slug);
}

/** Reverse lookup used on product detail pages ("Related Industries"). */
export function getIndustriesForCategory(category: ProductCategorySlug): IndustryDef[] {
  return INDUSTRIES.filter((i) => i.relatedCategories.includes(category));
}
