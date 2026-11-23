import type { Metadata } from 'next';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import CtaBanner from '@/components/CtaBanner';
import { posts } from '@/lib/data';

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const p = posts.find((x) => x.slug === slug);
  if (!p) return {};
  return { title: p.title, description: p.excerpt };
}

export default async function PostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const p = posts.find((x) => x.slug === slug);
  if (!p) notFound();

  return (
    <main className="pt-36 pb-24">
      <header className="mx-auto max-w-[760px] px-6 text-center">
        <p className="text-[14px] text-muted">{p.date}</p>
        <h1 className="font-display mt-4 text-[40px] leading-[1.15] tracking-[-0.04em] font-medium text-ink tablet:text-[52px]">
          {p.title}
        </h1>
        <p className="mt-5 text-[18px] leading-[1.9] text-muted">{p.excerpt}</p>
      </header>

      <section className="mx-auto mt-14 max-w-[1200px] px-6 tablet:px-10">
        <div className="relative aspect-[16/9] w-full overflow-hidden rounded-3xl">
          <Image
            src={p.cover.src}
            alt={p.cover.alt}
            fill
            priority
            sizes="(max-width: 1199px) 100vw, 1200px"
            className="object-cover"
          />
        </div>
      </section>

      <article className="mx-auto mt-14 max-w-[640px] px-6">
        {p.body.map((paragraph, i) => (
          <p key={i} className="mb-6 text-[18px] leading-[1.9] text-ink">
            {paragraph}
          </p>
        ))}
      </article>

      <CtaBanner />
    </main>
  );
}
