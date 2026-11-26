import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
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

  it('includes a 5-card testimonials row with its section heading', () => {
    const { container } = render(<Home />);
    const section = container.querySelector('[data-name="Testimonials"]') as HTMLElement;
    expect(section.querySelectorAll('figure')).toHaveLength(5);
    expect(
      screen.getByRole('heading', { level: 2, name: /what our clients say/i }),
    ).toBeInTheDocument();
    expect(screen.getByText(/real experiences from customers/i)).toBeInTheDocument();
  });

  it('features the original 6 vehicles (flagships, not the budget cars)', () => {
    const { container } = render(<Home />);
    const featured = container.querySelector('[data-name="Featured Vehicles"]') as HTMLElement;
    const names = [...featured.querySelectorAll('h3')].map((h) => h.textContent);
    expect(names).toEqual([
      'Porsche 911 GT3 RS',
      'Lamborghini Huracán',
      'Mercedes AMG GT-R',
      'Aston Martin Vantage',
      'McLaren 720S',
      'Mercedes-AMG G63',
    ]);
    expect(names).not.toContain('BMW M135i xDrive');
    expect(names).not.toContain('Audi RS3');
  });
});
