import Button from './Button';

/**
 * Hero: sharp full-bleed photo + sky-tinted wash + white fade at the bottom,
 * exactly like the original (its frosted stack lives on the CTA section).
 * The photo is a plain CSS background — it's decorative and pre-cropped to
 * 1600×900, so no next/image pipeline involvement is needed.
 */
export default function Hero() {
  return (
    <section
      data-name="Hero"
      className="relative flex min-h-[92vh] flex-col bg-cover bg-center"
      style={{ backgroundImage: 'url(/images/hero.jpg)' }}
    >
      {/* sky-tinted wash + white fade so the white type stays legible */}
      <div className="absolute inset-0 bg-gradient-to-b from-sky-200/30 via-transparent to-white" />

      <div className="relative z-10 mx-auto flex w-full max-w-[860px] flex-1 flex-col items-center justify-center px-6 pt-40 pb-56 text-center">
        <h1 className="font-display text-[52px] leading-[1.1] tracking-[-0.04em] font-medium text-white tablet:text-[56px] desktop:text-[70px]">
          Your trusted car dealership in Bangkok
        </h1>
        <p className="mt-6 text-[18px] leading-[1.9] tracking-[-0.01em] text-white/95">
          Discover a curated selection of luxury vehicles built for performance.
        </p>
        <div className="mt-10">
          <Button href="/vehicles">Explore Vehicles</Button>
        </div>
      </div>
    </section>
  );
}
