import { describe, expect, it } from 'vitest';
import { vehicles } from '../data';
import { applyFilters } from '../filters';

describe('applyFilters', () => {
  it('returns everything when no filter is set', () => {
    expect(applyFilters(vehicles, {})).toHaveLength(9);
  });

  it('ignores empty-string options', () => {
    expect(applyFilters(vehicles, { type: '', brand: '', condition: '', sort: '' })).toHaveLength(9);
  });

  it('filters by type', () => {
    expect(applyFilters(vehicles, { type: 'SUV' }).map((v) => v.slug)).toEqual(['bmw-x5', 'mercedes-amg-g63']);
  });

  it('filters by brand', () => {
    expect(applyFilters(vehicles, { brand: 'Porsche' }).map((v) => v.slug)).toEqual(['porsche-911-gt3-rs']);
  });

  it('filters by condition', () => {
    const used = applyFilters(vehicles, { condition: 'Used' });
    expect(used.length).toBeGreaterThan(0);
    for (const v of used) expect(v.condition).toBe('Used');
  });

  it('combines filters', () => {
    expect(applyFilters(vehicles, { type: 'Luxury', brand: 'McLaren' }).map((v) => v.slug)).toEqual(['mclaren-720s']);
  });

  it('sorts by price desc (McLaren first) and asc (Audi RS3 first)', () => {
    expect(applyFilters(vehicles, { sort: 'price-desc' })[0].slug).toBe('mclaren-720s');
    expect(applyFilters(vehicles, { sort: 'price-asc' })[0].slug).toBe('audi-rs3');
  });

  it('sorts by newest year desc and keeps data order for relevance', () => {
    const years = applyFilters(vehicles, { sort: 'newest' }).map((v) => Number(v.specs.year));
    expect(years).toEqual([...years].sort((a, b) => b - a));
    expect(applyFilters(vehicles, { sort: 'relevant' }).map((v) => v.slug)).toEqual(vehicles.map((v) => v.slug));
  });
});
