import type { Metadata } from 'next';
import { JournalCard } from '@/components/JournalPreview';
import { posts } from '@/lib/data';

export const metadata: Metadata = {
  title: 'Journal',
  description: 'Guides, arrivals and insights from the MixCars® team.',
};

export default function JournalIndexPage() {
  return (
    <main className="px-6 pt-36 pb-24 tablet:px-10 desktop:max-w-[1280px] desktop:mx-auto">
      <h1 className="font-display text-[64px] leading-[1.05] tracking-[-0.04em] font-medium text-ink tablet:text-[76px] desktop:text-[88px]">
        Journal
      </h1>
      <div className="mt-12 grid grid-cols-1 gap-6 tablet:grid-cols-2">
        {posts.map((p) => (
          <JournalCard key={p.slug} slug={p.slug} />
        ))}
      </div>
    </main>
  );
}
