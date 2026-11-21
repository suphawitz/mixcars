import Image from 'next/image';
import { SectionHeading } from './SectionHeading';
import { team } from '@/lib/data';

/**
 * Meet the Team — 3 portrait cards with name + role.
 */
export default function TeamGrid() {
  return (
    <section data-name="Meet the Team" className="px-6 py-24 tablet:px-10">
      <SectionHeading
        title="Meet the Team Behind MixCars®"
        sub="Our success is driven by people who share a passion for cars, precision, and exceptional service."
      />
      <div className="mx-auto mt-14 grid max-w-[1200px] grid-cols-1 gap-6 tablet:grid-cols-3">
        {team.map((m) => (
          <div key={m.name} className="overflow-hidden rounded-3xl bg-panel-2">
            <div className="relative aspect-[4/5] w-full">
              <Image
                src={m.photo.src}
                alt={m.photo.alt}
                fill
                sizes="(max-width: 809px) 100vw, 33vw"
                className="object-cover"
              />
            </div>
            <div className="px-6 py-5">
              <p className="text-[17px] font-medium text-ink">{m.name}</p>
              <p className="mt-1 text-[14px] text-muted">{m.role}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
