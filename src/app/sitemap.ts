import type { MetadataRoute } from "next";
import { LOCALES, absoluteUrl } from "@/lib/site";
import { PRODUCTS } from "@/data/products";
import { GUIDES } from "@/data/guides";
import { INDUSTRIES } from "@/data/industries";

export default function sitemap(): MetadataRoute.Sitemap {


  const staticPaths = [
    { path: "/", priority: 1.0, changeFrequency: "weekly" as const },
    { path: "/products", priority: 0.95, changeFrequency: "weekly" as const },
    { path: "/wholesale", priority: 0.9, changeFrequency: "monthly" as const },
    { path: "/private-label", priority: 0.9, changeFrequency: "monthly" as const },
    { path: "/export", priority: 0.85, changeFrequency: "monthly" as const },
    { path: "/quality", priority: 0.85, changeFrequency: "monthly" as const },
    { path: "/guides", priority: 0.85, changeFrequency: "weekly" as const },
    { path: "/product-finder", priority: 0.8, changeFrequency: "monthly" as const },
    { path: "/industries", priority: 0.75, changeFrequency: "monthly" as const },
    { path: "/benefits", priority: 0.8, changeFrequency: "monthly" as const },
    { path: "/about", priority: 0.75, changeFrequency: "monthly" as const },
    { path: "/faq", priority: 0.8, changeFrequency: "monthly" as const },
    { path: "/request-quote", priority: 0.9, changeFrequency: "monthly" as const },
    { path: "/contact", priority: 0.8, changeFrequency: "monthly" as const },
    { path: "/privacy-policy", priority: 0.3, changeFrequency: "yearly" as const },
    { path: "/terms-of-service", priority: 0.3, changeFrequency: "yearly" as const },
  ];

  const productPaths = PRODUCTS.filter(p=>p.slug!=="traditional-moroccan-kohl").map((p) => ({
    path: `/products/${p.slug}`,
    priority: 0.9,
    changeFrequency: "monthly" as const,
  }));

  const guidePaths = GUIDES.map((g) => ({
    path: `/guides/${g.slug}`,
    priority: 0.8,
    changeFrequency: "monthly" as const,
  }));

  const industryPaths = INDUSTRIES.map((i) => ({
    path: `/industries/${i.slug}`,
    priority: 0.75,
    changeFrequency: "monthly" as const,
  }));

  const allPaths = [...staticPaths, ...productPaths, ...guidePaths, ...industryPaths];

  return allPaths.flatMap(({ path, priority, changeFrequency }) => {
    const languages = Object.fromEntries(
      LOCALES.map((loc) => [loc, absoluteUrl(loc, path)])
    );

    return LOCALES.map((locale) => ({
      url: absoluteUrl(locale, path),
      
      changeFrequency,
      priority: locale === "en" ? priority : Number((priority * 0.95).toFixed(2)),
      alternates: {
        languages,
      },
    }));
  });
}
