import { describe, expect, it } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { SPRING } from '@/lib/motion';
import Button from '../Button';
import { SectionHeading } from '../SectionHeading';

describe('Button', () => {
  it('renders a pill link with two stacked labels', () => {
    render(<Button href="/vehicles">Explore Vehicles</Button>);
    const link = screen.getByRole('link', { name: /explore vehicles/i });
    expect(link).toHaveAttribute('href', '/vehicles');
    // two stacked copies of the label for the slide hover
    const labels = screen.getAllByText('Explore Vehicles');
    expect(labels).toHaveLength(2);
  });

  it('slides the label stack up on hover (original spring behavior)', async () => {
    render(<Button href="/contact">Book a Visit</Button>);
    const link = screen.getByRole('link', { name: /book a visit/i });
    const stack = link.querySelector('span > span') as HTMLElement | null;
    expect(stack).not.toBeNull();
    expect(stack!.style.transform === '' || stack!.style.transform === 'none').toBe(true);
    // framer-motion listens to pointer events, not mouse events
    fireEvent.pointerEnter(link, { pointerType: 'mouse', isPrimary: true });
    // spring {duration:.4, bounce:.2} settles well within 900ms
    await new Promise((r) => setTimeout(r, 900));
    expect(stack!.style.transform).toContain('-42');
  });

  it('supports the light variant for the nav CTA', () => {
    render(<Button href="/contact" variant="light">Book a Visit</Button>);
    const link = screen.getByRole('link', { name: /book a visit/i });
    expect(link.className).toContain('bg-white');
    expect(link.className).toContain('text-ink');
  });

  it('keeps the shared spring constant exported and unchanged', () => {
    expect(SPRING).toEqual({ type: 'spring', duration: 0.4, bounce: 0.2, delay: 0 });
  });
});

describe('SectionHeading', () => {
  it('renders an H2 title with the section preset (52px desktop / 40px mobile-first)', () => {
    render(<SectionHeading title="Featured Vehicles" sub="Experience true driving excellence." />);
    const h2 = screen.getByRole('heading', { level: 2, name: /featured vehicles/i });
    expect(h2.className).toContain('text-[40px]');
    expect(h2.className).toContain('desktop:text-[52px]');
    expect(h2.className).not.toContain('tablet:text-[52px]');
    expect(screen.getByText(/experience true driving excellence/i).className).toContain('text-muted');
  });

  it('centers content by default', () => {
    render(<SectionHeading title="Featured Vehicles" />);
    const h2 = screen.getByRole('heading', { level: 2 });
    expect(h2.className).toContain('text-center');
  });

  it('can align left', () => {
    render(<SectionHeading title="Key Specifications" align="left" />);
    const h2 = screen.getByRole('heading', { level: 2 });
    expect(h2.className).toContain('text-left');
    expect(h2.className).not.toContain('text-center');
  });
});
