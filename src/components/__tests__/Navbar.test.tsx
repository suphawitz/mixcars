import { describe, expect, it } from 'vitest';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { SPRING, fadeRise } from '@/lib/motion';
import Navbar from '../Navbar';

const LINKS = [
  ['Vehicles', '/vehicles'],
  ['Journal', '/journal'],
  ['About us', '/about'],
  ['Contact', '/contact'],
] as const;

describe('Navbar', () => {
  it('is transparent at the top and gains a blurred white background once scrolled', () => {
    render(<Navbar />);
    const nav = screen.getByRole('banner');
    expect(nav.className).not.toContain('backdrop-blur');
    // simulate scrolling down
    Object.defineProperty(window, 'scrollY', { value: 400, configurable: true });
    fireEvent(window, new Event('scroll'));
    expect(nav.className).toContain('backdrop-blur');
    expect(nav.className).toContain('bg-white/70');
    // back to top → transparent again
    Object.defineProperty(window, 'scrollY', { value: 0, configurable: true });
    fireEvent(window, new Event('scroll'));
    expect(nav.className).not.toContain('backdrop-blur');
  });

  it('is fixed at the top and uses the fadeRise appear animation', () => {
    render(<Navbar />);
    const nav = screen.getByRole('banner');
    expect(nav.className).toContain('fixed');
    expect(nav.className).toContain('top-0');
    // appear animation props are applied through the motion wrapper
    const motionChild = nav.firstElementChild as HTMLElement;
    expect(motionChild.getAttribute('style')).toContain('opacity');
  });

  it('renders the brand, the 4 nav links and the CTA button', () => {
    render(<Navbar />);
    expect(screen.getByRole('link', { name: /mixcars/i })).toHaveAttribute('href', '/');
    for (const [label, href] of LINKS) {
      expect(screen.getAllByRole('link', { name: label })[0]).toHaveAttribute('href', href);
    }
    const cta = screen.getAllByRole('link', { name: /book a visit/i })[0];
    expect(cta).toHaveAttribute('href', '/contact');
  });

  it('opens a full-screen menu from the hamburger on mobile and closes it', async () => {
    render(<Navbar />);
    const burger = screen.getByRole('button', { name: /open menu/i });
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    fireEvent.click(burger);
    await waitFor(() => expect(screen.getByRole('dialog')).toBeInTheDocument());
    // the overlay contains the same links
    expect(screen.getAllByRole('link', { name: 'Vehicles' }).length).toBeGreaterThan(1);
    fireEvent.click(screen.getByRole('button', { name: /close menu/i }));
    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());
  });

  it('keeps the shared spring constants untouched', () => {
    expect(fadeRise.transition).toEqual(SPRING);
  });
});
