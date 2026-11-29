'use client';

import { motion } from 'framer-motion';
import type { ReactNode } from 'react';

// Page transition: template.tsx remounts on every navigation, so each page
// fades/rises in with the original's easing curve.
export default function Template({ children }: { children: ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: [0.44, 0, 0.56, 1] }}
    >
      {children}
    </motion.div>
  );
}
