import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import AboutPage from '@/app/about/page';
import ContactPage from '@/app/contact/page';
import SuccessPage from '@/app/success/page';
import PrivacyPage from '@/app/privacy-policy/page';
import NotFound from '@/app/not-found';
import { site, team } from '@/lib/data';

describe('/about', () => {
  it('renders heading, 5 gallery images, and the team', () => {
    render(<AboutPage />);
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('About MixCars®');
    const images = document.querySelectorAll('img');
    expect(images.length).toBeGreaterThanOrEqual(5);
    for (const t of team) expect(screen.getByText(t.name)).toBeInTheDocument();
    expect(screen.getByText(/meet the team/i)).toBeInTheDocument();
  });
});

describe('/contact', () => {
  it('renders heading, contact person, CTA and the 4 info labels', () => {
    render(<ContactPage />);
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Contact MixCars®');
    expect(screen.getByText(site.contactPerson.name)).toBeInTheDocument();
    expect(screen.getByText(site.contactPerson.role)).toBeInTheDocument();
    const mail = screen.getByRole('link', { name: /contact sales/i });
    expect(mail).toHaveAttribute('href', `mailto:${site.email}`);
    for (const label of ['Address', 'Phone', 'Email', 'Opening Hours']) {
      expect(screen.getByText(label)).toBeInTheDocument();
    }
    expect(screen.getByText(site.address)).toBeInTheDocument();
    expect(screen.getByText(site.phone)).toBeInTheDocument();
  });
});

describe('/success', () => {
  it('renders the thank-you page with a link home', () => {
    render(<SuccessPage />);
    expect(screen.getByText(/thank you/i)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /back home/i })).toHaveAttribute('href', '/');
  });
});

describe('/privacy-policy', () => {
  it('renders the privacy prose', () => {
    render(<PrivacyPage />);
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(/privacy policy/i);
    expect(document.querySelectorAll('p').length).toBeGreaterThan(2);
  });
});

describe('not-found', () => {
  it('renders 404 with a link home', () => {
    render(<NotFound />);
    expect(screen.getByText(/404/i)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /back home|mixcars/i })).toHaveAttribute('href', '/');
  });
});
