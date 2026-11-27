'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { SPRING } from '@/lib/motion';
import type { Vehicle } from '@/lib/data';

const MotionCardLink = motion.create(Link);

const pill = {
  rest: { opacity: 0, x: '-50%' },
  hover: { opacity: 1, x: 0 },
};

const PILLS = (v: Vehicle) => [
  { label: 'Vehicle Type', value: v.type },
  { label: 'Brand', value: v.brand },
  { label: 'Condition', value: v.condition },
];

/**
 * Vehicle card from the original template: full-bleed photo, bottom gradient,
 * name + price bottom-left, and 3 info pills that slide in on hover.
 */
export default function VehicleCard({ vehicle: v }: { vehicle: Vehicle }) {
  return (
    <MotionCardLink
      href={`/vehicles/${v.slug}`}
      initial="rest"
      animate="rest"
      whileHover="hover"
      aria-label={v.name}
      className="group relative block overflow-hidden rounded-3xl bg-ink"
    >
      <div className="relative aspect-[4/5] w-full">
        <Image
          src={v.cardImage.src}
          alt={v.cardImage.alt}
          fill
          sizes="(max-width: 809px) 100vw, (max-width: 1199px) 50vw, 33vw"
          className="object-cover"
        />
        {/* bottom gradient for text legibility */}
        <div
          data-name="Gradient"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent"
        />

        {/* hover pills — stacked ABOVE the name/price so they never collide */}
        <div className="absolute right-5 bottom-[92px] left-5 flex flex-col items-start gap-2">
          {PILLS(v).map((p, i) => (
            <motion.span
              key={p.label}
              variants={pill}
              transition={{ ...SPRING, delay: i * 0.06 }}
              className="rounded-full bg-white/90 px-4 py-1.5 text-[12px] font-medium text-ink"
              data-name={p.label}
            >
              {p.value}
            </motion.span>
          ))}
        </div>

        <div className="absolute right-5 bottom-5 left-5">
          <h3 className="text-[18px] font-medium tracking-[-0.01em] text-white">{v.name}</h3>
          <p className="mt-1 text-[16px] font-medium text-white/90">
            ${v.price.toLocaleString('en-US')}
          </p>
        </div>
      </div>
    </MotionCardLink>
  );
}
