"use client";

import Link from "next/link";
import { categoryCopy } from "@/data/category-copy";
import { usePathname } from "next/navigation";
import { useEffect, useState, type ReactNode } from "react";
import {
  Menu,
  X,
  Globe,
  ArrowUpRight,
  Phone,
  ChevronDown,
  Search,
} from "lucide-react";
import { COMPANY, LOCALES, type Locale, localePath } from "@/lib/site";
import { PRODUCT_CATEGORIES, PRODUCTS } from "@/data/products";
import { productCopy } from "@/data/product-copy";
import type { Dictionary } from "@/lib/i18n";

interface HeaderProps {
  locale: Locale;
  dict: Dictionary;
}

export function Header({ locale, dict }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<"products" | "solutions" | "industries" | null>(null);
  const pathname = usePathname() || "/";

  useEffect(() => { setMobileOpen(false); setOpenMenu(null); }, [pathname]);

  const cleanPath = pathname.replace(/^\/(en|fr|ar)(?=\/|$)/, "") || "/";

  const close = () => {
    setOpenMenu(null);
    setMobileOpen(false);
  };

  return (
    <header className="site-header sticky top-0 z-50 border-b border-[var(--color-border-warm)] bg-[var(--color-background)]" onKeyDown={(e) => { if (e.key === "Escape") close(); }}>
      {/* Utility bar */}
      <div className="hidden lg:block border-b border-[var(--color-border-warm)] bg-[var(--color-sand)] text-xs">
        <div className="container-main flex items-center justify-between gap-2 py-2">
          <div className="flex items-center gap-x-5 text-[var(--color-stone-muted)]">
            <span>{dict.topbar.origin}</span>
            <span className="text-[var(--color-border-warm)]">•</span>
            <span>{dict.topbar.shipping}</span>
          </div>
          <div className="flex items-center gap-4">
            <a
              href={COMPANY.phoneHref}
              className="inline-flex items-center gap-1.5 text-[var(--color-stone-muted)] hover:text-[var(--color-crimson)] transition-colors"
            >
              <Phone className="h-3.5 w-3.5" />
              <span dir="ltr">{COMPANY.phone}</span>
            </a>
            <a
              href={COMPANY.whatsappUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-semibold text-[var(--color-crimson)] hover:text-[var(--color-crimson-dark)] transition-colors"
            >
              <span>{dict.topbar.whatsappCta}</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <div className="flex items-center gap-1 border-s border-[var(--color-border-warm)] ps-3">
              <Globe className="h-3.5 w-3.5 text-[var(--color-stone-muted)] me-0.5" />
              {LOCALES.map((loc) => (
                <Link
                  key={loc}
                  href={localePath(loc, cleanPath)}
                  className={`px-1.5 py-0.5 rounded text-[11px] uppercase tracking-wider transition-colors ${
                    loc === locale
                      ? "bg-[var(--color-crimson)] text-white font-semibold"
                      : "text-[var(--color-stone-muted)] hover:text-[var(--color-obsidian)]"
                  }`}
                >
                  {loc}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Main row */}
      <div className="container-main site-nav-row flex h-20 items-center justify-between gap-4">
        <Link
          href={localePath(locale, "/")}
          className="flex items-center gap-3 shrink-0"
          aria-label={`Moroccan Products Online — ${dict.nav.home}`}
          onClick={close}
        >
          <img
            src="/assets/logo-horizontal.webp"
            alt="Moroccan Products Online"
            width={196}
            height={48}
            className="site-logo h-12 w-auto object-contain"
          />
        </Link>

        <nav
          className="hidden xl:flex items-center gap-1"
          aria-label="Main Navigation"
          onMouseLeave={() => setOpenMenu(null)}
        >
          <Link
            href={localePath(locale, "/")}
            onClick={close}
            aria-current={cleanPath === "/" ? "page" : undefined}
            className="px-3 py-2 text-sm font-medium text-[var(--color-charcoal)] hover:text-[var(--color-crimson)] transition-colors"
          >
            {dict.nav.home}
          </Link>
          {/* Products mega menu */}
          <div className="relative">
            <button
              type="button"
              className="flex items-center gap-1 px-3 py-2 text-sm font-medium text-[var(--color-charcoal)] hover:text-[var(--color-crimson)] transition-colors"
              onMouseEnter={() => setOpenMenu("products")}
              onClick={() => setOpenMenu("products")}
              aria-expanded={openMenu === "products"}
            >
              {dict.nav.products}
              <ChevronDown className="h-3.5 w-3.5" />
            </button>
            {openMenu === "products" && (
              <div className="absolute start-0 top-full w-[640px] rounded-xl border border-[var(--color-border-warm)] bg-white p-6 shadow-lg grid grid-cols-2 gap-x-8 gap-y-3">
                <div className="col-span-2 text-[11px] font-semibold uppercase tracking-wider text-[var(--color-stone-muted)]">
                  {dict.megaMenu.categoriesTitle}
                </div>
                {PRODUCT_CATEGORIES.map((cat) => (
                  <Link
                    key={cat.slug}
                    href={localePath(locale, `/products?category=${cat.slug}`)}
                    onClick={close}
                    rel="nofollow"
                    className="block text-sm text-[var(--color-charcoal)] hover:text-[var(--color-crimson)] py-1 transition-colors"
                  >
                    {categoryCopy(locale, cat.slug).name}
                  </Link>
                ))}
                <div className="col-span-2 border-t border-[var(--color-border-warm)] pt-4 mt-1 text-[11px] font-semibold uppercase tracking-wider text-[var(--color-stone-muted)]">
                  {dict.megaMenu.popularProductsTitle}
                </div>
                {PRODUCTS.filter((p) => p.featured).map((p) => (
                  <Link
                    key={p.slug}
                    href={localePath(locale, `/products/${p.slug}`)}
                    onClick={close}
                    className="block text-sm text-[var(--color-charcoal)] hover:text-[var(--color-crimson)] py-1 transition-colors truncate"
                  >
                    {productCopy(p, locale).title}
                  </Link>
                ))}
                <div className="col-span-2 flex items-center justify-between border-t border-[var(--color-border-warm)] pt-4 mt-1">
                  <Link
                    href={localePath(locale, "/products")}
                    onClick={close}
                    className="text-sm font-semibold text-[var(--color-crimson)] hover:underline"
                  >
                    {dict.megaMenu.viewAllProducts}
                  </Link>
                  <Link
                    href={localePath(locale, "/product-finder")}
                    onClick={close}
                    className="text-sm font-semibold text-[var(--color-charcoal)] hover:text-[var(--color-crimson)]"
                  >
                    {dict.megaMenu.productFinderLink}
                  </Link>
                </div>
              </div>
            )}
          </div>

          {/* Solutions dropdown */}
          <div className="relative">
            <button
              type="button"
              className="flex items-center gap-1 px-3 py-2 text-sm font-medium text-[var(--color-charcoal)] hover:text-[var(--color-crimson)] transition-colors"
              onMouseEnter={() => setOpenMenu("solutions")}
              onClick={() => setOpenMenu("solutions")}
              aria-expanded={openMenu === "solutions"}
            >
              {dict.nav.solutions}
              <ChevronDown className="h-3.5 w-3.5" />
            </button>
            {openMenu === "solutions" && (
              <div className="absolute start-0 top-full w-64 rounded-xl border border-[var(--color-border-warm)] bg-white p-3 shadow-lg">
                {dict.megaMenu.solutionsItems.map((item) => (
                  <Link
                    key={item.href}
                    href={localePath(locale, item.href)}
                    onClick={close}
                    className="block rounded-lg px-3 py-2.5 text-sm text-[var(--color-charcoal)] hover:bg-[var(--color-sand)] hover:text-[var(--color-crimson)] transition-colors"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            )}
          </div>

          {/* Industries dropdown */}
          <div className="relative">
            <button
              type="button"
              className="flex items-center gap-1 px-3 py-2 text-sm font-medium text-[var(--color-charcoal)] hover:text-[var(--color-crimson)] transition-colors"
              onMouseEnter={() => setOpenMenu("industries")}
              onClick={() => setOpenMenu("industries")}
              aria-expanded={openMenu === "industries"}
            >
              {dict.nav.industries}
              <ChevronDown className="h-3.5 w-3.5" />
            </button>
            {openMenu === "industries" && (
              <div className="absolute start-0 top-full w-[640px] rounded-xl border border-[var(--color-border-warm)] bg-white p-6 shadow-lg grid grid-cols-[1fr_1fr_auto] gap-x-6 gap-y-1">
                {dict.megaMenu.industriesItems.slice(0, 4).map((item) => (
                  <Link
                    key={item.href}
                    href={localePath(locale, item.href)}
                    onClick={close}
                    className="block rounded-lg px-3 py-2.5 text-sm text-[var(--color-charcoal)] hover:bg-[var(--color-sand)] hover:text-[var(--color-crimson)] transition-colors"
                  >
                    {item.label}
                  </Link>
                ))}
                <div className="row-span-4 w-40 overflow-hidden rounded-xl">
                  <img
                    src="/assets/feature-sourcing.webp"
                    alt="Moroccan natural product sourcing and manufacturing"
                    className="h-full w-full object-cover"
                  />
                </div>
                {dict.megaMenu.industriesItems.slice(4).map((item) => (
                  <Link
                    key={item.href}
                    href={localePath(locale, item.href)}
                    onClick={close}
                    className="block rounded-lg px-3 py-2.5 text-sm text-[var(--color-charcoal)] hover:bg-[var(--color-sand)] hover:text-[var(--color-crimson)] transition-colors"
                  >
                    {item.label}
                  </Link>
                ))}
                <div className="col-span-2 border-t border-[var(--color-border-warm)] pt-3 mt-1">
                  <Link
                    href={localePath(locale, "/industries")}
                    onClick={close}
                    className="text-sm font-semibold text-[var(--color-crimson)] hover:underline"
                  >
                    {dict.megaMenu.viewAllIndustries}
                  </Link>
                </div>
              </div>
            )}
          </div>

          <Link
            href={localePath(locale, "/quality")}
            className="px-3 py-2 text-sm font-medium text-[var(--color-charcoal)] hover:text-[var(--color-crimson)] transition-colors"
          >
            {dict.nav.quality}
          </Link>
          <Link
            href={localePath(locale, "/benefits")}
            className="px-3 py-2 text-sm font-medium text-[var(--color-charcoal)] hover:text-[var(--color-crimson)] transition-colors"
          >
            {dict.nav.benefits}
          </Link>
          <Link
            href={localePath(locale, "/guides")}
            className="px-3 py-2 text-sm font-medium text-[var(--color-charcoal)] hover:text-[var(--color-crimson)] transition-colors"
          >
            {dict.nav.guides}
          </Link>
          <Link
            href={localePath(locale, "/about")}
            className="px-3 py-2 text-sm font-medium text-[var(--color-charcoal)] hover:text-[var(--color-crimson)] transition-colors"
          >
            {dict.nav.about}
          </Link>
        </nav>

        <div className="hidden xl:flex items-center gap-2">
          <Link
            href={localePath(locale, "/products")}
            aria-label={dict.megaMenu.viewAllProducts}
            className="inline-flex items-center justify-center rounded-full border border-[var(--color-border-warm)] h-10 w-10 text-[var(--color-charcoal)] hover:border-[var(--color-crimson)] hover:text-[var(--color-crimson)] transition-colors"
          >
            <Search className="h-4 w-4" />
          </Link>
          <Link
            href={localePath(locale, "/contact")}
            className="text-sm font-medium text-[var(--color-charcoal)] hover:text-[var(--color-crimson)] px-3 py-2 transition-colors"
          >
            {dict.nav.contact}
          </Link>
          <Link
            href={localePath(locale, "/request-quote")}
            className="inline-flex items-center gap-2 rounded-full bg-[var(--color-crimson)] px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-[var(--color-crimson-dark)] transition-colors"
          >
            {dict.nav.requestQuote}
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((v) => !v)}
          className="xl:hidden inline-flex items-center justify-center rounded-lg border border-[var(--color-border-warm)] p-2 text-[var(--color-obsidian)]"
          aria-label="Toggle Menu"
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="xl:hidden border-t border-[var(--color-border-warm)] bg-white max-h-[calc(100vh-5rem)] overflow-y-auto">
          <div className="container-main py-4 flex flex-col gap-1">
            <Link
              href={localePath(locale, "/")}
              onClick={close}
              aria-current={cleanPath === "/" ? "page" : undefined}
              className="py-3 text-base font-medium text-[var(--color-charcoal)] border-b border-[var(--color-border-warm)]/60"
            >
              {dict.nav.home}
            </Link>
            <MobileSection title={dict.nav.products}>
              {PRODUCT_CATEGORIES.map((cat) => (
                <Link
                  key={cat.slug}
                  href={localePath(locale, `/products?category=${cat.slug}`)}
                  onClick={close}
                  rel="nofollow"
                  className="block py-2 text-sm text-[var(--color-charcoal)]"
                >
                  {categoryCopy(locale, cat.slug).name}
                </Link>
              ))}
              <Link href={localePath(locale, "/products")} onClick={close} className="block py-2 text-sm font-semibold text-[var(--color-crimson)]">
                {dict.megaMenu.viewAllProducts}
              </Link>
              <Link href={localePath(locale, "/product-finder")} onClick={close} className="block py-2 text-sm font-semibold text-[var(--color-charcoal)]">
                {dict.megaMenu.productFinderLink}
              </Link>
            </MobileSection>

            <MobileSection title={dict.nav.solutions}>
              {dict.megaMenu.solutionsItems.map((item) => (
                <Link key={item.href} href={localePath(locale, item.href)} onClick={close} className="block py-2 text-sm text-[var(--color-charcoal)]">
                  {item.label}
                </Link>
              ))}
            </MobileSection>

            <MobileSection title={dict.nav.industries}>
              {dict.megaMenu.industriesItems.map((item) => (
                <Link key={item.href} href={localePath(locale, item.href)} onClick={close} className="block py-2 text-sm text-[var(--color-charcoal)]">
                  {item.label}
                </Link>
              ))}
            </MobileSection>

            {[
              { href: "/quality", label: dict.nav.quality },
              { href: "/benefits", label: dict.nav.benefits },
              { href: "/guides", label: dict.nav.guides },
              { href: "/about", label: dict.nav.about },
              { href: "/faq", label: dict.nav.faq },
              { href: "/contact", label: dict.nav.contact },
            ].map((item) => (
              <Link
                key={item.href}
                href={localePath(locale, item.href)}
                onClick={close}
                className="py-3 text-base font-medium text-[var(--color-charcoal)] border-b border-[var(--color-border-warm)]/60"
              >
                {item.label}
              </Link>
            ))}

            <Link
              href={localePath(locale, "/request-quote")}
              onClick={close}
              className="mt-3 inline-flex items-center justify-center gap-2 rounded-full bg-[var(--color-crimson)] px-5 py-3 text-sm font-semibold text-white"
            >
              {dict.nav.requestQuote}
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}

function MobileSection({ title, children }: { title: string; children: ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-[var(--color-border-warm)]/60">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center justify-between py-3 text-base font-medium text-[var(--color-charcoal)]"
        aria-expanded={open}
      >
        {title}
        <ChevronDown className={`h-4 w-4 transition-transform ${open ? "rotate-180" : ""}`} />
      </button>
      {open && <div className="pb-2 ps-2">{children}</div>}
    </div>
  );
}
