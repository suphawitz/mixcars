import type { Metadata } from 'next';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import Button from '@/components/Button';
import CtaBanner from '@/components/CtaBanner';
import SpecTable from '@/components/SpecTable';
import WhyChoose from '@/components/WhyChoose';
import { vehicles } from '@/lib/data';

export function generateStaticParams() {
  return vehicles.map((v) => ({ slug: v.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const v = vehicles.find((x) => x.slug === slug);
  if (!v) return {};
  return { title: v.name, description: v.description };
}

export default async function VehiclePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const v = vehicles.find((x) => x.slug === slug);
  if (!v) notFound();

  return (
    <main>
      {/* centered hero: category pill, name, description, price, CTA */}
      <section className="px-6 pt-36 pb-16 text-center">
        <span className="inline-block rounded-full bg-panel px-4 py-1.5 text-[14px] font-medium text-ink">
          {v.type}
        </span>
        <h1 className="font-display mx-auto mt-6 max-w-[900px] text-[52px] leading-[1.05] tracking-[-0.04em] font-medium text-ink tablet:text-[64px] desktop:text-[76px]">
          {v.name}
        </h1>
        <p className="mx-auto mt-6 max-w-[560px] text-[18px] leading-[1.9] text-muted">
          {v.description}
        </p>
        <p className="mt-8 text-[16px] font-medium text-ink">
          ${v.price.toLocaleString('en-US')}
          <span className="ml-2 font-normal text-muted">
            (from ${v.monthlyFrom.toLocaleString('en-US')}/mo)
          </span>
        </p>
        <div className="mt-8">
          <Button href="/contact">Contact Sales</Button>
        </div>
      </section>

      {/* full-width rounded image */}
      <section className="px-6 tablet:px-10">
        <div className="relative mx-auto aspect-[16/9] w-full max-w-[1200px] overflow-hidden rounded-3xl">
          <Image
            src={v.detailImage.src}
            alt={v.detailImage.alt}
            fill
            priority
            sizes="(max-width: 1199px) 100vw, 1200px"
            className="object-cover"
          />
        </div>
      </section>

      {/* key specifications */}
      <section className="px-6 py-24 tablet:px-10">
        <div className="mx-auto max-w-[1200px]">
          <h2 className="font-display text-[40px] leading-[1.2] tracking-[-0.04em] font-medium text-ink desktop:text-[52px]">
            Key Specifications
          </h2>
          <p className="mt-4 max-w-[420px] text-[18px] leading-[1.9] text-muted">
            A detailed overview of the vehicle’s key technical specifications and main performance
            highlights.
          </p>
          <div className="mt-12">
            <SpecTable specs={v.specs} />
          </div>
        </div>
      </section>

      <CtaBanner />
      <WhyChoose />
    </main>
  );
}
