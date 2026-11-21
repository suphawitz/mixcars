import { describe, expect, it } from 'vitest';
import { render } from '@testing-library/react';
import Home from '../page';

/** The original homepage's section order (top → bottom). */
const EXPECTED_ORDER = [
  'Hero',
  'Ticker',
  'Featured Vehicles',
  'Why Choose',
  'Our Story',
  'Performance Icons',
  'Book a visit',
  'Meet the Team',
  'Testimonials',
  'From Our Journal',
];

describe('Homepage assembly', () => {
  it('renders every section in the original order', () => {
    const { container } = render(<Home />);
    const names = [...container.querySelectorAll('[data-name]')]
      .map((el) => el.getAttribute('data-name'))
      .filter((n) => EXPECTED_ORDER.includes(n!));
    // data-name appears once per section wrapper
    expect(names).toEqual(EXPECTED_ORDER);
  });

  it('includes a 5-card testimonials row', () => {
    const { container } = render(<Home />);
    const section = container.querySelector('[data-name="Testimonials"]') as HTMLElement;
    expect(section.querySelectorAll('figure')).toHaveLength(5);
  });
});
