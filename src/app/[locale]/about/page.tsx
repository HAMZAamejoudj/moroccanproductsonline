import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Factory, MapPin, Handshake, Sprout } from "lucide-react";
import {
  COMPANY,
  type Locale,
  isValidLocale,
  localePath,
  absoluteUrl,
  buildLocalizedAlternates,
} from "@/lib/site";
import { PRODUCTS, PRODUCT_CATEGORIES } from "@/data/products";
import { INDUSTRIES } from "@/data/industries";
import { JsonLd } from "@/components/JsonLd";
import { ScrollThemeZone } from "@/components/ScrollThemeZone";
import { ScrollRevealStats } from "@/components/ScrollRevealStats";
import { ScrollCounter } from "@/components/ScrollCounter";
import { BotanicalStorytelling } from "@/components/BotanicalStorytelling";
import { getDictionary } from "@/lib/i18n";
import { breadcrumbSchema } from "@/lib/schema";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale: Locale = isValidLocale(rawLocale) ? rawLocale : "en";
  return {
    title: locale==="fr"?"À propos de Moroccan Products Online":locale==="ar"?"عن Moroccan Products Online":"About Moroccan Products Online",
    description:
      locale==="fr"?"Un catalogue multi-produits et un contact commercial à Marrakech.":locale==="ar"?"كتالوج متعدد المنتجات ونقطة اتصال تجارية في مراكش.":"A multi-product catalogue and commercial contact in Marrakech.",
    alternates: buildLocalizedAlternates(locale, "/about"),
  };
}

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  const locale: Locale = isValidLocale(rawLocale) ? rawLocale : "en";
  const dict = getDictionary(locale);
  const isRtl = locale === "ar";

  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", url: absoluteUrl(locale, "/") },
          { name: "About Us", url: absoluteUrl(locale, "/about") },
        ])}
      />

      <section className="about-hero bg-[var(--color-background)] py-16 lg:py-24">
        <div className="container-main grid lg:grid-cols-2 gap-10 lg:gap-16 items-center"><div className="space-y-5">
          <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[var(--color-crimson)]">
            {locale === "fr" ? "Notre histoire" : locale === "ar" ? "قصتنا" : "Our story"}
          </p>
          <h1 className="text-page-heading font-semibold text-[var(--color-obsidian)]">
            {locale === "fr" ? "Ancrés au Maroc. Ouverts sur le monde." : locale === "ar" ? "جذور مغربية وآفاق عالمية." : "Rooted in Morocco. Open to the world."}
          </h1>
          <p className="text-lg sm:text-xl text-[var(--color-stone-muted)] leading-relaxed">
            {locale === "fr" ? "Moroccan Products Online accompagne les importateurs, formulateurs et marques de beauté dans leur recherche d’ingrédients naturels marocains." : locale === "ar" ? "نساعد المستوردين ومطوري التركيبات والعلامات التجميلية في اختيار المكونات الطبيعية المغربية." : "Moroccan Products Online connects importers, formulators and beauty brands with natural Moroccan ingredients."}
          </p>
        </div><img className="w-full h-72 lg:h-[430px] object-cover rounded-2xl" src="/assets/hero-argan-landscape.webp" alt=""/></div>
      </section>

      {/* Two Strategic Hubs — inside the scroll-driven dark zone, same mechanism
          as the homepage (IntersectionObserver class-toggle + CSS transition,
          reproducing O&3's own measured approach: not a continuous
          scroll-linked animation, not GSAP). The photo stays stable; only the
          surrounding color repaints. */}
      <ScrollThemeZone>
        <section className="section-pad">
          <div className="container-main space-y-14">
            <div className="grid gap-10 lg:grid-cols-12 items-center">
              <div className="lg:col-span-6 space-y-5 text-sm sm:text-base leading-relaxed" style={{ color: "var(--zone-text)" }}>
                <h2 className="text-section-heading font-bold" style={{ color: "var(--zone-heading)" }}>{locale==="fr"?"Un catalogue, plusieurs familles":locale==="ar"?"كتالوج واحد وفئات متعددة":"One catalogue, multiple product families"}</h2>
                <p>{locale==="fr"?"Moroccan Products Online réunit des huiles, des produits traditionnels du hammam, des accessoires, des parfums et des spécialités alimentaires. Notre objectif est de faciliter la préparation d'une commande mixte.":locale==="ar"?"يجمع الكتالوج الزيوت ومنتجات الحمام التقليدي والأدوات والعطور والأغذية المختارة بهدف تسهيل إعداد طلب متعدد المنتجات.":"Moroccan Products Online brings together oils, hammam products, accessories, fragrance and selected foods to make mixed-product buying easier."}</p>
                <p>{locale==="fr"?"Notre contact commercial se trouve à Marrakech. Les conditions de vente, la provenance et les documents sont confirmés pour chaque référence.":locale==="ar"?"نقطة الاتصال التجارية في مراكش، وتؤكد شروط البيع والمنشأ والوثائق لكل مرجع.":"Our commercial contact is in Marrakech. Terms, origin and documents are confirmed per reference."}</p>
                <p>{locale==="fr"?"Moroccan Organica est notre marque affiliée.":locale==="ar"?"Moroccan Organica علامة مرتبطة بنا.":"Moroccan Organica is an affiliated brand."} <a href={COMPANY.sisterBrand.url} className="underline">{COMPANY.sisterBrand.name}</a></p>
              </div>
              <div className="lg:col-span-6">
                <div className="overflow-hidden rounded-3xl">
                  <img
                    src="/assets/feature-sourcing.webp"
                    alt="Moroccan natural cosmetic production and artisanal sourcing"
                    className="h-96 w-full object-cover"
                  />
                </div>
              </div>
            </div>

            <div className="grid gap-8 md:grid-cols-2">
              <div><h3 className="text-xl font-semibold" style={{color:"var(--zone-heading)"}}>{locale==="fr"?"Contact à Marrakech":locale==="ar"?"التواصل في مراكش":"Marrakech contact"}</h3><p style={{color:"var(--zone-text)"}}>{COMPANY.hqAddress.full}</p></div>
              <div><h3 className="text-xl font-semibold" style={{color:"var(--zone-heading)"}}>{locale==="fr"?"Acheter avec méthode":locale==="ar"?"شراء منظم":"Buy with a clear brief"}</h3><p style={{color:"var(--zone-text)"}}>{locale==="fr"?"Indiquez les références, quantités, formats et destination.":locale==="ar"?"حدد المراجع والكميات والأشكال والوجهة.":"Specify product references, quantities, formats and destination."}</p></div>
            </div>
          </div>
        </section>

        {/* Stat counter — same "drip + count-up on scroll" idea as the reference
            video, built fresh as original SVG/code, with our own real,
            verifiable catalog numbers rather than any invented figure. */}
        <section className="section-pad overflow-hidden">
          <ScrollRevealStats className="container-main relative">
            <div className="grid gap-10 sm:grid-cols-3 max-w-3xl mx-auto">
              <ScrollCounter value={PRODUCTS.length}  eyebrow="Our Catalog" label="Products" />
              <ScrollCounter value={PRODUCT_CATEGORIES.length} eyebrow="Catalog" label="Categories" />
              <ScrollCounter value={INDUSTRIES.length} eyebrow="We Serve" label="Industries" />
            </div>
          </ScrollRevealStats>
        </section>
      </ScrollThemeZone>

      {/* Full botanical scroll-storytelling scene — see BotanicalStorytelling.tsx
          for the phase breakdown and why this uses a native scroll-progress
          technique rather than GSAP (documented in the implementation
          report). ~320vh tall on desktop; releases naturally into the final
          CTA below. */}
      <BotanicalStorytelling copy={dict.botanicalStory} heightVh={320} isRtl={isRtl} locale={locale} showMap />

      {/* Final CTA — flat dark brand surface, same "centered heading + pill
          button" pattern used across the rest of the site. */}
      <section className="bg-[var(--color-obsidian)] py-16 lg:py-24">
        <div className="container-main max-w-3xl mx-auto text-center space-y-6">
          <h2 className="text-section-heading font-bold text-white">
            Partner Directly With Our Moroccan Export Team
          </h2>
          <p className="text-white/75 text-lg">
            Samples, COA/MSDS documentation, and wholesale or private-label pricing — one message away.
          </p>
          <Link
            href={localePath(locale, "/request-quote")}
            className="inline-flex items-center gap-2 rounded-full bg-[var(--color-crimson)] px-8 py-4 text-sm font-semibold text-white hover:bg-[var(--color-crimson-dark)] transition-colors"
          >
            Partner With Our Moroccan Export Team <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </>
  );
}
