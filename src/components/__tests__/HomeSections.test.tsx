import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import OurStory from '../OurStory';
import PerformanceIcons from '../PerformanceIcons';
import CtaBanner from '../CtaBanner';
import TeamGrid from '../TeamGrid';
import TestimonialCard from '../TestimonialCard';
import JournalPreview from '../JournalPreview';
import { posts, site, team, testimonials, vehicles } from '@/lib/data';

describe('OurStory', () => {
  it('pins headline + button in a 3200px sticky section', () => {
    const { container } = render(<OurStory />);
    const section = container.querySelector('section') as HTMLElement;
    expect(section.className).toContain('min-h-[3200px]');
    const sticky = container.querySelector('[data-testid="story-sticky"]') as HTMLElement;
    expect(sticky.className).toContain('sticky');
    expect(sticky.className).toContain('top-0');
    expect(sticky.textContent).toContain('Since 2004');
    expect(screen.getByRole('link', { name: /read our story/i })).toHaveAttribute('href', '/about');
  });
});

describe('PerformanceIcons', () => {
  it('renders 3 cards with the original vehicle pick', () => {
    render(<PerformanceIcons />);
    expect(screen.getByText('Aston Martin Vantage')).toBeInTheDocument();
    expect(screen.getByText('Audi RS3')).toBeInTheDocument();
    expect(screen.getByText('McLaren 720S')).toBeInTheDocument();
  });
});

describe('CtaBanner', () => {
  it('renders the book-a-visit card over a blurred backdrop', () => {
    render(<CtaBanner />);
    expect(screen.getByRole('heading', { level: 2, name: /book a visit in bangkok/i })).toBeInTheDocument();
    const cta = screen.getByRole('link', { name: /^book a visit$/i });
    expect(cta).toHaveAttribute('href', '/contact');
  });
});

describe('TeamGrid', () => {
  it('renders the 3 team members', () => {
    render(<TeamGrid />);
    for (const t of team) {
      expect(screen.getByText(t.name)).toBeInTheDocument();
      expect(screen.getByText(t.role)).toBeInTheDocument();
    }
  });
});

describe('TestimonialCard', () => {
  it('renders gold stars by rating (floor = gold, rest gray)', () => {
    render(<TestimonialCard t={testimonials[0]} />);
    // rating 5 → 5 gold stars
    expect(screen.getAllByLabelText('gold star')).toHaveLength(5);
  });

  it('renders 4 gold + 1 gray star for 4.9', () => {
    render(<TestimonialCard t={testimonials[1]} />);
    expect(screen.getAllByLabelText('gold star')).toHaveLength(4);
    expect(screen.getAllByLabelText('gray star')).toHaveLength(1);
    expect(screen.getByText(testimonials[1].name)).toBeInTheDocument();
  });

  it('shows the reviewer avatar portrait (like the original)', () => {
    render(<TestimonialCard t={testimonials[0]} />);
    const fig = document.querySelector('figure') as HTMLElement;
    const img = fig.querySelector('img');
    expect(img).not.toBeNull();
    expect(img!.getAttribute('alt')).toContain(testimonials[0].name);
    // next/image rewrites src to /_next/image?url=… — decode before comparing
    expect(decodeURIComponent(img!.getAttribute('src')!)).toContain(testimonials[0].photo.src);
  });

  it('has a photo on every testimonial in the data', () => {
    for (const t of testimonials) {
      expect(t.photo.src).toMatch(/^\/images\/portrait/);
    }
  });
});

describe('JournalPreview', () => {
  it('renders the first 2 posts', () => {
    render(<JournalPreview />);
    expect(screen.getByText(posts[0].title)).toBeInTheDocument();
    expect(screen.getByText(posts[1].title)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /read articles/i })).toHaveAttribute('href', '/journal');
    // card links into the posts
    expect(screen.getAllByRole('link', { name: new RegExp(posts[0].slug, 'i') }).length).toBeGreaterThan(0);
  });
});

describe('site data sanity', () => {
  it('contact person comes from the site config', () => {
    expect(site.contactPerson.role).toBe('Sales Director');
    expect(vehicles).toHaveLength(9);
  });
});
