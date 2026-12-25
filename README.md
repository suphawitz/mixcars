# MixCars® — Luxury Car Dealership in Bangkok

> Multi-page luxury automotive dealership website built with Next.js, Tailwind CSS v4, Framer Motion, and Lenis smooth scroll, showcasing exotic inventory, scroll-choreographed brand storytelling, team profiles, client reviews, and automotive journal articles.

![Desktop Full-Page Preview](./docs/preview-desktop.png)

## Page Structure (Hero → Footer)

- **Navbar (`Navbar`, `FrostedEdge`):** Translucent frosted top bar (`Vehicles`, `Journal`, `About Us`, `Contact`, `Book a Visit` CTA).
- **Hero (`Hero`):** Full-bleed Porsche hero banner (*"Your trusted car dealership in Bangkok"*) with `Explore Vehicles` CTA.
- **Brand Ticker (`BrandTicker`):** Continuous marquee of partner luxury automotive marques.
- **Featured Vehicles (`FeaturedVehicles`, `VehicleCard`):** 6-card showcase grid (*Porsche 911 GT3 RS*, *Lamborghini Huracán*, *Mercedes-AMG GT-R*, *Aston Martin Vantage*, *McLaren 720S*, *Mercedes-AMG G63*) with pricing and `View All` link to `/vehicles`.
- **Why Choose MixCars® (`WhyChoose`):** Three service value pillars (*Personal Financing*, *Fair Trade-In Value*, *Modern Leasing Options*).
- **Our Story (`OurStory`):** Scroll-choreographed brand narrative (*"Since 2004, MixCars has been redefining the car-buying experience"*) with floating vehicle photography.
- **Performance Icons (`PerformanceIcons`):** Three-column spotlight on flagship performance models (*Aston Martin Vantage*, *Audi RS3*, *McLaren 720S*).
- **Book a Visit (`CtaBanner`):** Centered blurred-backdrop showroom appointment CTA (*"Book a Visit in Bangkok"*).
- **Team, Testimonials & Journal (`TeamGrid`, `TestimonialCard`, `JournalPreview`):** Three dealership leaders, five client testimonials, and two automotive journal articles.
- **Footer (`Footer`):** Minimal links and subtle oversized `MixCars®` watermark.

## Tech Stack

- **Framework:** Next.js (App Router) + React + TypeScript
- **Styling:** Tailwind CSS v4, self-hosted `InterDisplay` fonts (`src/fonts/`)
- **Motion & Scroll:** Framer Motion (`framer-motion`), Lenis smooth scroll
- **Testing:** Vitest + Testing Library

## Routes

- `/` — Dealership homepage
- `/vehicles` — Filterable inventory catalog (`FilterDropdown`, `VehicleGrid`)
- `/about`, `/journal`, `/contact`, `/privacy-policy`, `/success` — Supporting pages

## Quick Start

```bash
npm install
npm run dev      # Start dev server at http://localhost:3000
npm run build    # Production build
npm run start    # Serve production build
npm run lint     # Run ESLint
```
