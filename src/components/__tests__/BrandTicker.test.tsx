import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import BrandTicker from '../BrandTicker';

const BRANDS = ['Epicurious', 'Nietzsche', 'Interlock', 'Acme Corp', 'Boltshift'];

describe('BrandTicker', () => {
  it('renders the exact section heading', () => {
    render(<BrandTicker />);
    expect(screen.getByRole('heading', { level: 2 })).toHaveTextContent(
      "We offer vehicles from the world's most iconic brands",
    );
  });

  it('duplicates the 5 logos into 3 identical groups for a seamless loop', () => {
    const { container } = render(<BrandTicker />);
    const track = container.querySelector('[data-name="ticker-track"]') as HTMLElement;
    expect(track).not.toBeNull();
    // 3 groups × 5 brands
    const groups = [...track.children];
    expect(groups).toHaveLength(3);
    for (const g of groups) {
      expect(g.children).toHaveLength(5);
      for (let i = 0; i < 5; i++) {
        expect(g.children[i].textContent).toBe(BRANDS[i]);
      }
    }
  });

  it('uses the seamless loop keyframes on the track', () => {
    const { container } = render(<BrandTicker />);
    const track = container.querySelector('[data-name="ticker-track"]') as HTMLElement;
    expect(track.className).toContain('animate-ticker');
    expect(track.className).toContain('w-max');
    expect(track.className).toContain('will-change-transform');
  });
});
