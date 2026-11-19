import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import { SPRING } from '@/lib/motion';
import { vehicles } from '@/lib/data';
import VehicleCard from '../VehicleCard';

describe('VehicleCard', () => {
  it('links to the vehicle detail page with name and formatted price', () => {
    render(<VehicleCard vehicle={vehicles[0]} />);
    const link = screen.getByRole('link');
    expect(link).toHaveAttribute('href', '/vehicles/porsche-911-gt3-rs');
    expect(screen.getByText('Porsche 911 GT3 RS')).toBeInTheDocument();
    expect(screen.getByText('$241,350')).toBeInTheDocument();
  });

  it('renders 3 hover pills fed from vehicle fields', () => {
    const v = vehicles[0];
    render(<VehicleCard vehicle={v} />);
    expect(screen.getByText(v.type)).toBeInTheDocument();
    expect(screen.getByText(v.brand)).toBeInTheDocument();
    expect(screen.getByText(v.condition)).toBeInTheDocument();
  });

  it('hides the pills at rest (reveal verified in visual parity pass)', () => {
    render(<VehicleCard vehicle={vehicles[0]} />);
    const pills = screen.getAllByText(vehicles[0].type);
    const pill = pills[0].parentElement as HTMLElement;
    // hidden at rest; jsdom has zero element size so the -50% x offset
    // resolves to 0 there — the offset itself is checked in Task 15 visually
    expect(pill.style.opacity).toBe('0');
    expect(pill.dataset.name).toBe('Vehicle Type');
    // the shared spring drives the reveal
    expect(SPRING).toEqual({ type: 'spring', duration: 0.4, bounce: 0.2, delay: 0 });
  });
});
