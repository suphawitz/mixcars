import type { Metadata } from 'next';
import Image from 'next/image';
import TeamGrid from '@/components/TeamGrid';
import TestimonialCard from '@/components/TestimonialCard';
import CtaBanner from '@/components/CtaBanner';
import { site, testimonials } from '@/lib/data';

export const metadata: Metadata = {
  title: 'About us',
  description: 'For over two decades, MixCars has redefined the automotive experience in Bangkok.',
};

const GALLERY: { src: string; alt: string; tall?: boolean }[] = [
  { src: '/images/porsche-gt3-rs.jpg', alt: 'Porsche 911 GT3 RS at dusk', tall: true },
  { src: '/images/bmw-m4-orange.jpg', alt: 'Orange BMW M4 under palm trees', tall: true },
  { src: '/images/lamborghini-huracan.jpg', alt: 'Green Lamborghini Huracán', tall: true },
  { src: '/images/orange-lamborghini.jpg', alt: 'Lamborghini Aventador on the road' },
  { src: '/images/toyota-supra.jpg', alt: 'Black sports car on an open road' },
];

export default function AboutPage() {
  return (
    <main className="pb-24">
      <header className="px-6 pt-36 text-center">
        <h1 className="font-display text-[64px] leading-[1.05] tracking-[-0.04em] font-medium text-ink tablet:text-[76px] desktop:text-[88px]">
          About MixCars<sup className="text-[0.35em]">®</sup>
        </h1>
        <p className="mx-auto mt-6 max-w-[560px] text-[18px] leading-[1.9] text-muted">
          For over two decades, MixCars has redefined the automotive experience, blending precision
          with lasting trust.
        </p>
      </header>

      {/* image grid: 3 tall + 2 wide, like the original */}
      <section className="mx-auto mt-16 max-w-[1200px] px-6 tablet:px-10">
        <div className="grid grid-cols-1 gap-6 tablet:grid-cols-3">
          {GALLERY.filter((g) => g.tall).map((g) => (
            <div key={g.src} className="relative aspect-[3/4] overflow-hidden rounded-3xl">
              <Image src={g.src} alt={g.alt} fill sizes="33vw" className="object-cover" />
            </div>
          ))}
        </div>
        <div className="mt-6 grid grid-cols-1 gap-6 tablet:grid-cols-2">
          {GALLERY.filter((g) => !g.tall).map((g) => (
            <div key={g.src} className="relative aspect-[16/9] overflow-hidden rounded-3xl">
              <Image src={g.src} alt={g.alt} fill sizes="50vw" className="object-cover" />
            </div>
          ))}
        </div>
      </section>

      <TeamGrid />

      <section className="px-6 py-24 tablet:px-10">
        <div className="mx-auto grid max-w-[1200px] grid-cols-1 gap-6 tablet:grid-cols-2 desktop:grid-cols-3">
          {testimonials.slice(0, 3).map((t) => (
            <TestimonialCard key={t.name} t={t} />
          ))}
        </div>
      </section>

      <CtaBanner />
    </main>
  );
}
