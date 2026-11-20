import Button from './Button';
import { SectionHeading } from './SectionHeading';
import VehicleCard from './VehicleCard';
import { vehicles } from '@/lib/data';

/**
 * Featured Vehicles: the original grid shows 6 cars with a "View All" pill.
 */
export default function FeaturedVehicles() {
  return (
    <section data-name="Featured Vehicles" className="px-6 py-24 tablet:px-10 desktop:px-10">
      <SectionHeading
        title="Featured Vehicles"
        sub="Experience true driving excellence with vehicles crafted for performance and timeless design."
      />
      <div className="mx-auto mt-14 grid max-w-[1200px] grid-cols-1 gap-6 tablet:grid-cols-2 desktop:grid-cols-3">
        {vehicles.slice(0, 6).map((v) => (
          <VehicleCard key={v.slug} vehicle={v} />
        ))}
      </div>
      <div className="mt-12 flex justify-center">
        <Button href="/vehicles">View All</Button>
      </div>
    </section>
  );
}
