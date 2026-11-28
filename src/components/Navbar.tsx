'use client';

import { AnimatePresence, motion } from 'framer-motion';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import Button from './Button';
import { SPRING, fadeRise } from '@/lib/motion';

const LINKS = [
  { label: 'Vehicles', href: '/vehicles' },
  { label: 'Journal', href: '/journal' },
  { label: 'About us', href: '/about' },
  { label: 'Contact', href: '/contact' },
];

// Original link hover: color fades .4s cubic-bezier(.44,0,.56,1)
const linkCls =
  'text-[15px] font-medium text-ink transition-colors duration-[400ms] [transition-timing-function:cubic-bezier(.44,0,.56,1)] hover:text-[rgba(33,33,33,0.7)] no-underline';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Frosted nav: transparent at the very top, blurred white once scrolling.
  // Lenis drives the native window scroll, so a plain listener suffices.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      role="banner"
      className={`fixed inset-x-0 top-0 z-50 pt-5 pb-5 transition-[background-color,box-shadow] duration-300 ${
        scrolled
          ? 'bg-white/70 shadow-[0_1px_0_rgba(0,0,0,0.06)] backdrop-blur-md'
          : 'bg-transparent'
      }`}
    >
      <motion.div {...fadeRise} className="mx-auto flex w-full items-center justify-between px-10">
        <Link href="/" className="text-[17px] font-semibold tracking-[-0.02em] text-ink no-underline">
          MixCars<sup className="text-[11px]">®</sup>
        </Link>

        {/* desktop links */}
        <nav className="hidden items-center gap-10 tablet:flex" aria-label="Main">
          {LINKS.map((l) => (
            <Link key={l.href} href={l.href} className={linkCls}>
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="hidden tablet:block">
          <Button href="/contact" variant="light">
            Book a Visit
          </Button>
        </div>

        {/* mobile hamburger */}
        <button
          type="button"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="flex h-11 w-11 flex-col items-end justify-center gap-[7px] tablet:hidden"
        >
          <span
            className={`block h-[2px] w-6 bg-ink transition-transform duration-300 ${open ? 'translate-y-[4.5px] rotate-45' : ''}`}
          />
          <span
            className={`block h-[2px] w-6 bg-ink transition-transform duration-300 ${open ? '-translate-y-[4.5px] -rotate-45' : ''}`}
          />
        </button>
      </motion.div>

      <AnimatePresence>
        {open && (
          <motion.div
            role="dialog"
            aria-label="Menu"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10, transition: { duration: 0.2 } }}
            transition={SPRING}
            className="fixed inset-0 z-40 flex h-dvh flex-col bg-white px-10 pt-28 tablet:hidden"
          >
            <nav className="flex flex-col gap-6" aria-label="Mobile">
              {LINKS.map((l) => (
                <Link key={l.href} href={l.href} className="text-[32px] font-medium tracking-[-0.03em] text-ink no-underline" onClick={() => setOpen(false)}>
                  {l.label}
                </Link>
              ))}
            </nav>
            <div className="mt-10">
              <Button href="/contact" variant="dark">
                Book a Visit
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
