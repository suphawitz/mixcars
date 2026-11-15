// The original template's shared spring, extracted from its Framer bundle:
// { type: 'spring', duration: 0.4, bounce: 0.2, delay: 0 }
export const SPRING = {
  type: 'spring',
  duration: 0.4,
  bounce: 0.2,
  delay: 0,
} as const;

// Nav appear on load: fade + translateY(10px → 0)
export const fadeRise = {
  initial: { opacity: 0, y: 10 },
  animate: { opacity: 1, y: 0 },
  transition: SPRING,
} as const;
