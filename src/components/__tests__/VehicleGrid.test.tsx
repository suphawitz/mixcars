import { describe, expect, it } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import VehicleGrid from '../VehicleGrid';

function openDropdown(label: string) {
  fireEvent.click(screen.getByRole('button', { name: `${label} filter` }));
}

function pick(option: string) {
  fireEvent.click(screen.getByRole('option', { name: option }));
}

function cardLinks() {
  return screen
    .getAllByRole('link')
    .filter((a) => a.getAttribute('href')?.startsWith('/vehicles/'));
}

describe('VehicleGrid filters', () => {
  it('renders all 9 vehicles initially', () => {
    render(<VehicleGrid />);
    expect(cardLinks()).toHaveLength(9);
  });

  it('narrows to 1 card when Brand: Porsche is selected', () => {
    render(<VehicleGrid />);
    openDropdown('Brand');
    pick('Porsche');
    expect(cardLinks()).toHaveLength(1);
    expect(screen.getByText('Porsche 911 GT3 RS')).toBeInTheDocument();
  });

  it('reorders by price desc with McLaren first', () => {
    render(<VehicleGrid />);
    openDropdown('Most Relevant');
    pick('Price: High to Low');
    expect(cardLinks()[0].getAttribute('aria-label')).toBe('McLaren 720S');
  });

  it('clears a filter back to 9 cards', () => {
    render(<VehicleGrid />);
    openDropdown('Vehicle Type');
    pick('SUV');
    expect(cardLinks()).toHaveLength(2);
    openDropdown('Vehicle Type');
    pick('All Vehicle Types');
    expect(cardLinks()).toHaveLength(9);
  });
});

describe('VehicleGrid responsive collapse', () => {
  it('collapses 3→2→1 columns across breakpoints', () => {
    const { container } = render(<VehicleGrid />);
    const grid = container.querySelector('.grid') as HTMLElement;
    expect(grid.className).toContain('grid-cols-1');
    expect(grid.className).toContain('tablet:grid-cols-2');
    expect(grid.className).toContain('desktop:grid-cols-3');
  });
});
