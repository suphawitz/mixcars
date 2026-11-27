import type { Vehicle } from './data';

export type SortOption = 'relevant' | 'price-asc' | 'price-desc' | 'newest';

export type FilterState = {
  type?: string;
  brand?: string;
  condition?: string;
  /** empty string = unset dropdown */
  sort?: SortOption | '';
};

/**
 * Pure filter/sort over the vehicle list — mirrors the original template's
 * four dropdown pills. Empty-string options (unset dropdowns) are no-ops.
 */
export function applyFilters(list: Vehicle[], f: FilterState): Vehicle[] {
  const filtered = list.filter(
    (v) =>
      (!f.type || v.type === f.type) &&
      (!f.brand || v.brand === f.brand) &&
      (!f.condition || v.condition === f.condition),
  );

  switch (f.sort) {
    case 'price-asc':
      return [...filtered].sort((a, b) => a.price - b.price);
    case 'price-desc':
      return [...filtered].sort((a, b) => b.price - a.price);
    case 'newest':
      return [...filtered].sort((a, b) => Number(b.specs.year) - Number(a.specs.year));
    default:
      return filtered;
  }
}
