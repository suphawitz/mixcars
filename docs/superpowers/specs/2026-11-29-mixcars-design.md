# MixCars — Design Doc

**Date:** 2026-11-29
**Status:** Approved (user picked approach A, folder, rebrand, 100% fidelity)

## Intent

1:1 front-end clone of the Framer template "AutoHaus" (autohaus.framer.website), rebranded to **MixCars®**. Showcase site for a luxury car dealership. No backend — all data static in code. The value is design + motion parity with the original, measured parameter by parameter.

## Goals

- Every page, section, spacing, type scale, color and animation matches the original (verified against live site during build).
- All 8 animation systems reproduced with exact parameters (below).
- Responsive at the original's 3 breakpoints (desktop ≥1200, tablet 810–1199, phone ≤809).
- Test suite + production build green at every task.

## Non-goals / Anti-goals

- No backend, no CMS, no real form submission (contact form → mock /success).
- No Framer template badges ("Want this template?", "Made in Framer"), no searchIndex.
- **No animations beyond the original** — adding effects is a fidelity failure.

## Constraints

- Stack: Next.js 15 + Tailwind 4 + framer-motion ^12 + lenis ^1.3.17 + TypeScript **5.x pinned (7 breaks Next 15)**.
- Tests: vitest + @testing-library/react + jsdom. Gotchas encoded in Task 1: css/postcss disabled for vitest, next/font mocked, matchMedia + ResizeObserver stubbed, no fake timers with AnimatePresence.
- Never run `next build` while a dev server is running.
- One git commit per task (user's standing workflow).
- Every Unsplash image ID verified (HTTP 200) before committing — 3 IDs rotted in a previous project.
- Work happens only in `/Volumes/DEVELOP/DEV/STUDIO/project-cloning/mixcars`.

## Rebrand decisions (builder's calls, approved by user)

- Wordmark: **MixCars®** (text, same weight/size as original "AutoHaus®"). Legal/copyright lines: "© 2025 MixCars. All Rights Reserved".
- Locale mock: **Bangkok, Thailand** ("Your trusted car dealership in Bangkok", "Book a Visit in Bangkok", address/phone/hours mock, footer "Proudly based in Bangkok, Thailand").
- Team/testimonial names: mock names, roles identical to original (Founder & CEO, Lead Service Advisor, Sales Director).
- Slug `lamborghini-huracán` → ASCII `lamborghini-huracan`.
- Images: Unsplash photos matching each car model; brand logos in the ticker recreated as inline SVG wordmark lockups (generic placeholder brands, light gray).

## Theme (exact values from original)

- Colors: `#212121` primary dark, `#606060` secondary text, `#f5f5f5` card/section gray, `#fbfbfb` light gray, `#ffd000` star yellow, `#ffffff` page background.
- Fonts: **Inter Display** weight 500 everywhere (headings tracking −0.04em, body −0.01em, openType features on) + **Fragment Mono** accent (locate exact usage from original during build).
- Type scale: H1 hero 70px / lh 1.1; H2 section 52px (tablet 40px); body 18px / lh 1.9 / #606060; button label 14px; card price 16px.
- Radius: pills/buttons 999px; cards ~24px. Button shadow: 5-layer soft black shadow (values in original CSS: `0 .74px .74px -.95px rgba(0,0,0,.23), 0 2.02px 2.02px -1.9px rgba(0,0,0,.22), 0 4.43px 4.43px -2.85px rgba(0,0,0,.2), 0 9.83px 9.83px -3.8px rgba(0,0,0,.15), 0 25px 25px -4.75px rgba(0,0,0,.01)`).

## Animation inventory (all verified live; exact params)

1. **Lenis smooth scroll** globally (`lenis ^1.3.17`).
2. **Nav appear on load**: fade + translateY 10px→0, spring below.
3. **Spring transition (shared)**: `{ type: 'spring', duration: 0.4, bounce: 0.2, delay: 0 }` — used by hover variants (buttons, card pills).
4. **Vehicle card hover**: 3 pills (Vehicle Type / Brand / Condition) from `{ opacity: 0, x: '-50%' }` → `{ opacity: 1, x: 0 }` with the shared spring, staggered by DOM order.
5. **Button label slide**: two stacked labels (gap 20px); hover swaps `padding-top:15px/justify-start` → `justify-end/padding-bottom:15px` — label slides up, second copy enters. Implement as framer-motion whileHover variant with the shared spring.
6. **Link hover colors**: `transition: color .4s cubic-bezier(.44,0,.56,1)`; white nav → rgba(255,255,255,.75); dark nav → rgba(33,33,33,.7); gray links → #212121.
7. **Brand ticker**: continuous marquee, 5 logos × 3 copies, `will-change: transform`, loops seamlessly (direction measured rightward; final direction tuned visually).
8. **Our Story sticky**: headline + button `position: sticky; top: 0` inside a 3200px section; images scroll past alternating left/right.
9. **Frosted gradient overlay**: hero bottom + CTA use stacked masked gradient layers with `backdrop-filter: blur(0.0703125 / 0.140625 / 0.28125 / 0.5625 / 1.125 / 2.25 / 4.5 / 9 px)` (exponential steps, one per layer) + `mask-image` linear gradients — soft frosted edge over content passing beneath.
- Nav is fixed and always visible (no hide-on-scroll — verified via computed styles).

## Page architecture

`/` — Hero (full-bleed photo, frosted fade, H1 70px, 2 CTAs) → Ticker (marquee) → Featured Vehicles (6 cards) → Why Choose (3 cards, middle has image) → Our Story (sticky, 3200px) → Performance Icons (3 cards) → Book-a-Visit CTA (frosted card over blurred bg) → Meet the Team (3) → Testimonials (5) → From Our Journal (2 posts) → Footer (giant ghost wordmark + bottom bar).

`/vehicles` — H1 + 4 dropdown filter pills (Vehicle Type / Brand / Condition / sort "Most Relevant") + 9-card grid, client-side filtering.
`/vehicles/[slug]` — category pill → H1 name → description → price + "(from $X/mo)" → "Contact Sales" → full-width image → Key Specifications (H2 + 8-row table) → CTA banner → Why Choose (reused) → footer. 9 slugs, generateStaticParams.
`/journal` — grid of 4 posts. `/journal/[slug]` — header, cover, paragraphs, CTA banner.
`/about` — H1 + sub + image grid (3 tall + 2 wide) + Meet the Team + testimonials + CTA.
`/contact` — H1 + sub + person block (avatar/name/role) + button + 2×2 info grid (Address / Phone / Email / Opening Hours).
`/success`, `/privacy-policy`, `not-found` (404).

## Data (exact, scraped from original)

9 vehicles — name, price USD, category, brand:
Porsche 911 GT3 RS $241,350 · Lamborghini Huracán $265,500 · Mercedes AMG GT-R $165,000 · Aston Martin Vantage $145,900 · McLaren 720S $299,000 · Mercedes-AMG G63 $179,000 · BMW M135i xDrive $65,000 · Audi RS3 $63,000 · BMW X5 $90,000.
Porsche specs (from original): mileage 28,400 km, year 2023, New, Automatic, 296 km/h, 518 hp, 3.0 s, 2 seats. Other specs mocked realistically. `monthlyFrom = round(price × 0.0155 / 10) × 10` (original Porsche: $3,750/mo).
Categories: Luxury / Performance / SUV / Everyday. Conditions: New / Certified Pre-Owned / Used.
4 journal posts (titles adapted to MixCars, dates Oct 2025 + undated mocks).

## Left to the builder

- Exact Unsplash photo picks (model-matching, verified 200).
- Sub-pixel spacing/measurement fine-tuning via side-by-side screenshots of the original (desktop + tablet + phone at several scroll points) — screenshot-driven parity pass is the final task.
- Fragment Mono exact usage in original.
