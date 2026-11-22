import type { Metadata } from 'next';
import VehicleGrid from '@/components/VehicleGrid';

export const metadata: Metadata = {
  title: 'Our Vehicles',
  description: 'Browse the full MixCars® collection of luxury and performance vehicles.',
};

export default function VehiclesPage() {
  return (
    <main className="px-6 pt-36 pb-24 tablet:px-10 desktop:max-w-[1280px] desktop:mx-auto">
      <h1 className="font-display text-[64px] leading-[1.05] tracking-[-0.04em] font-medium text-ink tablet:text-[76px] desktop:text-[88px]">
        Our Vehicles
      </h1>
      <div className="mt-10">
        <VehicleGrid />
      </div>
    </main>
  );
}
