'use client';

import { useMemo, useState } from 'react';
import FilterDropdown from './FilterDropdown';
import VehicleCard from './VehicleCard';
import { vehicles } from '@/lib/data';
import { applyFilters, type SortOption } from '@/lib/filters';

/**
 * The /vehicles grid: 4 filter pills (type, brand, condition, sort) filtering
 * the 9-card grid client-side, exactly like the original template.
 */
export default function VehicleGrid() {
  const [type, setType] = useState('');
  const [brand, setBrand] = useState('');
  const [condition, setCondition] = useState('');
  const [sort, setSort] = useState('');

  const types = useMemo(() => [...new Set(vehicles.map((v) => v.type))], []);
  const brands = useMemo(() => [...new Set(vehicles.map((v) => v.brand))], []);
  const conditions = useMemo(() => [...new Set(vehicles.map((v) => v.condition))], []);
  const sortOptions = ['Most Relevant', 'Price: Low to High', 'Price: High to Low', 'Newest Year'];

  const list = useMemo(
    () =>
      applyFilters(vehicles, {
        type,
        brand,
        condition,
        sort: sort.replace('Price: Low to High', 'price-asc')
          .replace('Price: High to Low', 'price-desc')
          .replace('Newest Year', 'newest')
          .replace('Most Relevant', 'relevant') as SortOption,
      }),
    [type, brand, condition, sort],
  );

  return (
    <div>
      <div className="flex flex-wrap items-center gap-3">
        <FilterDropdown label="Vehicle Type" options={types} value={type} onChange={setType} />
        <FilterDropdown label="Brand" options={brands} value={brand} onChange={setBrand} />
        <FilterDropdown label="Condition" options={conditions} value={condition} onChange={setCondition} />
        <FilterDropdown label="Most Relevant" options={sortOptions} value={sort} onChange={setSort} />
      </div>
      <div className="mt-10 grid grid-cols-1 gap-6 tablet:grid-cols-2 desktop:grid-cols-3">
        {list.map((v) => (
          <VehicleCard key={v.slug} vehicle={v} />
        ))}
      </div>
    </div>
  );
}
