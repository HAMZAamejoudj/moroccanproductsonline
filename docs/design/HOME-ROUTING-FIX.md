# Home route and navigation correction

Base: moroccanproductsonline-expanded-catalog.zip.

The previous archive already contained the full homepage under src/app/[locale]/page.tsx, but lacked an explicit unprefixed root route and a visible Home link in the navigation. The English root depended on middleware rewriting / to /en. The exact failure on the owner's PC has not been reproduced.

Changes:
- Add src/app/(default-home)/page.tsx and layout.tsx. The canonical / route renders the original English homepage using the existing localized page, layout, metadata, header and footer. The route group does not appear in the public URL.
- Middleware passes / through and retains canonical /en -> / (308), unprefixed English subpage rewrites, and /fr and /ar routes. Existing canonical URLs and sitemap are unchanged.
- Add localized Home / Accueil / الرئيسية links to desktop/mobile header and footer. Active Home link uses aria-current.
- Preserve all original homepage sections, 22 products, catalog filters, animations, blog and map. No dependency changes.

Validation:
- TypeScript noEmit: PASS using locally available type declarations.
- Middleware branch checks with a mocked NextResponse/NextRequest: PASS for /, /en, /en/products with query, /fr, /ar, /products, /about, robots.txt and /api/rfq. These are logic tests, not live Next HTTP tests.
- Isolated React Chromium preview at 1440px and 390px in EN/FR/AR: all six combinations show the localized Home link, 22 catalog products, and Home hero, six category cards, botanical section and map; no JS errors or horizontal overflow in these checks. The preview directly executes the new root page wrapper for /. See home-fix/browser-checks.json.
- Full Next.js dev server and production build remain unverified here: the original locked Next.js runtime is not installed in this environment. Preview uses a simulated router and locally available fallback fonts. The new root layout arrangement may cause a full-page transition between root layouts, which Next supports. Verify on the actual local runtime.

Owner test (PowerShell, from the extracted project directory):
1. Stop any old dev server (Ctrl+C).
2. Run npm ci, then Remove-Item -Recurse -Force .next -ErrorAction SilentlyContinue.
3. Run npm run dev -- --port 3001.
4. Open http://localhost:3001/, /fr, /ar; use Home from the product catalog. /en should redirect to /.
5. Run npm run build before deploying. Preserve your own .env.local separately; no secrets are bundled.
