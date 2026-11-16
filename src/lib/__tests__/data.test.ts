import { describe, expect, it } from 'vitest';
import { posts, site, team, testimonials, vehicles } from '../data';

describe('vehicles data', () => {
  it('has the original 9 vehicles with exact prices', () => {
    expect(vehicles).toHaveLength(9);
    const byPrice = vehicles.map((v) => v.price).sort((a, b) => a - b);
    expect(byPrice).toEqual([63000, 65000, 90000, 145900, 165000, 179000, 241350, 265500, 299000]);
    expect(vehicles[0]).toMatchObject({ slug: 'porsche-911-gt3-rs', name: 'Porsche 911 GT3 RS', price: 241350, monthlyFrom: 3750 });
  });

  it('derives monthly payments with the original ratio', () => {
    for (const v of vehicles) {
      expect(v.monthlyFrom).toBe(Math.round((v.price * 0.01554) / 10) * 10);
    }
  });

  it('uses ASCII slugs and local images', () => {
    for (const v of vehicles) {
      expect(v.slug).toMatch(/^[a-z0-9-]+$/);
      expect(v.cardImage.src.startsWith('/images/')).toBe(true);
      expect(v.detailImage.src.startsWith('/images/')).toBe(true);
    }
    expect(vehicles.map((v) => v.slug)).not.toContain('lamborghini-huracán');
    expect(vehicles.map((v) => v.slug)).toContain('lamborghini-huracan');
  });

  it('covers every brand and type used by the filters', () => {
    expect(new Set(vehicles.map((v) => v.brand))).toEqual(
      new Set(['Porsche', 'Lamborghini', 'Mercedes-Benz', 'Aston Martin', 'McLaren', 'Audi', 'BMW']),
    );
    expect(new Set(vehicles.map((v) => v.type))).toEqual(new Set(['Luxury', 'Performance', 'SUV', 'Everyday']));
    expect(new Set(vehicles.map((v) => v.condition))).toEqual(new Set(['New', 'Certified Pre-Owned', 'Used']));
  });

  it('keeps the original Porsche specs', () => {
    expect(vehicles[0].specs).toEqual({
      mileage: '28,400 km',
      year: '2023',
      condition: 'New',
      transmission: 'Automatic',
      topSpeed: '296 km/h',
      power: '518 hp',
      zeroTo100: '3.0 s',
      seats: '2',
    });
  });
});

describe('journal data', () => {
  it('has 4 posts with MixCars-adapted slugs', () => {
    expect(posts.map((p) => p.slug)).toEqual([
      'mclaren-and-aston-martin-arrive-at-mixcars',
      '2025-porsche-lineup-unveiled',
      'how-to-choose-the-perfect-luxury-car',
      'leasing-vs-financing-what-s-better-for-you',
    ]);
  });

  it('every post has a local cover and body paragraphs', () => {
    for (const p of posts) {
      expect(p.cover.src.startsWith('/images/')).toBe(true);
      expect(p.body.length).toBeGreaterThan(2);
      expect(p.excerpt.length).toBeGreaterThan(20);
    }
  });
});

describe('team + testimonials + site', () => {
  it('has the original 3 roles', () => {
    expect(team.map((t) => t.role)).toEqual(['Founder & CEO', 'Lead Service Advisor', 'Sales Director']);
  });

  it('has 5 testimonials with original ratings', () => {
    expect(testimonials.map((t) => t.rating)).toEqual([5, 4.9, 5, 4.9, 4.8]);
  });

  it('mocks the dealership in Bangkok', () => {
    expect(site.brand).toBe('MixCars®');
    expect(site.city).toBe('Bangkok');
    expect(site.address).toContain('Bangkok');
    expect(site.openingHours).toMatch(/Mon–Sat/);
  });
});
