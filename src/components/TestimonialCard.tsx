import Image from 'next/image';
import type { Testimonial } from '@/lib/data';

function Star({ gold }: { gold: boolean }) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill={gold ? 'var(--color-star)' : '#d9d9d9'}
      role="img"
      aria-label={gold ? 'gold star' : 'gray star'}
    >
      <path d="M8 1.3l2.05 4.16 4.6.67-3.32 3.24.78 4.58L8 11.76l-4.11 2.16.78-4.55L1.35 6.1l4.6-.67z" />
    </svg>
  );
}

/**
 * Testimonial card — star row (#ffd000 gold), quote, name + vehicle bought.
 * Gold = Math.floor(rating), remaining stars gray.
 */
export default function TestimonialCard({ t }: { t: Testimonial }) {
  const gold = Math.floor(t.rating);
  return (
    <figure className="flex h-full flex-col rounded-3xl bg-panel-2 p-7">
      <div className="flex gap-1" aria-label={`${t.rating} out of 5 stars`}>
        {Array.from({ length: 5 }).map((_, i) => (
          <Star key={i} gold={i < gold} />
        ))}
      </div>
      <blockquote className="mt-5 flex-1 text-[16px] leading-[1.8] text-ink">
        “{t.quote}”
      </blockquote>
      <figcaption className="mt-6 flex items-center gap-3">
        <span className="relative h-11 w-11 overflow-hidden rounded-full">
          <Image src={t.photo.src} alt={t.photo.alt} fill sizes="44px" className="object-cover" />
        </span>
        <span>
          <span className="block text-[15px] font-medium text-ink">{t.name}</span>
          <span className="mt-0.5 block text-[13px] text-muted">{t.vehicle}</span>
        </span>
      </figcaption>
    </figure>
  );
}
