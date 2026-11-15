import '@testing-library/jest-dom/vitest';
import { vi } from 'vitest';

// jsdom lacks matchMedia — framer-motion and Lenis both probe it
Object.defineProperty(window, 'matchMedia', {
  writable: true,
  value: (query: string) => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: vi.fn(),
    removeListener: vi.fn(),
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    dispatchEvent: vi.fn(),
  }),
});

if (!window.ResizeObserver) {
  window.ResizeObserver = class {
    observe() {}
    unobserve() {}
    disconnect() {}
  } as unknown as typeof ResizeObserver;
}

if (!window.IntersectionObserver) {
  window.IntersectionObserver = class {
    root = null;
    rootMargin = '';
    thresholds = [];
    observe() {}
    unobserve() {}
    disconnect() {}
    takeRecords() {
      return [];
    }
  } as unknown as typeof IntersectionObserver;
}

// next/font is unavailable offline — pass the variable option through so tests
// can assert the real wiring on <html>
vi.mock('next/font/google', () => ({
  Inter_Display: (opts: { variable?: string }) => ({
    variable: opts?.variable,
    className: opts?.variable,
    style: {},
  }),
  Fragment_Mono: (opts: { variable?: string }) => ({
    variable: opts?.variable,
    className: opts?.variable,
    style: {},
  }),
}));

vi.mock('next/font/local', () => ({
  default: (opts: { variable?: string }) => ({
    variable: opts?.variable,
    className: opts?.variable,
    style: {},
  }),
}));

// Lenis needs a real rAF loop — stub it out; SmoothScroll stays inert in tests
vi.mock('lenis', () => ({
  default: class Lenis {
    options: Record<string, unknown> = {};
    on = () => {};
    raf = () => {};
    destroy = () => {};
  },
}));
