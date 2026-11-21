'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { SPRING } from '@/lib/motion';

const MotionLink = motion.create(Link);

/**
 * Pill button with the original template's label-slide hover: two stacked
 * copies of the label slide up inside the clipped pill on hover.
 * Shadow + 48px height copied from the original button CSS.
 */
const SHADOW =
  'shadow-[0px_0.74px_0.74px_-0.95px_rgba(0,0,0,0.23),0px_2.02px_2.02px_-1.9px_rgba(0,0,0,0.22),0px_4.43px_4.43px_-2.85px_rgba(0,0,0,0.2),0px_9.83px_9.83px_-3.8px_rgba(0,0,0,0.15),0px_25px_25px_-4.75px_rgba(0,0,0,0.01)]';

const stack = {
  rest: { y: 0 },
  hover: { y: '-42px' },
};

export default function Button({
  href,
  children,
  variant = 'dark',
}: {
  href: string;
  children: ReactNode;
  variant?: 'dark' | 'light';
}) {
  const colors =
    variant === 'light'
      ? 'bg-white text-ink hover:text-ink'
      : 'bg-ink text-white hover:text-white';

  return (
    <MotionLink
      href={href}
      initial="rest"
      animate="rest"
      whileHover="hover"
      whileTap={{ scale: 0.98, transition: SPRING }}
      className={`inline-flex h-12 cursor-pointer items-center justify-center overflow-hidden rounded-full px-7 text-[14px] font-medium no-underline transition-colors duration-[400ms] ${colors} ${SHADOW}`}
    >
      {/* one-label clipping window; the stack slides -42px (label + gap) on hover */}
      <span className="block h-[22px] overflow-hidden">
        <motion.span
          variants={stack}
          transition={SPRING}
          className="flex flex-col items-center gap-[20px]"
        >
          <span className="block text-[14px] leading-[22px]">{children}</span>
          <span className="block text-[14px] leading-[22px]" aria-hidden="true">
            {children}
          </span>
        </motion.span>
      </span>
    </MotionLink>
  );
}
