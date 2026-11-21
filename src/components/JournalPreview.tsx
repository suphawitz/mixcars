import Image from 'next/image';
import Link from 'next/link';
import Button from './Button';
import { SectionHeading } from './SectionHeading';
import { posts } from '@/lib/data';

export function JournalCard({ slug }: { slug: string }) {
  const post = posts.find((p) => p.slug === slug)!;
  return (
    <Link
      href={`/journal/${post.slug}`}
      className="group block overflow-hidden rounded-3xl bg-panel-2 no-underline"
      aria-label={post.slug}
    >
      <div className="relative aspect-[16/10] w-full">
        <Image
          src={post.cover.src}
          alt={post.cover.alt}
          fill
          sizes="(max-width: 809px) 100vw, 50vw"
          className="object-cover"
        />
      </div>
      <div className="px-6 py-6">
        <p className="text-[13px] text-muted">{post.date}</p>
        <h3 className="mt-2 text-[19px] font-medium tracking-[-0.01em] text-ink">{post.title}</h3>
        <p className="mt-2 line-clamp-2 text-[15px] leading-[1.7] text-muted">{post.excerpt}</p>
      </div>
    </Link>
  );
}

/**
 * From Our Journal — preview of the 2 latest posts.
 */
export default function JournalPreview() {
  return (
    <section data-name="From Our Journal" className="px-6 py-24 tablet:px-10">
      <SectionHeading
        title="From Our Journal"
        sub="Guides, arrivals and insights from the MixCars team."
      />
      <div className="mx-auto mt-14 grid max-w-[1200px] grid-cols-1 gap-6 tablet:grid-cols-2">
        <JournalCard slug={posts[0].slug} />
        <JournalCard slug={posts[1].slug} />
      </div>
      <div className="mt-12 flex justify-center">
        <Button href="/journal">Read Articles</Button>
      </div>
    </section>
  );
}
