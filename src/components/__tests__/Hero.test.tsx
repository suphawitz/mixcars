import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import Hero from '../Hero';
import WhyChoose from '../WhyChoose';

describe('Hero', () => {
  it('renders the Bangkok H1, subline and the hero CTA', () => {
    render(<Hero />);
    const h1 = screen.getByRole('heading', { level: 1 });
    expect(h1).toHaveTextContent('Your trusted car dealership in Bangkok');
    expect(screen.getByText(/curated selection of luxury vehicles/i)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /explore vehicles/i })).toHaveAttribute(
      'href',
      '/vehicles',
    );
  });

  it('keeps the hero photo sharp (no frosted layers — like the original)', () => {
    const { container } = render(<Hero />);
    expect(container.querySelectorAll('[data-name="frosted-layer"]')).toHaveLength(0);
  });
});

describe('WhyChoose', () => {
  it('renders the section heading and 3 value cards', () => {
    render(<WhyChoose />);
    expect(screen.getByRole('heading', { level: 2, name: /why choose/i })).toBeInTheDocument();
    expect(screen.getByText('Personal Financing')).toBeInTheDocument();
    expect(screen.getByText('Fair Trade-In Value')).toBeInTheDocument();
    expect(screen.getByText('Modern Leasing Options')).toBeInTheDocument();
  });
});

describe('FrostedEdge (via CtaBanner)', () => {
  it('renders 8 layers with the exact exponential blur steps', async () => {
    const CtaBanner = (await import('../CtaBanner')).default;
    const { container } = render(<CtaBanner />);
    const steps = [
      '0.0703125px',
      '0.140625px',
      '0.28125px',
      '0.5625px',
      '1.125px',
      '2.25px',
      '4.5px',
      '9px',
    ];
    const layers = container.querySelectorAll('[data-name="frosted-layer"]');
    expect(layers).toHaveLength(8);
    layers.forEach((layer, i) => {
      expect((layer as HTMLElement).style.backdropFilter).toContain(steps[i]);
    });
  });
});
