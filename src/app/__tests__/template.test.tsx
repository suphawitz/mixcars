import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import Template from '../template';

describe('page transition template', () => {
  it('wraps every page in a fade/rise intro on navigation', () => {
    render(
      <Template>
        <main data-testid="page">page content</main>
      </Template>,
    );
    expect(screen.getByTestId('page')).toBeInTheDocument();
    // framer-motion applies the initial fade/rise inline on the wrapper
    const wrapper = document.querySelector('main[data-testid="page"]')!
      .parentElement as HTMLElement;
    expect(wrapper.style.opacity).toBe('0');
    expect(wrapper.style.transform).toContain('translateY(12px)');
  });
});
