import Image from 'next/image';
import Button from './Button';
import FrostedEdge from './FrostedEdge';

/**
 * Book-a-Visit CTA — white card centered over a blurred full-bleed backdrop
 * with the original's frosted edge, plus an image strip at the card bottom.
 */
export default function CtaBanner() {
  return (
    <section data-name="Book a visit" className="relative overflow-hidden py-24 tablet:py-32">
      <Image
        src="/images/mclaren-orange.jpg"
        alt=""
        fill
        sizes="100vw"
        className="scale-105 object-cover blur-2xl"
        aria-hidden="true"
      />
      <FrostedEdge />
      <div className="relative z-10 mx-auto w-[min(92%,620px)] overflow-hidden rounded-3xl bg-white text-center shadow-[0_25px_60px_-15px_rgba(0,0,0,0.25)]">
        <div className="px-8 pt-12 pb-10">
          <h2 className="font-display text-[40px] leading-[1.15] tracking-[-0.04em] font-medium text-ink desktop:text-[52px] desktop:leading-[1.2]">
            Book a Visit in Bangkok
          </h2>
          <p className="mx-auto mt-5 max-w-[420px] text-[18px] leading-[1.9] text-muted">
            Get expert advice and explore our collection to find the car that fits your lifestyle
            perfectly.
          </p>
          <div className="mt-8">
            <Button href="/contact">Book a Visit</Button>
          </div>
        </div>
        <div className="relative h-[220px]">
          <Image
            src="/images/amg-gtr.jpg"
            alt="Mercedes-AMG GT-R"
            fill
            sizes="(max-width: 809px) 100vw, 620px"
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}
