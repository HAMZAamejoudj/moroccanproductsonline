# Catalogue 18 references and Google Search quality review
Date: 2026-12-11
Scope: local home-restored project. No deployment or Search Console access.

## Changes
- Replaced the catalogue with the owner's exact list of 18 references, in the specified order; six categories. Existing valid slugs were preserved where possible.
- All 18 references have product-specific title, summary, buying description, appearance and intended applications in EN/FR/AR. No invented lab values, certifications, MOQ, stock, origin or guaranteed delivery.
- Homepage, catalogue, product finder, industry recommendations, product detail pages, RFQ and sitemap share the updated catalogue. RFQ accepts multiple products and a separate quantity for each.
- Updated the 7 industry pages, commercial buying pages, homepage copy, About, FAQs, benefits and guides; cleaned old catalogue and claims from llms.txt. Guides not applicable to the new catalogue or not sufficiently verified were removed from the published guide list; previous legacy guide source is archived in this folder.
- Kept homepage routing, branding, animations and CSS system; the product page has a shared layout with category-specific documentation and product-specific copy.
- Kohl is a safety-review information page, not an orderable SKU. Noindex in all three locales; omitted from sitemap and RFQ. Traditional kohl may contain lead and is restricted in the US. Verify product formula and destination-market requirements before enabling sale. Source: https://www.fda.gov/cosmetics/cosmetic-products/kohl-kajal-al-kahal-surma-tiro-tozali-or-kwalli-any-name-beware-lead-poisoning
- Catalogue assumptions to confirm: almond = whole almonds (not almond oil); Matliya = traditional Aker Fassi pot; Mehka = foot exfoliation accessory; hair spray formulation unknown; Loban oil extraction/carrier unknown; edible/cosmetic grade and origin of olive oil and honey require confirmation.

## Doorway and scaled-content risk
Google guidance:
https://developers.google.com/search/docs/essentials/spam-policies#doorway-abuse
https://developers.google.com/search/docs/essentials/spam-policies#scaled-content
https://developers.google.com/search/docs/fundamentals/creating-helpful-content
https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls

Multiple sites that target nearly identical search queries and funnel buyers to the same destination may constitute doorway abuse; separate domain names or rewritten text are not a sufficient defence. This version positions Moroccan Products Online as a mixed-product B2B catalogue with an independent shopping-list quotation workflow, buying guidance and distinct category selection. Do not create city/country landing pages or additional satellite sites for keyword coverage alone. Do not conceal common ownership. The remaining business contact and affiliation must accurately represent the real entity.

Before publishing: inventory all sibling domains and their search intents; retain separate sites only when each serves a genuinely distinct user need. If another website offers effectively the same catalogue and RFQ, consolidate overlapping content/domains with page-specific permanent redirects where equivalent, or retire obsolete pages; never redirect unrelated retired pages to home. Current removed product slugs have no fake replacements. Keep natural, relevant cross-site links and accurate ownership disclosures. Use self-canonicals and hreflang for genuinely localized product pages; avoid a blanket cross-domain canonical unless pages really duplicate. Check Search Console for manual actions, indexing, sitemap and canonical reports; no guarantee of ranking or penalty avoidance.

## Verification before launch
- Confirm physical product photos, ingredient identity, intended uses, provenance, documents, food compliance, certifications, product-specific commercial terms and the business/contact facts; do not present a supplier certificate as applying to every product.
- Provide RFQ delivery webhook configuration in the production environment and verify real delivery, consent/privacy and failure behaviour. The ZIP contains no credentials.
- Confirm the common legal entity and the role of Moroccan Organica, and have legal terms/privacy reviewed. Some pre-existing interface/legal labels are still English in localized pages.
- Run npm ci, npm run dev -- --port 3001, npm run build and full browser tests locally. Verify homepage at /, /fr, /ar and catalog filters, RFQ, mobile, animation, RTL, image fallback and 404 responses for retired URLs. No full Next.js build/browser test was possible here because dependencies were not installed and could not be fetched.
- Run an authenticated cross-domain crawl and Search Console review; this source audit does not establish an existing manual action nor guarantee compliance.
- Source-level tests: 62 TypeScript/TSX files parsed successfully; isolated data modules strict TypeScript check passed; runtime catalogue checks passed (18 unique products, complete EN/FR/AR data, six categories, 9 guides and 7 industries per locale, valid related-product references, 147 unique sitemap URLs including 51 indexable product URLs). These are not a full production build.
