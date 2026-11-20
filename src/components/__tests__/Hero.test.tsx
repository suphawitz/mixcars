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

  it('renders the frosted edge with the 8 exact blur steps', () => {
    const { container } = render(<Hero />);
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

describe('WhyChoose', () => {
  it('renders the section heading and 3 value cards', () => {
    render(<WhyChoose />);
    expect(screen.getByRole('heading', { level: 2, name: /why choose/i })).toBeInTheDocument();
    expect(screen.getByText('Personal Financing')).toBeInTheDocument();
    expect(screen.getByText('Fair Trade-In Value')).toBeInTheDocument();
    expect(screen.getByText('Modern Leasing Options')).toBeInTheDocument();
  });
});
