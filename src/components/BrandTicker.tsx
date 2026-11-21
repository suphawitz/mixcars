import { SectionHeading } from './SectionHeading';
import { BRANDS } from './brand-logos';

function BrandGroup() {
  return (
    <div className="flex shrink-0 items-center gap-[96px] pr-[96px]" aria-hidden="true">
      {BRANDS.map((b) => (
        <span
          key={b.name}
          className="flex items-center gap-2.5 text-[19px] font-medium tracking-[-0.01em] text-[#c9c9c9]"
        >
          {b.icon}
          {b.name}
        </span>
      ))}
    </div>
  );
}

/**
 * Brand ticker — continuous seamless marquee, 5 logos × 3 identical groups.
 * The track loops from -33.3333% to 0 (one group width) over 30s, linear.
 */
export default function BrandTicker() {
  return (
    <section id="ticker" data-name="Ticker" className="py-24 tablet:py-32">
      <SectionHeading
        title="We offer vehicles from the world's most iconic brands"
        sub="Our success is driven by people who share a passion for cars, precision, and exceptional service."
      />
      <div className="mt-16 overflow-hidden">
        <div
          data-name="ticker-track"
          className="animate-ticker flex w-max will-change-transform"
        >
          <BrandGroup />
          <BrandGroup />
          <BrandGroup />
        </div>
      </div>
    </section>
  );
}
