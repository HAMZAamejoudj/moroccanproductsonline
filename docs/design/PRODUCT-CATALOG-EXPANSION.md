# Product catalog expansion

Base: previous professional redesign. 10 existing slugs preserved; 12 inquiry-only entries added (22 total, 6 categories, 66 localized product routes in EN/FR/AR). New entries are sourced from the affiliated Moroccan Organica public assortment, not confirmed current MPO inventory. Confirm SKU references, stock, origin, MOQ, packaging, certifications and pricing before publishing. The `MPO-REQ-*` values are internal draft references, not existing commercial SKUs. Legacy product specification values are retained as reference in disclosure accordions, pending batch-specific confirmation. Technical source values remain in their original English where not translated; primary descriptions, titles, application labels, UI and metadata are localized.

New products: Black Seed Oil, Cyperus Rotundus Oil, Sidr Leaf Powder, Henna Leaf Powder, Blue Nila Powder, Aker Fassi Powder, Kessa Glove, Eucalyptus Beldi Soap, Coffee & Argan Body Scrub, Rhassoul & Rose Face Mask, Frankincense Essential Oil, Jojoba Oil.

## Sources and visual assets
- https://www.moroccanorganica.com/ (product names and related partner catalog image references)
- https://www.moroccanorganica.com/index.php/wholesale-of-moroccan-skincare (product range)
- https://www.moroccanorganica.com/fr/faq (product range)
- https://www.moroccanorganica.com/powder-process.php/organica/how-to-order-pay (henna and other categories)
- https://www.moroccanorganica.com/fr/organica/gant-de-kessa-marocain-authentique (Kessa)
- All remote reference image URLs are centralized in `src/data/product-images.ts`; these show partner products rather than confirmed MPO SKUs. Confirm reuse rights and exact product matching. Downloads were blocked by DNS/network restrictions; remote display is not tested here. Fallback is an honestly labeled illustrative asset or a text placeholder. Nila and botanical illustrations are local and labeled illustrative. No new certificate or price invented. Missing authentic photos must be supplied by owner. Do not treat partner product packaging as final packaging.

## Implementation
- Localized product copy in `src/data/product-copy.ts`.
- Catalog categories/counts, search with accent-insensitive names, sorting, mobile category scrolling, consistent reusable cards.
- Product details: large visual, concise editorial intro, request quote with selected product, WhatsApp, anchored sections, application list, specifications, supply, documentation, FAQ, related products.
- Existing homepage cards, Finder, RFQ selection and industry recommendations integrated. Existing slugs and sitemap generation preserved. Product JSON-LD uses localized names/descriptions and omits unverified stock/manufacturer/offer or unrelated images.
- Homepage animation/map untouched apart from shared category data/images/card styles. Global brand colors kept.

## Validation
- TypeScript --noEmit: pass using installed local type dependencies. 22 products, 6 categories; 66 localized detail routes generated from same data source. EN/FR catalog search/filter/sort passed in first isolated run before full route loop timed out; Arabic catalog search/filter/sort passed in targeted run. Targeted Chromium run passed Arabic Nila and Sidr details, mobile catalog and Nila detail and Arabic Sidr detail, RFQ preselection and 6 homepage carousel cards. No page JS errors or viewport overflow in the targeted run. An initial mobile overflow was found and corrected. Full route loop was interrupted by time limit; do not claim all 66 tested.
- Screenshots in `catalog-preview/` are from a transpiled React component preview with Next navigation/font adapters and local substitute fonts. Not a full Next.js runtime or deployment. External image fetch unavailable. Older site-preview screenshots describe the previous redesign, not this revision.
- Production Next.js build remains unverified: full installation is unavailable in this environment. RFQ actual delivery requires configured webhook. No deployment performed.
