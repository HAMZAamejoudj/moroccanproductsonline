import { ProductCard } from "@/components/ProductCard";
import Link from "next/link";
import {
  ArrowUpRight,
  Factory,
  ShieldCheck,
  FileCheck2,
  Truck,
  Compass,
} from "lucide-react";
import { COMPANY, type Locale, localePath, isValidLocale } from "@/lib/site";
import { getDictionary } from "@/lib/i18n";
import { PRODUCTS, PRODUCT_CATEGORIES } from "@/data/products";
import { getGuides } from "@/data/guides";
import { getFaqs } from "@/data/faqs";
import { INDUSTRIES } from "@/data/industries";
import { getProductImage, CATEGORY_IMAGES } from "@/data/product-images";
import { FaqAccordion } from "@/components/FaqAccordion";
import { HeroSearch } from "@/components/HeroSearch";
import { ProductImage } from "@/components/ProductImage";
import { ProductCategoryCarousel } from "@/components/ProductCategoryCarousel";
import { ScrollThemeZone } from "@/components/ScrollThemeZone";
import { BotanicalStorytelling } from "@/components/BotanicalStorytelling";
import { GlobalReachMap } from "@/components/GlobalReachMap";
import type { PROJECTED_POINTS } from "@/data/world-geography";
import { JsonLd } from "@/components/JsonLd";
import { faqSchema } from "@/lib/schema";

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  const locale: Locale = isValidLocale(rawLocale) ? rawLocale : "en";
  const dict = getDictionary(locale);

  const featuredProducts = PRODUCTS.filter(p=>p.featured);
  const homeFaqs = getFaqs(locale).slice(0, 6);
  const homeGuides = getGuides(locale).slice(-3);

  return (
    <>
      <JsonLd data={faqSchema(homeFaqs)} />

      {/* 1. SEARCH-LED HERO (light, photography-led, no stats dashboard) */}
      <section className="home-hero bg-[var(--color-background)]">
        <div className="container-main py-12 lg:py-16">
          <div className="grid gap-10 lg:grid-cols-12 items-center">
            <div className="lg:col-span-5 space-y-6">
              <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[var(--color-crimson)]">
                {dict.hero.eyebrow}
              </p>
              <h1 className="text-hero font-semibold tracking-tight text-[var(--color-obsidian)]">
                {dict.hero.title}
              </h1>
              <p className="max-w-xl text-base sm:text-lg leading-relaxed text-[var(--color-stone-muted)]">
                {dict.hero.subtitle}
              </p>

              <HeroSearch
                locale={locale}
                placeholder={dict.hero.searchPlaceholder}
                buttonLabel={dict.hero.searchButton}
              />

              <div className="flex flex-wrap items-center gap-4 pt-1">
                <Link
                  href={localePath(locale, "/products")}
                  className="inline-flex items-center gap-2 rounded-full bg-[var(--color-crimson)] px-6 py-3.5 text-sm font-semibold text-white  hover:bg-[var(--color-crimson-dark)] transition-colors"
                >
                  {dict.hero.primaryCta}
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
                <Link
                  href={localePath(locale, "/request-quote")}
                  className="inline-flex items-center gap-2 rounded-full border border-[var(--color-border-warm)] px-6 py-3.5 text-sm font-semibold text-[var(--color-charcoal)] hover:border-[var(--color-crimson)] hover:text-[var(--color-crimson)] transition-colors"
                >
                  {dict.hero.secondaryCta}
                </Link>
                <Link
                  href={localePath(locale, "/product-finder")}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--color-charcoal)] hover:text-[var(--color-crimson)]"
                >
                  
                  {dict.megaMenu.productFinderLink}
                </Link>
              </div>

              <p className="text-sm text-[var(--color-stone-muted)] pt-1">
                {dict.hero.trustNote}
              </p>
            </div>

            <div className="lg:col-span-7">
              <div className="relative h-72 sm:h-96 lg:h-[35rem] overflow-hidden rounded-2xl hero-photography">
                <img
                  src="/assets/hero-argan-landscape.webp"
                  alt="Moroccan landscape illustration"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. COMMERCIAL INFORMATION STRIP */}
      <section className="border-y border-[var(--color-border-warm)] bg-[var(--color-sand)]">
        <div className="container-main py-5 flex flex-wrap items-center justify-center gap-x-8 gap-y-2 text-xs sm:text-sm font-medium text-[var(--color-charcoal)]">
          <span>{locale === "ar" ? "مراكش، المغرب" : "Marrakech, Morocco"}</span>
          <span className="text-[var(--color-border-warm)]">•</span>
          <span>{dict.nav.wholesale}</span>
          <span className="text-[var(--color-border-warm)]">•</span>
          <span>{dict.nav.privateLabel}</span>
          <span className="text-[var(--color-border-warm)]">•</span>
          <span>{locale === "fr" ? "Documents sur demande" : locale === "ar" ? "الوثائق عند الطلب" : "Documents on request"}</span>
          <span className="text-[var(--color-border-warm)]">•</span>
          <span>{dict.nav.export}</span>
        </div>
      </section>

      {/* 3. EXPLORE CATEGORIES — horizontal product category carousel */}
      <ProductCategoryCarousel locale={locale} dict={dict} />

      {/* 4. FEATURED PRODUCTS */}
      <section className="section-pad bg-[var(--color-sand)] border-y border-[var(--color-border-warm)]">
        <div className="container-main space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-2xl space-y-3">
              <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[var(--color-crimson)]">
                {dict.sections.featuredEyebrow}
              </p>
              <h2 className="text-section-heading font-bold text-[var(--color-obsidian)]">
                {dict.sections.featuredTitle}
              </h2>
              <p className="text-base text-[var(--color-stone-muted)]">
                {dict.sections.featuredDesc}
              </p>
            </div>
            <Link
              href={localePath(locale, "/products")}
              className="inline-flex items-center gap-2 rounded-full border border-[var(--color-obsidian)] px-6 py-3 text-sm font-semibold text-[var(--color-obsidian)] hover:bg-[var(--color-obsidian)] hover:text-white transition-colors self-start"
            >
              {dict.sections.viewAllProducts}
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mpo-catalog-grid mpo-related-grid">
            {featuredProducts.map(product=><ProductCard key={product.slug} product={product} locale={locale}/>)}
          </div>
        </div>
      </section>

      {/* 5. INDUSTRIES WE SERVE */}
      <section className="section-pad bg-[var(--color-background)]">
        <div className="container-main space-y-12">
          <div className="max-w-3xl space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[var(--color-crimson)]">
              {dict.industries.eyebrow}
            </p>
            <h2 className="text-section-heading font-bold text-[var(--color-obsidian)]">
              {dict.industries.title}
            </h2>
            <p className="text-base text-[var(--color-stone-muted)]">{dict.industries.intro}</p>
          </div>

          <div className="grid gap-x-10 gap-y-7 sm:grid-cols-2 lg:grid-cols-3">
            {dict.industries.items.map((item, idx) => {
              const slug = INDUSTRIES[idx]?.slug;
              const href = slug ? localePath(locale, `/industries/${slug}`) : localePath(locale, "/industries");
              return (
                <Link
                  key={item.name}
                  href={href}
                  className="group border-s-2 border-[var(--color-crimson)] ps-5 space-y-1.5 block"
                >
                  <h3 className="text-lg font-semibold text-[var(--color-obsidian)] group-hover:text-[var(--color-crimson)] transition-colors">
                    {item.name}
                  </h3>
                  <p className="text-sm leading-relaxed text-[var(--color-stone-muted)]">
                    {item.description}
                  </p>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. WHOLESALE / PRIVATE LABEL / EXPORT — photography-led editorial sections,
          replacing the previous generic icon-card + checklist pattern. Each block links
          through to its existing commercial page, which keeps the technical detail. */}
      <section className="bg-[var(--color-background)]">
        <div className="container-main section-pad grid gap-10 lg:grid-cols-12 items-center">
          <div className="lg:col-span-6 overflow-hidden rounded-2xl h-80 lg:h-[440px]">
            <img data-editorial-photo
              src="/assets/products/organic-prickly-pear-seed-oil-bulk.webp"
              alt="Bulk Moroccan botanical oils in jerrycans ready for wholesale shipment"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="lg:col-span-6 space-y-5">
            <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[var(--color-crimson)]">
              {dict.sections.servicesEyebrow}
            </p>
            <h2 className="text-section-heading font-bold text-[var(--color-obsidian)]">
              {locale === "fr" ? "Un achat en gros simplifié" : locale === "ar" ? "شراء الجملة بسهولة" : "Wholesale Made Simple"}
            </h2>
            <p className="text-lg leading-relaxed text-[var(--color-stone-muted)]">
              {locale === "fr" ? "Composez un assortiment de produits et indiquez les quantités, les grades et la destination dans une même demande. Les conditions et documents sont confirmés par référence." : locale === "ar" ? "اجمع المنتجات المطلوبة وحدد الكميات والدرجات والوجهة في طلب واحد. تؤكد الشروط والوثائق لكل مرجع." : "Build a mixed assortment and specify quantities, grades and destination in one inquiry. Terms and documents are confirmed by product."}
            </p>
            <Link
              href={localePath(locale, "/wholesale")}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--color-crimson)] hover:underline"
            >
              {locale === "fr" ? "Découvrir la vente en gros" : locale === "ar" ? "اكتشف البيع بالجملة" : "Explore Bulk Supply Program"} <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        <div className="container-main section-pad grid gap-10 lg:grid-cols-12 items-center border-t border-[var(--color-border-warm)]">
          <div className="lg:col-span-6 lg:order-2 overflow-hidden rounded-2xl h-80 lg:h-[440px]">
            <img data-editorial-photo
              src="/assets/products/moroccan-beldi-black-soap-bulk.webp"
              alt="Private label Moroccan skincare formulation and packaging"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="lg:col-span-6 lg:order-1 space-y-5">
            <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[var(--color-crimson)]">
              Private Label
            </p>
            <h2 className="text-section-heading font-bold text-[var(--color-obsidian)]">
              {locale === "fr" ? "Votre marque, votre assortiment marocain." : locale === "ar" ? "علامتك، مجموعتك المغربية." : "Your Brand. Our Moroccan Expertise."}
            </h2>
            <p className="text-lg leading-relaxed text-[var(--color-stone-muted)]">
              {locale === "fr" ? "Sélectionnez les références adaptées à votre marque. La formule, le conditionnement, le minimum de commande et les exigences du marché sont à confirmer pour chaque projet." : locale === "ar" ? "اختر المنتجات المناسبة لعلامتك. تؤكد التركيبة والتعبئة والحد الأدنى ومتطلبات السوق لكل مشروع." : "Select the items suited to your brand. Formula, packaging, MOQ and destination requirements are confirmed for each project."}
            </p>
            <Link
              href={localePath(locale, "/private-label")}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--color-crimson)] hover:underline"
            >
              {locale === "fr" ? "Découvrir la marque blanche" : locale === "ar" ? "اكتشف العلامة الخاصة" : "Explore Private Label Manufacturing"} <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        <div className="container-main section-pad grid gap-10 lg:grid-cols-12 items-center border-t border-[var(--color-border-warm)]">
          <div className="lg:col-span-6 overflow-hidden rounded-2xl h-80 lg:h-[440px]">
            <img data-editorial-photo
              src="/assets/feature-logistics.webp"
              alt="Container export logistics from Casablanca and Tangier Med"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="lg:col-span-6 space-y-5">
            <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[var(--color-crimson)]">
              Export &amp; Logistics
            </p>
            <h2 className="text-section-heading font-bold text-[var(--color-obsidian)]">
              {locale === "fr" ? "Du Maroc vers le monde" : locale === "ar" ? "من المغرب إلى العالم" : "From Morocco to the World"}
            </h2>
            <p className="text-lg leading-relaxed text-[var(--color-stone-muted)]">
              {locale === "fr" ? "Indiquez votre pays de destination et les produits souhaités. Nous étudions les options de transport, les documents applicables et les conditions commerciales avant le devis." : locale === "ar" ? "حدد بلد الوجهة والمنتجات المطلوبة. ندرس خيارات النقل والوثائق المناسبة والشروط التجارية قبل تقديم عرض السعر." : "Specify your destination and desired products. Transport options, applicable documents and terms are reviewed before quotation."}
            </p>
            <Link
              href={localePath(locale, "/export")}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--color-crimson)] hover:underline"
            >
              {locale === "fr" ? "Découvrir l’export" : locale === "ar" ? "اكتشف التصدير" : "Explore Export & Logistics"} <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 7. SOURCING & ORIGIN EDITORIAL SPLIT */}
      <section className="section-pad bg-[var(--color-background)]">
        <div className="container-main grid gap-12 lg:grid-cols-12 items-center">
          <div className="lg:col-span-6 grid grid-cols-2 gap-4">
            <div className="overflow-hidden rounded-2xl border border-[var(--color-border-warm)] h-72">
              <img
                src="/assets/feature-sourcing.webp"
                alt="Direct Moroccan botanical skincare sourcing"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="overflow-hidden rounded-2xl border border-[var(--color-border-warm)] h-72 mt-8">
              <img
                src="/assets/feature-logistics.webp"
                alt="International container port and B2B export logistics from Morocco"
                className="h-full w-full object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-6 space-y-6">
            <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[var(--color-crimson)]">
              {dict.sections.whyMoroccoEyebrow}
            </p>
            <h2 className="text-section-heading font-bold text-[var(--color-obsidian)]">
              {dict.sections.whyMoroccoTitle}
            </h2>
            <p className="text-base leading-relaxed text-[var(--color-stone-muted)]">
              {dict.sections.whyMoroccoDesc}
            </p>
            <div className="grid sm:grid-cols-2 gap-4 pt-2">
              <div className="rounded-xl bg-[var(--color-sand)] border border-[var(--color-border-warm)] p-4 space-y-1.5">
                
                <h3 className="text-base font-semibold text-[var(--color-obsidian)]">{locale === "fr" ? "Choix des produits" : locale === "ar" ? "اختيار المنتجات" : "Product selection"}</h3>
                <p className="text-xs leading-relaxed text-[var(--color-stone-muted)]">
                  {locale === "fr" ? "Comparez les formats, les grades et les documents disponibles avant la commande." : locale === "ar" ? "قارن الأشكال والدرجات والوثائق المتاحة قبل الطلب." : "Compare formats, grades and available documents before ordering."}
                </p>
              </div>
              <div className="rounded-xl bg-[var(--color-sand)] border border-[var(--color-border-warm)] p-4 space-y-1.5">
                
                <h3 className="text-base font-semibold text-[var(--color-obsidian)]">{locale === "fr" ? "Bureau commercial de Marrakech" : locale === "ar" ? "المكتب التجاري بمراكش" : "Marrakesh Export Desk"}</h3>
                <p className="text-xs leading-relaxed text-[var(--color-stone-muted)]">
                  {locale === "fr" ? "Un point de contact pour préparer votre demande de produits, de documents et de transport." : locale === "ar" ? "نقطة اتصال لتحضير طلب المنتجات والوثائق والنقل." : "One contact point to prepare your product, documentation and freight inquiry."}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7b. COLLABORATION & MOROCCAN EXPERTISE — net new. Large stable photo left,
          heading+text right; this and everything through Global Reach sits inside the
          scroll-driven dark zone (ScrollThemeZone), reproducing O&3's own measured
          mechanism: a class toggle + a 0.6s CSS color transition, not a continuous
          scroll-linked animation, not GSAP. The image itself never moves or recolors. */}
      {/* Shorter botanical scroll scene (condensed vs. the About page's full
          version — same component, smaller heightVh) bridging the light
          Sourcing section above into the dark ScrollThemeZone below, per the
          brief's placement guidance. Its own sticky stage is released well
          before ScrollThemeZone's IntersectionObserver engages, so the two
          never compete for the same scroll position. */}
      <BotanicalStorytelling copy={dict.botanicalStory} heightVh={245} isRtl={locale === "ar"} locale={locale} />

      <ScrollThemeZone>
        <section className="section-pad">
          <div className="container-main grid gap-10 lg:grid-cols-12 items-center">
            <div className="lg:col-span-6 overflow-hidden rounded-2xl h-80 lg:h-[480px]">
              <img
                src="/assets/hero-argan-landscape.webp"
                alt="Moroccan landscape illustration"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="lg:col-span-6 space-y-6">
              <p className="text-xs font-semibold uppercase tracking-[0.08em]" style={{ color: "var(--zone-heading)" }}>
                {dict.collaboration.eyebrow}
              </p>
              <h2 className="text-section-heading font-bold" style={{ color: "var(--zone-heading)" }}>
                {dict.collaboration.title}
              </h2>
              <p className="text-lg leading-relaxed" style={{ color: "var(--zone-text)" }}>
                {dict.collaboration.paragraph1}
              </p>
              <p className="text-lg leading-relaxed" style={{ color: "var(--zone-text)" }}>
                {dict.collaboration.paragraph2}
              </p>
              <Link
                href={localePath(locale, "/about")}
                className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-opacity hover:opacity-90"
                style={{ backgroundColor: "var(--zone-cta-bg)", color: "var(--zone-cta-text)" }}
              >
                {dict.collaboration.ctaLabel} <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </section>

        {/* 8. QUALITY & ACCREDITATION — a light panel floating inside the dark zone */}
        <section className="section-pad">
          <div className="container-main">
            <div
              className="rounded-3xl p-8 lg:p-12 space-y-10"
              style={{ backgroundColor: "var(--zone-panel-bg)" }}
            >
              <div className="max-w-3xl mx-auto text-center space-y-3">
                <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[var(--color-crimson)]">
                  {dict.sections.qualityEyebrow}
                </p>
                <h2 className="text-section-heading font-bold text-[var(--color-obsidian)]">
                  {dict.sections.qualityTitle}
                </h2>
                <p className="text-base text-[var(--color-stone-muted)]">
                  {dict.sections.qualityDesc}
                </p>
              </div>

              

              <div className="rounded-2xl border border-[var(--color-border-warm)] bg-[var(--color-background)] p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6">
                <div className="flex items-start gap-4">
                  
                  <div>
                    <h3 className="text-xl font-semibold text-[var(--color-obsidian)]">
                      {locale === "fr" ? "Besoin de documents avant de commander ?" : locale === "ar" ? "هل تحتاج إلى وثائق قبل الطلب؟" : "Need product documents before ordering?"}
                    </h3>
                    <p className="text-sm text-[var(--color-stone-muted)] mt-1">
                      {locale === "fr" ? "Demandez les documents applicables au produit et au lot choisis." : locale === "ar" ? "اطلب الوثائق المناسبة للمنتج والدفعة المختارين." : "Ask for the documents applicable to the selected product and lot."}
                    </p>
                  </div>
                </div>
                <Link
                  href={localePath(locale, "/quality")}
                  className="shrink-0 inline-flex items-center gap-2 rounded-full bg-[var(--color-obsidian)] px-6 py-3 text-sm font-semibold text-white hover:opacity-90 transition-opacity"
                >
                  {locale === "fr" ? "Consulter les documents" : locale === "ar" ? "راجع الوثائق" : "Review documentation"} <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* 8b. GLOBAL REACH — original SVG map, Morocco as verified origin */}
        <section className="section-pad">
          <div className="container-main space-y-10">
            <div className="max-w-2xl space-y-3">
              <p className="text-xs font-semibold uppercase tracking-[0.08em]" style={{ color: "var(--zone-heading)" }}>
                {dict.globalReach.eyebrow}
              </p>
              <h2 className="text-section-heading font-bold" style={{ color: "var(--zone-heading)" }}>
                {dict.globalReach.title}
              </h2>
              <p className="text-lg leading-relaxed" style={{ color: "var(--zone-text)" }}>
                {dict.globalReach.intro}
              </p>
              <p className="text-xs italic" style={{ color: "var(--zone-text)", opacity: 0.7 }}>
                {dict.globalReach.mapCaption}
              </p>
            </div>

            <GlobalReachMap
              locale={locale}
              origin={{ name: dict.globalReach.originName, caption: dict.globalReach.originCaption }}
              illustrativeNote={dict.globalReach.illustrativeNote}
              regions={[
                { id: "europe", point: "france", status: "potential", name: dict.globalReach.regions[0].name, caption: dict.globalReach.regions[0].caption },
                { id: "north-america", point: "unitedStates", status: "potential", name: dict.globalReach.regions[1].name, caption: dict.globalReach.regions[1].caption },
                { id: "middle-east", point: "unitedArabEmirates", status: "potential", name: dict.globalReach.regions[2].name, caption: dict.globalReach.regions[2].caption },
                { id: "africa", point: "southAfrica", status: "potential", name: dict.globalReach.regions[3].name, caption: dict.globalReach.regions[3].caption },
                { id: "asia-pacific", point: "india", status: "potential", name: dict.globalReach.regions[4].name, caption: dict.globalReach.regions[4].caption },
              ]}
              secondaryMarkets={dict.globalReach.secondaryMarkets.map((m) => ({ ...m, point: m.id as keyof typeof PROJECTED_POINTS }))}
            />

            <div
              className="rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6"
              style={{ backgroundColor: "var(--zone-panel-bg)" }}
            >
              <div>
                <h3 className="text-xl font-semibold text-[var(--color-obsidian)]">
                  {dict.globalReach.contactTitle}
                </h3>
                <p className="text-sm text-[var(--color-stone-muted)] mt-1">
                  {dict.globalReach.contactDesc}
                </p>
              </div>
              <div className="flex flex-wrap gap-3 shrink-0">
                <Link
                  href={localePath(locale, "/contact")}
                  className="inline-flex items-center gap-2 rounded-full border border-[var(--color-border-warm)] px-6 py-3 text-sm font-semibold text-[var(--color-obsidian)] hover:opacity-80 transition-opacity"
                >
                  {dict.globalReach.primaryCta}
                </Link>
                <Link
                  href={localePath(locale, "/request-quote")}
                  className="inline-flex items-center gap-2 rounded-full bg-[var(--color-crimson)] px-6 py-3 text-sm font-semibold text-white hover:opacity-90 transition-opacity"
                >
                  {dict.globalReach.secondaryCta} <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </section>
      </ScrollThemeZone>

      {/* 9. BLOG / STORIES PREVIEW */}
      <section className="section-pad bg-[var(--color-background)]">
        <div className="container-main space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-2xl space-y-3">
              <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[var(--color-crimson)]">
                {dict.sections.guidesEyebrow}
              </p>
              <h2 className="text-section-heading font-bold text-[var(--color-obsidian)]">
                {dict.sections.guidesTitle}
              </h2>
              <p className="text-base text-[var(--color-stone-muted)]">
                {dict.sections.guidesDesc}
              </p>
            </div>
            <Link
              href={localePath(locale, "/guides")}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--color-crimson)] hover:underline"
            >
              {dict.nav.guides === "Blog" ? "View All Articles" : dict.nav.guides} <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {homeGuides.map((guide) => (
              <article
                key={guide.slug}
                className="group rounded-2xl border border-[var(--color-border-warm)] bg-white overflow-hidden hover:border-[var(--color-crimson)] transition-colors"
              >
                <div className="h-44 overflow-hidden">
                  <img src={guide.image} alt={guide.title} className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="p-6 space-y-3">
                  <div className="flex items-center gap-3 text-xs text-[var(--color-stone-muted)]">
                    <span className="rounded-full bg-[var(--color-sand)] px-3 py-1 font-semibold text-[var(--color-crimson)]">
                      {guide.category}
                    </span>
                    <span>{guide.readTime}</span>
                  </div>
                  <h3 className="text-lg font-semibold leading-snug text-[var(--color-obsidian)] group-hover:text-[var(--color-crimson)] transition-colors">
                    <Link href={localePath(locale, `/guides/${guide.slug}`)}>
                      {guide.title}
                    </Link>
                  </h3>
                  <Link
                    href={localePath(locale, `/guides/${guide.slug}`)}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--color-obsidian)] group-hover:text-[var(--color-crimson)] transition-colors"
                  >
                    {dict.sections.readGuide} <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 10. FAQ */}
      <section className="section-pad bg-[var(--color-sand)] border-y border-[var(--color-border-warm)]">
        <div className="container-main max-w-4xl space-y-10">
          <div className="text-center space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[var(--color-crimson)]">
              {dict.sections.faqEyebrow}
            </p>
            <h2 className="text-section-heading font-bold text-[var(--color-obsidian)]">
              {dict.sections.faqTitle}
            </h2>
          </div>

          <FaqAccordion items={homeFaqs} />

          <div className="text-center">
            <Link
              href={localePath(locale, "/faq")}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--color-crimson)] hover:underline"
            >
              {locale === "fr" ? "Toutes les questions" : locale === "ar" ? "جميع الأسئلة" : "Read all buying FAQs"} <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 11. FINAL CTA (flat brand color, no dark gradient) */}
      <section className="bg-[var(--color-burgundy-deep)] text-white">
        <div className="container-main py-16 lg:py-20 text-center space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/30 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.06em]">
            
            {dict.nav.export}
          </div>
          <h2 className="text-section-heading font-bold max-w-3xl mx-auto">
            {dict.sections.ctaTitle}
          </h2>
          <p className="text-base text-white/85 max-w-2xl mx-auto">
            {dict.sections.ctaDesc}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <Link
              href={localePath(locale, "/request-quote")}
              className="inline-flex items-center gap-2 rounded-full bg-white px-8 py-4 text-sm font-semibold text-[var(--color-crimson)] hover:bg-white/90 transition-colors"
            >
              {dict.sections.ctaPrimary}
              <ArrowUpRight className="h-4 w-4" />
            </Link>
            <a
              href={COMPANY.whatsappUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/40 px-8 py-4 text-sm font-semibold text-white hover:bg-white/10 transition-colors"
            >
              {dict.sections.ctaSecondary}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
