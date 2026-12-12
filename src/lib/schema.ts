import { COMPANY, SITE_URL, type Locale, absoluteUrl } from "./site";
import type { Product } from "@/data/products";
import { productCopy } from "@/data/product-copy";
import { getProductImage } from "@/data/product-images";
import type { Guide } from "@/data/guides";
import type { FaqItem } from "@/data/faqs";

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${SITE_URL}/#organization`,
    name: COMPANY.name,
    url: `${SITE_URL}/`,
    logo: `${SITE_URL}/assets/logo-horizontal.webp`,
    image: `${SITE_URL}/favicon/og-image.png`,
    description: COMPANY.tagline,
    email: COMPANY.email,
    telephone: COMPANY.phone,
    address: {
      "@type": "PostalAddress",
      streetAddress: COMPANY.hqAddress.street,
      addressLocality: COMPANY.hqAddress.city,
      postalCode: COMPANY.hqAddress.postalCode,
      addressCountry: COMPANY.hqAddress.countryCode,
    },
    areaServed: "Worldwide",
    sameAs: [
      COMPANY.socials.instagram,
      COMPANY.socials.facebook,
      COMPANY.socials.tiktok,

    ],
    contactPoint: [
      {
        "@type": "ContactPoint",
        telephone: COMPANY.phone,
        email: COMPANY.email,
        contactType: "sales",
        availableLanguage: ["English", "French", "Arabic"],
        areaServed: "Worldwide",
      },
    ],
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    url: `${SITE_URL}/`,
    name: COMPANY.name,
    publisher: { "@id": `${SITE_URL}/#organization` },
    inLanguage: ["en", "fr", "ar"],
  };
}

export function breadcrumbSchema(
  items: { name: string; url: string }[]
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

export function productSchema(product: Product, locale: Locale) {
  const copy=productCopy(product,locale); const image=getProductImage(product.slug,product.category);
  return {"@context":"https://schema.org","@type":"Product",name:copy.title,sku:product.sku,description:copy.summary,url:absoluteUrl(locale,`/products/${product.slug}`),...(image.genuine && image.src ? {image:image.src.startsWith("http")?image.src:`${SITE_URL}${image.src}`} : {}),category:product.category};
}

export function faqSchema(items: Pick<FaqItem, "question" | "answer">[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

export function articleSchema(guide: Guide, locale: Locale) {
  return {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    headline: guide.title,
    description: guide.summary,
    image: `${SITE_URL}${guide.image}`,
    datePublished: guide.publishedAt,
    dateModified: guide.updatedAt,
    author: {
      "@type": "Organization",
      name: guide.author,
      url: `${SITE_URL}/`,
    },
    publisher: { "@id": `${SITE_URL}/#organization` },
    mainEntityOfPage: absoluteUrl(locale, `/guides/${guide.slug}`),
  };
}

export function serviceSchema(params: {
  name: string;
  description: string;
  url: string;
  serviceType: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: params.name,
    description: params.description,
    serviceType: params.serviceType,
    url: params.url,
    provider: { "@id": `${SITE_URL}/#organization` },
    areaServed: "Worldwide",
  };
}
