import { SectionHeading } from './SectionHeading';
import VehicleCard from './VehicleCard';
import { vehicles } from '@/lib/data';

const PICKED = ['aston-martin-vantage', 'audi-rs3', 'mclaren-720s'];

/**
 * Performance Icons — the original's second vehicle row (Vantage, RS3, 720S).
 */
export default function PerformanceIcons() {
  const picked = PICKED.map((slug) => vehicles.find((v) => v.slug === slug)!);
  return (
    <section data-name="Performance Icons" className="px-6 py-24 tablet:px-10">
      <SectionHeading
        title="Performance Icons"
        sub="Modern icons engineered for drivers who want emotion in every drive."
      />
      <div className="mx-auto mt-14 grid max-w-[1200px] grid-cols-1 gap-6 tablet:grid-cols-2 desktop:grid-cols-3">
        {picked.map((v) => (
          <VehicleCard key={v.slug} vehicle={v} />
        ))}
      </div>
    </section>
  );
}
