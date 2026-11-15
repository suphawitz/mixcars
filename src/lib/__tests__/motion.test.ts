import { describe, expect, it } from 'vitest';
import { SPRING, fadeRise } from '../motion';

describe('motion constants', () => {
  it('uses the original Framer spring', () => {
    expect(SPRING).toEqual({ type: 'spring', duration: 0.4, bounce: 0.2, delay: 0 });
  });

  it('nav appear variant fades and rises 10px', () => {
    expect(fadeRise.initial).toEqual({ opacity: 0, y: 10 });
    expect(fadeRise.animate).toEqual({ opacity: 1, y: 0 });
    expect(fadeRise.transition).toEqual(SPRING);
  });
});
