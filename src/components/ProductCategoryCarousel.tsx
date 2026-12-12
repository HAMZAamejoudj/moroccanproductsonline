"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { categoryCopy } from "@/data/category-copy";
import { ArrowRight } from "lucide-react";
import { type Locale, localePath } from "@/lib/site";
import type { Dictionary } from "@/lib/i18n";
import { PRODUCTS, PRODUCT_CATEGORIES, type ProductCategorySlug } from "@/data/products";
import { CATEGORY_IMAGES } from "@/data/product-images";
import { ProductImage } from "@/components/ProductImage";

interface ProductCategoryCarouselProps {
  locale: Locale;
  dict: Dictionary;
}

/*
 * Design grounding (measured from https://www.oand3.com/ "Natural Oil Sourcing
 * Made Simple" section via real browser DevTools inspection, not assumption):
 *  - Typeface: "Albert Sans" (700 heading / 400 body) — a free Google Font,
 *    adopted directly rather than approximated, see layout.tsx.
 *  - Section intro column ≈ 29–30% of the 1502px inner container at 1920px
 *    viewport (442px / 1502px measured); carousel column ≈ 61%.
 *  - Card ≈ 398×536px at 1920px, image occupying ~48% of card height,
 *    content ~52%; 20px gap between cards; section padding 90px vertical.
 *  - Card dark content panel measured as rgb(45,58,47) — a dark desaturated
 *    green, NOT pure black. Brand-adapted here to the site-wide deep burgundy
 *    token (--color-burgundy-deep, #361C1E), reconciled during the global
 *    design-system pass so the carousel, the scroll-themed dark zone and the
 *    Global Reach section all share one consistent dark surface, matching
 *    how O&3 itself reuses one dark surface across its own sections.
 *  - CTA is a full pill (~27px radius relative to its own height); O&3 uses
 *    black text on its green pill — adapted to white text on our red pill,
 *    since black-on-#A51C20 fails text contrast (documented deviation).
 *  - O&3's own cards measure at 0px border-radius; we use a modest 16px
 *    radius here to stay consistent with the rest of this site's rounded
 *    design language (documented deviation, not an oversight).
 *  - Interaction: O&3 runs Swiper.js with its `mousewheel` module — i.e.
 *    exactly the "pointer-localized wheel-to-horizontal" pattern required
 *    below — confirmed by reading the live `swiper.params` on their page.
 *    We reproduce that interaction model natively (no new dependency)
 *    rather than adding Swiper. Their own config sets
 *    `mousewheel.releaseOnEdges: false`; we deliberately do NOT copy that —
 *    the brief is explicit that this implementation must always release to
 *    normal page scroll at both boundaries, so we override it.
 */

type RtlScrollType = "default" | "negative" | "reverse";

function detectRtlScrollType(): RtlScrollType {
  if (typeof document === "undefined") return "default";
  const outer = document.createElement("div");
  const outerStyle = outer.style;
  outerStyle.position = "absolute";
  outerStyle.top = "-9999px";
  outerStyle.width = "1px";
  outerStyle.height = "1px";
  outerStyle.overflow = "scroll";
  outerStyle.direction = "rtl";
  const inner = document.createElement("div");
  inner.style.width = "2px";
  inner.style.height = "1px";
  outer.appendChild(inner);
  document.body.appendChild(outer);

  let type: RtlScrollType = "default";
  if (outer.scrollLeft > 0) {
    type = "default";
  } else {
    outer.scrollLeft = 1;
    type = outer.scrollLeft === 0 ? "negative" : "reverse";
  }
  document.body.removeChild(outer);
  return type;
}

function getMaxScroll(el: HTMLElement) {
  return Math.max(el.scrollWidth - el.clientWidth, 0);
}

/** Forward scroll amount already used, 0 at the first card, max at the last — regardless of LTR/RTL convention. */
function getForwardScrolled(el: HTMLElement, isRtl: boolean, scrollType: RtlScrollType) {
  let raw = el.scrollLeft;
  if (isRtl) {
    if (scrollType === "negative") raw = -raw;
    else if (scrollType === "default") raw = getMaxScroll(el) - raw;
  }
  return raw;
}

function setForwardScrolled(el: HTMLElement, forward: number, isRtl: boolean, scrollType: RtlScrollType) {
  const max = getMaxScroll(el);
  const clamped = Math.min(Math.max(forward, 0), max);
  let value = clamped;
  if (isRtl) {
    if (scrollType === "negative") value = -clamped;
    else if (scrollType === "default") value = max - clamped;
  }
  el.scrollLeft = value;
}

