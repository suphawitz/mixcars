import type { VehicleSpecs } from '@/lib/data';

const ROWS: [keyof VehicleSpecs, string][] = [
  ['mileage', 'Mileage'],
  ['year', 'Year'],
  ['condition', 'Condition'],
  ['transmission', 'Transmission'],
  ['topSpeed', 'Top Speed'],
  ['power', 'Power'],
  ['zeroTo100', '0–100 km/h'],
  ['seats', 'Seats'],
];

/**
 * Key Specifications — the original's 8-row table with hairline dividers.
 */
export default function SpecTable({ specs }: { specs: VehicleSpecs }) {
  return (
    <dl className="divide-y divide-[#e5e5e5] border-t border-[#e5e5e5]">
      {ROWS.map(([key, label]) => (
        <div key={key} className="flex items-center justify-between py-5">
          <dt className="text-[16px] text-muted">{label}</dt>
          <dd className="text-[16px] font-medium text-ink">{specs[key]}</dd>
        </div>
      ))}
    </dl>
  );
}
