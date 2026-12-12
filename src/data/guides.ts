import { editorialGuides } from "./editorial-guides";
import type { Locale } from "@/lib/site";
export interface GuideSection {
  heading: string;
  body: string[];
  table?: {
    headers: string[];
    rows: string[][];
  };
}

export interface Guide {
  slug: string;
  title: string;
  subtitle: string;
  category: string;
  readTime: string;
  publishedAt: string;
  updatedAt: string;
  author: string;
  image: string;
  summary: string;
  keyTakeaways: string[];
  sections: GuideSection[];
  relatedProductSlugs: string[];
}

const excluded=new Set(["floral-hydrosols-for-cosmetic-formulations"]);
export const GUIDES: Guide[] = editorialGuides("en").filter(g=>!excluded.has(g.slug));
export function getGuides(locale: Locale = "en"): Guide[] {return editorialGuides(locale).filter(g=>!excluded.has(g.slug));}
export function getGuideBySlug(slug: string, locale: Locale = "en"): Guide | undefined {return getGuides(locale).find(g=>g.slug===slug);}
