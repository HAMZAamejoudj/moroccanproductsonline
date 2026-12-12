import Link from "next/link";
import { categoryCopy } from "@/data/category-copy";
import { MapPin, Mail, Phone, Factory, ShieldCheck, Globe } from "lucide-react";
import { COMPANY, type Locale, localePath } from "@/lib/site";
import type { Dictionary } from "@/lib/i18n";
import { PRODUCT_CATEGORIES } from "@/data/products";

interface FooterProps {
  locale: Locale;
  dict: Dictionary;
}

export function Footer({ locale, dict }: FooterProps) {
  return (
    <footer className="bg-[var(--color-burgundy-deep)] text-[var(--color-sand)] border-t border-white/10">
      <div className="container-main py-16 lg:py-20">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <Link href={localePath(locale, "/")} className="inline-block" aria-label={`Moroccan Products Online — ${dict.nav.home}`}>
              <img
                src="/assets/logo-horizontal.webp"
                alt="Moroccan Products Online"
                width={200}
                height={48}
                className="h-14 w-auto object-contain footer-logo"
              />
            </Link>
            <p className="text-sm leading-relaxed text-[var(--color-sand)]/75">
              {dict.footer.description}
            </p>
          </div>

          {/* Product Catalog */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="font-sans text-base font-semibold text-[var(--color-background)]">
              {dict.footer.catalogCol}
            </h3>
            <ul className="space-y-2.5 text-sm text-[var(--color-sand)]/80">
              <li>
                <Link href={localePath(locale, "/products")} className="hover:text-white transition-colors">
                  {dict.megaMenu.viewAllProducts}
                </Link>
              </li>
              {PRODUCT_CATEGORIES.map((cat) => (
                <li key={cat.slug}>
                  <Link
                    href={localePath(locale, `/products?category=${cat.slug}`)}
                    rel="nofollow"
                    className="hover:text-white transition-colors"
                  >
                    {categoryCopy(locale, cat.slug).name}
                  </Link>
                </li>
              ))}
              <li>
                <Link href={localePath(locale, "/product-finder")} className="hover:text-white transition-colors">
                  {dict.megaMenu.productFinderLink}
                </Link>
              </li>
            </ul>
          </div>

          {/* Services + Resources */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-sans text-base font-semibold text-[var(--color-background)]">
              {dict.footer.solutionsCol}
            </h3>
            <ul className="space-y-2.5 text-sm text-[var(--color-sand)]/80">
              <li>
                <Link href={localePath(locale, "/wholesale")} className="hover:text-white transition-colors">
                  {dict.nav.wholesale}
                </Link>
              </li>
              <li>
                <Link href={localePath(locale, "/private-label")} className="hover:text-white transition-colors">
                  {dict.nav.privateLabel}
                </Link>
              </li>
              <li>
                <Link href={localePath(locale, "/export")} className="hover:text-white transition-colors">
                  {dict.nav.export}
                </Link>
              </li>
              <li>
                <Link href={localePath(locale, "/industries")} className="hover:text-white transition-colors">
                  {dict.nav.industries}
                </Link>
              </li>
            </ul>
            <h3 className="font-sans text-base font-semibold text-[var(--color-background)] pt-2">
              {dict.footer.companyCol}
            </h3>
            <ul className="space-y-2.5 text-sm text-[var(--color-sand)]/80">
              <li>
                <Link href={localePath(locale, "/")} className="hover:text-white transition-colors">
                  {dict.nav.home}
                </Link>
              </li>
              <li>
                <Link href={localePath(locale, "/benefits")} className="hover:text-white transition-colors">
                  {dict.nav.benefits}
                </Link>
              </li>
              <li>
                <Link href={localePath(locale, "/quality")} className="hover:text-white transition-colors">
                  {dict.nav.quality}
                </Link>
              </li>
              <li>
                <Link href={localePath(locale, "/guides")} className="hover:text-white transition-colors">
                  {dict.nav.guides}
                </Link>
              </li>
              <li>
                <Link href={localePath(locale, "/about")} className="hover:text-white transition-colors">
                  {dict.nav.about}
                </Link>
              </li>
              <li>
                <Link href={localePath(locale, "/faq")} className="hover:text-white transition-colors">
                  {dict.nav.faq}
                </Link>
              </li>
            </ul>
          </div>

          {/* Export Desk & Contact */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-sans text-base font-semibold text-[var(--color-background)]">
              {dict.footer.contactCol}
            </h3>
            <div className="space-y-3 text-sm text-[var(--color-sand)]/80">
              <div className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-[var(--color-background)] shrink-0 mt-0.5" />
                <div>
                  <span className="block text-xs uppercase tracking-wider text-white/50">
                    {dict.footer.hqLabel}
                  </span>
                  <span>{COMPANY.hqAddress.full}</span>
                </div>
              </div>
              
              <div className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 text-[var(--color-background)] shrink-0" />
                <a href={COMPANY.phoneHref} dir="ltr" className="hover:text-white transition-colors">
                  {COMPANY.phone}
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 text-[var(--color-background)] shrink-0" />
                <a href={COMPANY.emailHref} className="hover:text-white transition-colors">
                  {COMPANY.email}
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Legal */}
        <div className="mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/55">
          <p>© {new Date().getFullYear()} {dict.footer.rights}</p>
          <div className="flex items-center gap-6">
            <Link href={localePath(locale, "/privacy-policy")} className="hover:text-white transition-colors">
              {dict.footer.privacy}
            </Link>
            <Link href={localePath(locale, "/terms-of-service")} className="hover:text-white transition-colors">
              {dict.footer.terms}
            </Link>
            <Link href={localePath(locale, "/request-quote")} className="hover:text-[var(--color-background)] transition-colors">
              {dict.nav.requestQuote}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
