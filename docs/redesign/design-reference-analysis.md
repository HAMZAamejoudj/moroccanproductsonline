# Design Reference Analysis — O&3 (oand3.com) as Primary UX Reference

Researched via live fetch of oand3.com (home, /products/, /product-finder/) on 2026-12-10.
Images/CSS were not pixel-inspected; structural/IA patterns below are what we adapt. No O&3 copy,
photography, brand colors or logo are reused anywhere in this project.

## 1. Navigation pattern we are adapting
O&3 uses a flat top nav where heavy categories (Products, Industries, What We Offer, Our Story)
open image-led mega-menu panels; utility actions (Contact, Request a Quote, Search) sit apart from
the main items. **Our adaptation:** `Home | Products | Solutions | Industries | Quality | Benefits |
Blog | About | Contact`, matching the user's specified nav. Products opens a mega menu built from our
real 5 categories (Botanical Oils, Clays & Hammam, Floral Waters, Essential Oils, Private Label) +
"View All Products" + "Product Finder". Solutions covers Wholesale, Private Label, Export. Industries
is image-card led (Cosmetic Brands, Beauty Distributors, Importers, Manufacturers, Spas & Hammams,
Professional Retailers) — our own list, not O&3's.

## 2. Hero pattern
O&3's hero is a muted full-bleed video/photo background, one H1, a question-style subhead, and a
single CTA ("Help Me Choose") pointing at their Product Finder — no stats dashboard, no search bar
in the hero itself. **Our adaptation:** large photo hero (no video asset exists yet), H1 + one-line
support text, two CTAs (Explore Products / Request a Quote), and a prominent product search field
directly under the hero copy (search lives differently than O&3 but satisfies the owner's explicit
"search-led hero" requirement) — no statistics panel, no gold/serif/dark styling.

## 3. Homepage section rhythm we are adapting
Intro → category grid (uniform image cards, short label, one link) → editorial image/text split →
image/text split → accreditation/certification logo strip → regional/global reach block → stories
(blog) preview → closing CTA band → icon benefit row → footer. **Our adaptation** keeps this
alternating "editorial split / grid / strip" rhythm but swaps content for our own 14 sections
(categories, featured products, sourcing story, wholesale+private-label split, why-us, quality strip,
industries, export, blog preview, FAQ, final CTA) — never identical copy or layout order to O&3.

## 4. Products catalog pattern
O&3: category tabs + a stacked filter panel (category/status/functionality/aroma/colour/origin) +
sort + result count + grid of cards (name, short description, tags, INCI, product code) + pagination.
**Our adaptation:** our catalog is 10 products across 5 categories, so we use category chips + a
single search box + result count + reset, a 3/4-column card grid (image, name, category, concise
description, INCI code where available, View Product), no pagination needed at this catalog size.

## 5. Product Finder pattern
O&3's finder is a 3-step checkbox wizard (Functionality → Aroma → Colour) with Back/Next and a
live "Your matches" panel. **Our adaptation** keeps the 3-step wizard interaction but with our own
business-relevant steps per the owner's spec: (1) product category, (2) intended application, (3)
purchasing requirement (bulk / private label / retail-ready) — deterministic filtering over our real
`PRODUCTS` data, with Back/Next/Skip/Reset and an honest no-match state; no AI chat, no O&3 attribute
taxonomy (we have no aroma/colour data to filter on).

## 6. Typography & color decision
Primary Latin typeface: **Manrope** (contemporary geometric-humanist sans, close in spirit to what
O&3 and similar suppliers use, fully licensed via Google Fonts, self-hosted). Arabic: **IBM Plex Sans
Arabic**. Palette sampled from the existing MPO logo red rather than from O&3 at all:
white/near-white surfaces, charcoal text, a single restrained brand red for CTAs/active states —
see `docs/redesign/design-system.md` for exact tokens.

## 7. What we are explicitly NOT copying
O&3's logo, brand colors, photography, article/product copy, exact section copy, 888-product-scale
filter taxonomy (aroma/colour/functionality — we don't have this attribute data), or its specific
grid proportions pixel-for-pixel. We are adapting information architecture and interaction patterns
only, applied to our own content, data and Moroccan brand identity.
