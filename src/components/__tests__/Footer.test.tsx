import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import Footer from '../Footer';

describe('Footer', () => {
  it('shows the giant ghost wordmark', () => {
    const { container } = render(<Footer />);
    const ghost = container.querySelector('footer [aria-hidden="true"]') as HTMLElement;
    expect(ghost).not.toBeNull();
    expect(ghost.textContent).toContain('MixCars');
    expect(ghost.className).toContain('text-panel');
    expect(ghost.className).toContain('select-none');
  });

  it('shows the bottom bar with copyright, tagline and privacy link', () => {
    render(<Footer />);
    expect(screen.getByText('© 2025 MixCars. All Rights Reserved')).toBeInTheDocument();
    expect(screen.getByText('Proudly based in Bangkok, Thailand')).toBeInTheDocument();
    const privacy = screen.getByRole('link', { name: /privacy policy/i });
    expect(privacy).toHaveAttribute('href', '/privacy-policy');
  });
});
