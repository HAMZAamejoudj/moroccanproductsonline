# Existing Website & Repository Audit — MoroccanProductsOnline.com

**Audit Date:** 2026-12-10  
**Audited Live URL:** `https://www.moroccanproductsonline.com/`  
**Workspace Path:** `c:\Users\AI HUB\Desktop\mdf\moroccanproductsonline`

---

## 1. Repository & Hosting Status

- **Local Workspace State:** Empty directory (`0` files, no existing `.git` history or source code present in the workspace).
- **Live Hosting & Delivery:** Served via **LiteSpeed** (`Server: LiteSpeed`, `x-turbo-charged-by: LiteSpeed`) as a **Next.js App Router** static export (`/_next/static/chunks/...`, Turbopack build, `Last-Modified: Sun, 04 Jan 2026 18:42:50 GMT`).
- **Security Headers Present on Live Site:**
  - `x-content-type-options: nosniff`
  - `x-frame-options: SAMEORIGIN`
  - `referrer-policy: strict-origin-when-cross-origin`
  - `permissions-policy: geolocation=(), microphone=(), camera=()`
  - `cache-control: public, max-age=604800`

---

## 2. Domain, Canonical & Redirect Audit

| Requested URL | HTTP Status | Redirect Target | Observation |
| --- | --- | --- | --- |
| `http://moroccanproductsonline.com/` | `301` | `https://moroccanproductsonline.com/` | Two-hop redirect chain to `www` |
| `https://moroccanproductsonline.com/` | `301` | `https://www.moroccanproductsonline.com/` | Canonical host is `https://www.moroccanproductsonline.com/` |
| `http://www.moroccanproductsonline.com/` | `301` | `https://www.moroccanproductsonline.com/` | Single-hop to canonical |
| `https://www.moroccanproductsonline.com/` | `200` | — | Live homepage (`66,229` bytes) |

### Critical Technical SEO Defects Identified
1. **Sitemap & Robots Canonical Mismatch:**
   - `https://www.moroccanproductsonline.com/robots.txt` declares `Sitemap: https://moroccanproductsonline.com/sitemap.xml` (non-`www`), which 301-redirects.
   - `https://www.moroccanproductsonline.com/sitemap.xml` lists only **1 URL** (`https://moroccanproductsonline.com/`), which also points to the non-`www` redirecting URL instead of the canonical `https://www.moroccanproductsonline.com/`.
2. **Zero Structured Data (JSON-LD):** No `Organization`, `LocalBusiness`, `Product`, `FAQPage`, `BreadcrumbList`, or `WebSite` schema is present in the HTML (`application/ld+json` absent).
3. **Single-Page Architecture (No Topical Depth):** Only `/` exists. All navigation links (`#sourcing`, `#private-label`, `#contact`, `#privacy`, `#terms`) are hash anchors on the homepage. `#privacy` and `#terms` are dead links with no dedicated legal pages.
4. **Keyword-Stuffed Footer:** Contains a raw bullet-separated keyword dump (`Moroccan products • Moroccan exports • Moroccan wholesale • Moroccan suppliers • Moroccan skin care • ...`) that hurts perceived B2B credibility and risks spam devaluation.
5. **No Analytics / Conversion Tracking Infrastructure:** No GA4 / GTM / Plausible or event-tracking hooks configured.
6. **No Internationalization (`hreflang`):** English-only (`en_US`) despite targeting global B2B importers across Europe (FR/DE/ES), MENA (AR), and North America (EN).
7. **No On-Site RFQ / Quotation System:** Primary hero CTA (`Get Free Samples before placing a large order`) redirects visitors away to `https://www.moroccanorganica.com/`. Secondary conversion relies solely on a raw `wa.me` link and `mailto:orders@moroccanorganica.com`.

---

## 3. Existing Brand Identity, Business Facts & External Links

