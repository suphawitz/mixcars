import Image from 'next/image';
import Button from './Button';
import FrostedEdge from './FrostedEdge';

/**
 * Hero: full-bleed supercar photo with the H1/subline/CTAs centered and the
 * original's frosted gradient fade at the bottom edge.
 */
export default function Hero() {
  return (
    <section data-name="Hero" className="relative flex min-h-[92vh] flex-col">
      <Image
        src="/images/hero-911.jpg"
        alt="Silver Porsche 911 under a bright sky"
        fill
        priority
        sizes="100vw"
        className="object-cover object-[center_bottom]"
      />
      {/* sky-tinted wash so the white type stays legible */}
      <div className="absolute inset-0 bg-gradient-to-b from-sky-300/50 via-sky-200/20 to-white" />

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

      <FrostedEdge />
    </section>
  );
}
