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

  it('hides the pills at rest and anchors them ABOVE the name/price block', () => {
    render(<VehicleCard vehicle={vehicles[0]} />);
    const pills = screen.getAllByText(vehicles[0].type);
    const pill = pills[0] as HTMLElement;
    // hidden + shifted at rest (framer-motion applied the rest variant)
    expect(pill.style.opacity).toBe('0');
    expect(pill.style.transform).toContain('translateX(-50%)');
    expect(pill.dataset.name).toBe('Vehicle Type');
    // pill stack sits above the title block — never overlapping the name/price
    const stack = pill.parentElement as HTMLElement;
    expect(stack.className).toContain('bottom-[92px]');
    expect(stack.className).not.toContain('bottom-5');
    // solid pill background so background text can never bleed through
    expect(pill.className).toContain('bg-white');
    expect(pill.className).not.toContain('bg-white/');
    // the shared spring drives the reveal
    expect(SPRING).toEqual({ type: 'spring', duration: 0.4, bounce: 0.2, delay: 0 });
  });
});