### Preserved Authentic Business Information
- **Brand Name:** Moroccan Products Online
- **Headquarters / Commercial Office:** Lot 377 N°3/6 Sidi Ghanem, Zone Industrielle, 40110 Marrakesh, Morocco
- **Manufacturing Facility:** Agadir, Morocco (heart of the Souss-Massa Argan Biosphere region)
- **Phone / WhatsApp:** `+212 648-273228` (`https://wa.me/212648273228`)
- **Email:** `orders@moroccanorganica.com`
- **Affiliated / Sister Brand Relationship:** Moroccan Organica (`https://www.moroccanorganica.com/`), Instagram (`@moroccanorganic`), Facebook (`/moroccanorganica/`), TikTok (`@moroccanorganica`).
- **Certifications Claimed:** ISO 9001 (Quality Management), HACCP (Food Safety), Organic Certified (USDA Organic / ECOCERT partner network).
- **Logistics Carriers:** DHL, FedEx, UPS, Aramex, Chronopost, TNT (small parcel to full container loads, 100+ countries).
- **Payment Methods:** Bank Transfer (T/T), Wise, Visa / Mastercard, Stripe, Western Union, MoneyGram.

### Brand Visual Tokens Found in Live CSS
- **Primary Accent:** `hsl(0 72% 41%)` — deep Moroccan crimson/terracotta (`#B41D1D`)
- **Warm Accent Tint:** `hsl(30 50% 96%)`
- **Fonts:** `Cinzel` (display/serif), `Plus Jakarta Sans` (body), `Lobster` (accent)

---

## 4. Recovered Original Visual Assets

All 15 live assets were recovered directly from `https://www.moroccanproductsonline.com/` into `public/assets/` and `public/favicon/`:

- **Logos:** `logo-horizontal.png`, `logo-vertical.png`
- **Photography:** `hero-argan-landscape.jpg`, `hero-argan.jpeg`, `feature-logistics.jpg`, `feature-sourcing.jpeg`
- **Certification Badges:** `cert-iso.png`, `cert-haccp.png`, `cert-organic.png`
- **Favicon & OpenGraph:** `favicon.ico`, `favicon-16x16.png`, `favicon-32x32.png`, `apple-touch-icon.png`, `og-image.png`, `site.webmanifest`

---

## 5. Content & Conversion Gaps (Implementation Priorities)

| Priority | Area | Action Plan |
| --- | --- | --- |
| **P0** | Multi-Page Architecture & IA | Replace single-page anchor site with full B2B Next.js App Router architecture: Home, Product Catalog (`/products`), Category pages, Product Detail pages with technical specs (INCI, CAS, extraction method, fatty acid profile, MOQ, packaging, COA/MSDS), Wholesale & Bulk (`/wholesale`), Private Label & OEM/ODM (`/private-label`), Global Export & Logistics (`/export`), Quality & Certifications (`/quality`), About Us (`/about`), Knowledge Hub (`/guides`), FAQ (`/faq`), Contact & RFQ (`/contact`, `/request-quote`), and Legal pages (`/privacy-policy`, `/terms-of-service`). |
| **P0** | Independent Conversion Funnel | Build interactive on-site **Request for Quotation (RFQ) & Sample Kit** workflow with multi-product quote cart, MOQ/packaging selection, destination country, Incoterms preference, plus direct WhatsApp & email handoff—keeping Moroccan Organica acknowledged transparently as a partner/manufacturing group without leaking core conversions off-site. |
| **P0** | Technical SEO, Semantic SEO & GEO | Canonical `https://www.moroccanproductsonline.com/` across all pages, `sitemap.ts`, `robots.ts`, `llms.txt`, rich JSON-LD (`Organization`, `WebSite`, `Product`, `FAQPage`, `Article`, `BreadcrumbList`, `Service`), entity-rich technical tables, and answer-first GEO/AEO blocks. |
| **P1** | Multilingual International SEO | Full localized experience for **English (`en`)**, **French (`fr`)**, and **Arabic (`ar` with RTL support)** with `hreflang` alternates and language switcher. |
| **P1** | Premium Luxury Botanical UI/UX | Elevate the brand palette (deep Moroccan crimson/terracotta, warm argan gold, alabaster/sand surfaces, obsidian charcoal typography, refined serif + sans pairing) with bespoke photography, interactive catalog filters, technical spec sheets, and zero keyword stuffing. |
