import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import { generateStaticParams, generateMetadata } from '@/app/vehicles/[slug]/page';
import { vehicles } from '@/lib/data';

// The dynamic page component, rendered for the Porsche slug
async function PageFor(slug: string) {
  const props = { params: Promise.resolve({ slug }) };
  const Page = (await import('@/app/vehicles/[slug]/page')).default;
  return Page(props as never);
}

describe('vehicle detail page', () => {
  it('generates static params for all 9 vehicles', () => {
    expect(generateStaticParams()).toHaveLength(9);
  });

  it('generates per-vehicle metadata', async () => {
    const md = await generateMetadata({ params: Promise.resolve({ slug: 'porsche-911-gt3-rs' }) } as never);
    expect(md.title).toContain('Porsche 911 GT3 RS');
  });

  it('renders the Porsche template top-to-bottom with exact values', async () => {
    const jsx = await PageFor('porsche-911-gt3-rs');
    render(jsx);
    // category pill
    expect(screen.getByText('Luxury')).toBeInTheDocument();
    // H1 name
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Porsche 911 GT3 RS');
    // price row
    expect(screen.getByText('$241,350')).toBeInTheDocument();
    expect(screen.getByText(/from \$3,750\/mo/i)).toBeInTheDocument();
    // Contact Sales
    expect(screen.getByRole('link', { name: /contact sales/i })).toHaveAttribute('href', '/contact');
    // specs section
    expect(screen.getByRole('heading', { level: 2, name: /key specifications/i })).toBeInTheDocument();
    for (const label of ['Mileage', 'Year', 'Condition', 'Transmission', 'Top Speed', 'Power', '0–100 km/h', 'Seats']) {
      expect(screen.getByText(label)).toBeInTheDocument();
    }
    expect(screen.getAllByText('28,400 km').length).toBeGreaterThan(0);
    expect(screen.getByText('296 km/h')).toBeInTheDocument();
    // CTA banner + why choose reused
    expect(screen.getByText(/book a visit in bangkok/i)).toBeInTheDocument();
    expect(screen.getByText(/why choose/i)).toBeInTheDocument();
  });

  it('renders every vehicle without crashing', async () => {
    for (const v of vehicles) {
      const jsx = await PageFor(v.slug);
      expect(jsx).toBeTruthy();
    }
  });
});