function readProgress(el: HTMLElement, isRtl: boolean, scrollType: RtlScrollType) {
  const max = getMaxScroll(el);
  if (max <= 0) return 0;
  return Math.min(Math.max(getForwardScrolled(el, isRtl, scrollType) / max, 0), 1);
}

function writeProgress(el: HTMLElement, progress: number, isRtl: boolean, scrollType: RtlScrollType) {
  const max = getMaxScroll(el);
  setForwardScrolled(el, Math.min(Math.max(progress, 0), 1) * max, isRtl, scrollType);
}

function CategoryCard({
  locale,
  slug,
  findOutMoreLabel,
  isRtl,
}: {
  locale: Locale;
  slug: ProductCategorySlug;
  findOutMoreLabel: string;
  isRtl: boolean;
}) {
  const cat = PRODUCT_CATEGORIES.find((c) => c.slug === slug);
  if (!cat) return null;
  const image = CATEGORY_IMAGES[slug];
  // No more special-cased line-art here — every category now shows the same
  // real catalogue photo used on its product page (see CATEGORY_IMAGES).
  const artwork: Partial<Record<ProductCategorySlug,string>> = {};
  const caption = locale === "fr" ? "Illustration botanique" : locale === "ar" ? "رسم نباتي توضيحي" : "Botanical illustration";
  return (
    <Link
      data-carousel-card
      href={localePath(locale, `/products?category=${slug}`)}
      draggable={false}
      rel="nofollow"
      className="category-editorial-card group shrink-0 w-[280px] sm:w-[330px] lg:w-[340px] xl:w-[360px] overflow-hidden rounded-2xl flex flex-col"
    >
      <div className="category-editorial-image shrink-0 overflow-hidden pointer-events-none">
        {artwork[slug] ? <div className="category-art"><img src={artwork[slug]} alt="" draggable={false}/><span>{caption}</span></div> : <ProductImage {...image} label={categoryCopy(locale,slug).name} category={slug} locale={locale} />}
      </div>
      <div className="flex flex-1 flex-col justify-between gap-6 bg-[var(--color-burgundy-deep)] p-5 lg:p-6">
        <div className="space-y-3.5">
          <h3 className="text-[22px] lg:text-[26px] font-bold leading-[1.13] text-white">{categoryCopy(locale, cat.slug).name}</h3>
          <p className="text-[15px] lg:text-[16px] leading-[1.375] text-white/80">{categoryCopy(locale, cat.slug).description}</p>
        </div>
        <span className="inline-flex w-fit items-center gap-2 rounded-full bg-[var(--color-crimson)] px-5 py-3 text-sm lg:text-[15px] font-bold text-white group-hover:bg-[var(--color-crimson-dark)] transition-colors">
          {findOutMoreLabel}
          <ArrowRight className={`h-4 w-4 ${isRtl ? "-scale-x-100" : ""}`} />
        </span>
      </div>
    </Link>
  );
}

