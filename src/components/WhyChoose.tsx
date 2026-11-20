import Image from 'next/image';
import { SectionHeading } from './SectionHeading';

const CARDS = [
  {
    title: 'Personal Financing',
    copy: 'Choose a financing plan that fits your lifestyle with flexible payment terms.',
    image: '/images/laferrari.jpg',
    imageFirst: false,
    alt: 'Red supercar in a bright showroom',
  },
  {
    title: 'Fair Trade-In Value',
    copy: 'Get a transparent and quick evaluation when you trade in your current vehicle.',
    image: '/images/porsche-911-rear.jpg',
    imageFirst: true,
    alt: 'White Porsche 911 rear view',
  },
  {
    title: 'Modern Leasing Options',
    copy: 'Drive the newest cars with flexible, convenient leasing programs.',
    image: '/images/amg-gtr.jpg',
    imageFirst: false,
    alt: 'Gray Mercedes-AMG GT-R',
  },
];

/**
 * Why Choose: 3 value cards — title + copy top, photo filling the lower card.
 */
export default function WhyChoose() {
  return (
    <section data-name="Why Choose" className="px-6 py-24 tablet:px-10">
      <SectionHeading
        title="Why Choose MixCars®"
        sub="Experience a seamless car-buying process built on transparency, flexibility, and trust."
      />
      <div className="mx-auto mt-14 grid max-w-[1200px] grid-cols-1 gap-6 tablet:grid-cols-2 desktop:grid-cols-3">
        {CARDS.map((c) => (
          <div
            key={c.title}
            className="flex flex-col overflow-hidden rounded-3xl bg-panel-2"
          >
            <div className="px-7 pt-7 pb-6">
              <h3 className="text-[19px] font-medium tracking-[-0.01em] text-ink">{c.title}</h3>
              <p className="mt-3 text-[15px] leading-[1.8] text-muted">{c.copy}</p>
            </div>
            <div className="relative aspect-[4/3] w-full">
              <Image src={c.image} alt={c.alt} fill sizes="(max-width: 1199px) 100vw, 33vw" className="object-cover" />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
