import Button from './Button';
import { SectionHeading } from './SectionHeading';
import VehicleCard from './VehicleCard';
import { vehicles } from '@/lib/data';

const FEATURED = [
  'porsche-911-gt3-rs',
  'lamborghini-huracan',
  'mercedes-amg-gt-r',
  'aston-martin-vantage',
  'mclaren-720s',
  'mercedes-amg-g63',
];

/**
 * Featured Vehicles: the original homepage shows these 6 cars with a
 * "View All" pill (≠ the /vehicles listing order, which follows the data).
 */
export default function FeaturedVehicles() {
  const featured = FEATURED.map((slug) => vehicles.find((v) => v.slug === slug)!);
  return (
    <section data-name="Featured Vehicles" className="px-6 py-24 tablet:px-10 desktop:px-10">
      <SectionHeading
        title="Featured Vehicles"
        sub="Experience true driving excellence with vehicles crafted for performance and timeless design."
      />
      <div className="mx-auto mt-14 grid max-w-[1200px] grid-cols-1 gap-6 tablet:grid-cols-2 desktop:grid-cols-3">
        {featured.map((v) => (
          <VehicleCard key={v.slug} vehicle={v} />
        ))}
      </div>
      <div className="mt-12 flex justify-center">
        <Button href="/vehicles">View All</Button>
      </div>
    </section>
  );
}
