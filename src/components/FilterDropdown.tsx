'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import { SPRING } from '@/lib/motion';

/**
 * Filter pill dropdown — rounded-full gray pill with a chevron that opens an
 * option list; click-outside closes it. Mirrors the original's filter UI.
 */
export default function FilterDropdown({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: string[];
  value: string;
  onChange: (v: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDoc = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('mousedown', onDoc);
    return () => document.removeEventListener('mousedown', onDoc);
  }, [open]);

  const shown = value || label;
  const clearLabel = label === 'Most Relevant' ? 'Most Relevant' : `All ${label}s`;
  const list = value ? [clearLabel, ...options] : options;

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={`${label} filter`}
        onClick={() => setOpen((v) => !v)}
        className="flex h-11 cursor-pointer items-center gap-2 rounded-full bg-panel px-5 text-[14px] font-medium text-ink"
      >
        {shown}
        <svg
          width="12"
          height="12"
          viewBox="0 0 12 12"
          className={`transition-transform duration-300 ${open ? 'rotate-180' : ''}`}
          aria-hidden="true"
        >
          <path d="M2 4l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 6, transition: { duration: 0.15 } }}
            transition={SPRING}
            role="listbox"
            aria-label={label}
            className="absolute top-[calc(100%+8px)] left-0 z-30 min-w-[180px] overflow-hidden rounded-2xl bg-white p-1.5 shadow-[0_12px_32px_-8px_rgba(0,0,0,0.18)]"
          >
            {list.map((opt) => (
              <button
                key={opt}
                type="button"
                role="option"
                aria-selected={opt === value}
                onClick={() => {
                  onChange(opt === clearLabel ? '' : opt);
                  setOpen(false);
                }}
                className={`block w-full cursor-pointer rounded-xl px-4 py-2.5 text-left text-[14px] transition-colors duration-150 hover:bg-panel ${
                  opt === value ? 'bg-panel font-medium' : 'text-ink'
                }`}
              >
                {opt}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
