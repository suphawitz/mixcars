import type { Metadata } from 'next';
import Image from 'next/image';
import Button from '@/components/Button';
import { site } from '@/lib/data';

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Our team is here to assist you with test drives and personalized support.',
};

export default function ContactPage() {
  const person = site.contactPerson;
  return (
    <main className="px-6 pt-36 pb-24 tablet:px-10 desktop:max-w-[1280px] desktop:mx-auto">
      <h1 className="font-display text-[64px] leading-[1.05] tracking-[-0.04em] font-medium text-ink tablet:text-[76px] desktop:text-[88px]">
        Contact MixCars<sup className="text-[0.35em]">®</sup>
      </h1>
      <p className="mt-6 max-w-[420px] text-[18px] leading-[1.9] text-muted">
        Our team is here to assist you with test drives and personalized support.
      </p>

      <div className="mt-12 flex items-center gap-4">
        <div className="relative h-14 w-14 overflow-hidden rounded-full">
          <Image src={person.photo.src} alt={person.photo.alt} fill sizes="56px" className="object-cover" />
        </div>
        <div>
          <p className="text-[16px] font-medium text-ink">{person.name}</p>
          <p className="mt-0.5 text-[14px] text-muted">{person.role}</p>
        </div>
      </div>

      <div className="mt-8">
        <Button href={`mailto:${site.email}`}>Contact Sales</Button>
      </div>

      <dl className="mt-20 grid grid-cols-1 gap-x-12 gap-y-10 tablet:grid-cols-2">
        {(
          [
            ['Address', site.address],
            ['Phone', site.phone],
            ['Email', site.email],
            ['Opening Hours', site.openingHours],
          ] as const
        ).map(([label, value]) => (
          <div key={label}>
            <dt className="text-[15px] font-medium text-ink">{label}</dt>
            <dd className="mt-2 text-[16px] leading-[1.8] text-muted">{value}</dd>
          </div>
        ))}
      </dl>
    </main>
  );
}
