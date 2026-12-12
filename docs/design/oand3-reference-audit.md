# O&3 Reference Audit — "Natural Oil Sourcing Made Simple" Section

Measured directly from the live site (https://www.oand3.com/) using real browser
DevTools (`getComputedStyle`, `getBoundingClientRect`, and the live `swiper`
instance's `params`) via Claude's built-in browser, not assumed or guessed.
Captured at 1024×768 (the browser pane's default) and re-measured at an
emulated 1920×1080 viewport. Emulated 1440/1280/768/390 passes and saved
screenshot files were not completed in this session — see "Known gaps" below.

## Element → measurement → decision

| Element | Reference observation (measured) | Previous implementation | Decision for this build |
|---|---|---|---|
| Font family | `"Albert Sans", sans-serif` (computed) | Manrope | **Switched to Albert Sans** — it's a free, open Google Font, so the exact reference typeface could be adopted directly instead of approximated. |
| Section H2 | 1920px: `55px / line-height 64px`, `letter-spacing -0.37px`, `font-weight 700`, color `rgb(87,199,90)` (brand green) | ~mixed sizes, crimson | 52px desktop (clamp down to 36px mobile), brand red `var(--color-crimson)` in place of green |
| Intro paragraph | `18px / 400 / line-height 25.2px`, color `rgb(0,0,0)` | smaller, inconsistent | 18px / 1.4 line-height, `#585653` |
| Section layout | `display:flex`, inner `max-width:1502px`; intro column `442px` (≈29.4%); carousel column `918px` (≈61%) at 1920px | ~even/looser split | `lg:grid-cols-10` → intro `col-span-3` (30%) / carousel `col-span-7` (70%), closest clean fraction to the measured ratio |
| Section padding | `90px` vertical, `140px` horizontal at 1920px (scales down at narrower viewports) | inconsistent | `py-16 lg:py-[90px]`, container gutters via existing `container-main` |
| Card size | `398×536px` at 1920px; `255×449px` at 1024px — i.e. it scales with viewport, not fixed px | fixed ~360×420 | `w-[280px] … xl:w-[398px]`, `h-[400px] … xl:h-[536px]` — responsive steps tracking the two measured data points |
| Card image : content split | `257px : 279px` of `536px` ≈ **48% / 52%** | ~52%/48%, inconsistent | Locked to `h-[48%]` image / remaining flex content, matching the measurement |
| Card content background | `rgb(45,58,47)` — dark desaturated green, **not black** | previous attempts used pure black, then light beige | **Deep burgundy `#321B1B`** — brand-red adaptation of the same "dark, not black" logic, per the brand-adaptation rule |
| Card title | `24px / 700 / line-height 27.2px`, white, `margin-bottom 14px` | smaller/inconsistent | 22–26px / 700 / white |
| Card paragraph | `16px / 400 / line-height 22px`, white, `margin-bottom 19px` | smaller | 15–16px / white at 80% opacity for secondary contrast |
| Card gap | `20px` (`margin-right:20px` per slide, Swiper `spaceBetween:20`) | ~16-20px | `gap-5` (20px) |
| Card radius | **0px** (measured on both the card and its image at every viewport checked) | previously rounded | Kept at **16px** here — a deliberate brand-consistency deviation from the 0px reference, since the rest of this site uses rounded cards throughout; documented, not accidental |
| CTA button | Pill, `border-radius 27px` (fully round relative to its own `55px` height), bg `rgb(87,199,90)` (brand green), text `rgb(0,0,0)` (black), padding `15px 22px`, `18px/700` | inconsistent sizing | Bg → `var(--color-crimson)`; **text → white, not black** — black-on-`#A51C20` fails WCAG contrast, so this is a deliberate, documented deviation from the reference's literal black-on-accent pattern, kept inside the "maintain sufficient text contrast" instruction |
| Interaction mechanism | Swiper.js, `mousewheel: {enabled:true, releaseOnEdges:false}`, `slidesPerView:2`, `spaceBetween:20`, `grabCursor:false`, `speed:400` | — | Reproduced the **same interaction model** (wheel-over-viewport → horizontal movement) natively, without adding Swiper as a dependency. Deliberately did **not** copy `releaseOnEdges:false` — the brief requires boundary release at both ends, so this build always releases, which is a direct, explicit override of the reference's own default. |

## Known gaps in this research pass

- **Cookie-consent interaction**: the environment's auto-approval layer declined
  the "Accept All" click as a consent-banner interaction requiring explicit
  user permission. Measurements were taken with the banner present (it doesn't
  affect computed styles of the underlying DOM), so this did not block the
  numeric research, but a literal reproduction of "scroll past the banner"
  was not attempted.
- **1440/1280/768/390 screenshots and a full breakpoint matrix**: not captured
  in this pass — only 1024 (pane default) and an emulated 1920 were measured.
  The responsive card-size steps above are interpolated from those two data
  points, not independently measured at every breakpoint.
- **No screenshot files were saved into this repo** — the browser pane in this
  sandbox doesn't have a path to write image files back into the project; only
  the numeric findings above were carried over.