export function ProductCategoryCarousel({ locale, dict }: ProductCategoryCarouselProps) {
  const isRtl = dict.dir === "rtl";
  const rowRef = useRef<HTMLDivElement>(null);
  const trackBarRef = useRef<HTMLDivElement>(null);
  const scrollTypeRef = useRef<RtlScrollType>("default");

  const [progress, setProgress] = useState(0);
  const [hasOverflow, setHasOverflow] = useState(true);

  const dragState = useRef<{ dragging: boolean; lastX: number; moved: boolean }>({
    dragging: false,
    lastX: 0,
    moved: false,
  });
  const handleDragState = useRef<{ dragging: boolean }>({ dragging: false });
  const wheelAccum = useRef(0);
  const wheelRaf = useRef(0);

  // Every real catalog category that actually has products — nothing invented,
  // nothing dropped for lack of a photo (see ProductImage's placeholder state).
  const categories = useMemo(
    () => PRODUCT_CATEGORIES.filter((c) => PRODUCTS.some((p) => p.category === c.slug)).map((c) => c.slug),
    []
  );

  useEffect(() => {
    scrollTypeRef.current = detectRtlScrollType();
  }, []);

  useEffect(() => {
    const el = rowRef.current;
    if (!el) return;
    const update = () => {
      setProgress(readProgress(el, isRtl, scrollTypeRef.current));
      setHasOverflow(getMaxScroll(el) > 4);
    };
    update();
    el.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => {
      el.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      ro.disconnect();
    };
  }, [isRtl]);

  // --- Pointer-localized wheel → horizontal, with boundary release. ---
  useEffect(() => {
    const el = rowRef.current;
    if (!el) return;

    const onWheel = (e: WheelEvent) => {
      if (e.ctrlKey) return; // never intercept browser pinch-zoom

      // Normalize deltaY to pixels regardless of deltaMode (0=px,1=line,2=page).
      let deltaY = e.deltaY;
      if (e.deltaMode === 1) deltaY *= 16;
      else if (e.deltaMode === 2) deltaY *= el.clientHeight;

      // A near-horizontal gesture (real trackpad horizontal pan) already
      // moves the native scroller on its own — don't fight it.
      if (Math.abs(e.deltaX) > Math.abs(deltaY)) return;
      if (deltaY === 0) return;

      const max = getMaxScroll(el);
      if (max <= 0) return;
      const forward = getForwardScrolled(el, isRtl, scrollTypeRef.current);
      const tolerance = 1;

      const movingForward = deltaY > 0;
      const canMoveForward = forward < max - tolerance;
      const canMoveBackward = forward > tolerance;

      if ((movingForward && !canMoveForward) || (!movingForward && !canMoveBackward)) {
        // At the relevant boundary: let the page scroll vertically instead.
        return;
      }

      e.preventDefault();
      wheelAccum.current += deltaY;
      if (!wheelRaf.current) {
        wheelRaf.current = requestAnimationFrame(() => {
          wheelRaf.current = 0;
          const current = getForwardScrolled(el, isRtl, scrollTypeRef.current);
          setForwardScrolled(el, current + wheelAccum.current, isRtl, scrollTypeRef.current);
          wheelAccum.current = 0;
        });
      }
    };

    el.addEventListener("wheel", onWheel, { passive: false });
    return () => {
      el.removeEventListener("wheel", onWheel);
      if (wheelRaf.current) cancelAnimationFrame(wheelRaf.current);
      wheelRaf.current = 0; wheelAccum.current = 0;
    };
  }, [isRtl]);

  // --- Mouse-drag on the row (desktop pointer, in addition to wheel). ---
  const onRowPointerDown = useCallback((e: React.PointerEvent) => {
    const el = rowRef.current;
    if (!el || e.pointerType !== "mouse" || e.button !== 0) return;
    dragState.current = { dragging: true, lastX: e.clientX, moved: false };
  }, []);

  const onRowPointerMove = useCallback((e: React.PointerEvent) => {
    const el = rowRef.current;
    if (!el || !dragState.current.dragging) return;
    const dx = e.clientX - dragState.current.lastX;
    if (!dragState.current.moved && Math.abs(dx) < 5) return;
    if (!dragState.current.moved) { dragState.current.moved = true; el.setPointerCapture(e.pointerId); }
    el.scrollLeft -= dx;
    dragState.current.lastX = e.clientX;
  }, []);

  const endRowDrag = useCallback((e: React.PointerEvent) => {
    const el = rowRef.current;
    if (el && dragState.current.dragging) {
      try {
        el.releasePointerCapture(e.pointerId);
      } catch {
        /* no-op */
      }
    }
    dragState.current.dragging = false;
  }, []);

  const onCardClickCapture = useCallback((e: React.MouseEvent) => {
    if (dragState.current.moved) {
      e.preventDefault();
      e.stopPropagation();
      dragState.current.moved = false;
    }
  }, []);

  // --- Progress handle. ---
  const setProgressFromClientX = useCallback(
    (clientX: number) => {
      const bar = trackBarRef.current;
      const el = rowRef.current;
      if (!bar || !el) return;
      const rect = bar.getBoundingClientRect();
      let ratio = (clientX - rect.left) / rect.width;
      if (isRtl) ratio = 1 - ratio;
      writeProgress(el, ratio, isRtl, scrollTypeRef.current);
      setProgress(readProgress(el, isRtl, scrollTypeRef.current));
    },
    [isRtl]
  );

  const onHandlePointerDown = useCallback((e: React.PointerEvent) => {
    handleDragState.current.dragging = true;
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
  }, []);

  const onHandlePointerMove = useCallback(
    (e: React.PointerEvent) => {
      if (!handleDragState.current.dragging) return;
      setProgressFromClientX(e.clientX);
    },
    [setProgressFromClientX]
  );

  const onHandlePointerUp = useCallback((e: React.PointerEvent) => {
    handleDragState.current.dragging = false;
    try {
      (e.target as HTMLElement).releasePointerCapture(e.pointerId);
    } catch {
      /* no-op */
    }
  }, []);

  const onBarClick = useCallback((e: React.MouseEvent) => setProgressFromClientX(e.clientX), [setProgressFromClientX]);

  const onHandleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      const el = rowRef.current;
      if (!el) return;
      const step = 0.12;
      let next: number | null = null;
      if (e.key === "ArrowRight") next = progress + (isRtl ? -step : step);
      if (e.key === "ArrowLeft") next = progress + (isRtl ? step : -step);
      if (e.key === "Home") next = 0;
      if (e.key === "End") next = 1;
      if (next !== null) {
        e.preventDefault();
        writeProgress(el, next, isRtl, scrollTypeRef.current);
        setProgress(readProgress(el, isRtl, scrollTypeRef.current));
      }
    },
    [progress, isRtl]
  );

  if (categories.length === 0) return null;

  return (
    <section className="bg-[var(--color-background)] py-16 lg:py-[90px]">
      <div className="container-main grid gap-10 lg:grid-cols-10 lg:items-start">
        {/* Left column — stationary, ~30% at desktop (measured from the reference) */}
        <div className="lg:col-span-3 space-y-5">
          <h2 className="text-[34px] sm:text-[42px] lg:text-[48px] font-bold leading-[1.1] tracking-[-0.01em] text-[var(--color-crimson)]">
            {dict.categoryCarousel.headingLine1}
            <br />
            {dict.categoryCarousel.headingLine2}
          </h2>
          <p className="text-[17px] lg:text-[18px] leading-[1.4] text-[var(--color-stone-muted)] max-w-md">
            {dict.categoryCarousel.description}
          </p>
          <Link
            href={localePath(locale, "/products")}
            className="inline-flex items-center gap-2 rounded-full bg-[var(--color-crimson)] px-6 py-3.5 text-sm lg:text-[15px] font-bold text-white hover:bg-[var(--color-crimson-dark)] transition-colors"
          >
            {dict.categoryCarousel.browseAllCta}
            <ArrowRight className={`h-4 w-4 ${isRtl ? "-scale-x-100" : ""}`} />
          </Link>
        </div>

        {/* Right column — carousel viewport: native scroll + localized wheel-to-horizontal */}
        <div className="lg:col-span-7 min-w-0">
          <div
            ref={rowRef}
            onPointerDown={onRowPointerDown}
            onPointerMove={onRowPointerMove}
            onPointerUp={endRowDrag}
            onPointerLeave={endRowDrag}
            onPointerCancel={endRowDrag}
            onClickCapture={onCardClickCapture}
            className="no-scrollbar flex gap-5 overflow-x-auto snap-none cursor-grab active:cursor-grabbing select-none [overscroll-behavior-inline:contain] scroll-auto"
            role="group"
            aria-label={dict.categoryCarousel.headingLine1}
            style={{ touchAction: "pan-x pan-y" }}
          >
            {categories.map((slug) => (
              <CategoryCard
                key={slug}
                locale={locale}
                slug={slug}
                findOutMoreLabel={dict.categoryCarousel.findOutMore}
                isRtl={isRtl}
              />
            ))}
          </div>

          {hasOverflow && (
            <div className="mt-7 flex items-center gap-3">
              <span className="shrink-0 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-stone-muted)]">
                {dict.categoryCarousel.scrollForMore}
              </span>
              <div
                ref={trackBarRef}
                onClick={onBarClick}
                className="relative h-[3px] flex-1 rounded-full bg-[var(--color-border-warm)] cursor-pointer"
              >
                <div
                  role="slider"
                  tabIndex={0}
                  aria-label={dict.categoryCarousel.scrollForMore}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-valuenow={Math.round(progress * 100)}
                  onPointerDown={onHandlePointerDown}
                  onPointerMove={onHandlePointerMove}
                  onPointerUp={onHandlePointerUp}
                  onKeyDown={onHandleKeyDown}
                  className="absolute top-1/2 h-4 w-4 -translate-y-1/2 rounded-full bg-[var(--color-crimson)] cursor-grab active:cursor-grabbing focus:outline-none focus:ring-2 focus:ring-[var(--color-crimson)] focus:ring-offset-2"
                  style={{ [isRtl ? "right" : "left"]: `calc(${progress * 100}% - 8px)` }}
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
