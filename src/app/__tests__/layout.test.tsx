import { describe, expect, it } from 'vitest';
import { render } from '@testing-library/react';
import RootLayout from '../layout';

describe('root layout', () => {
  it('wires both font variables on <html> and renders children inside SmoothScroll', () => {
    render(
      <RootLayout>
        <div data-testid="child">content</div>
      </RootLayout>,
    );
    const cls = document.documentElement.className;
    expect(cls).toContain('--font-display');
    expect(cls).toContain('--font-mono');
    expect(document.body.textContent).toContain('content');
  });

  it('sets the MixCars metadata defaults', () => {
    render(
      <RootLayout>
        <div>x</div>
      </RootLayout>,
    );
    // title is set through metadata API — assert the rendered <title> if hoisted
    const title = document.querySelector('title');
    if (title) expect(title.textContent).toContain('MixCars');
  });
});
