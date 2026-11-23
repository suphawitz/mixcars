import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import JournalIndexPage from '../../page';
import PostPage, { generateStaticParams, generateMetadata } from '@/app/journal/[slug]/page';
import { posts } from '@/lib/data';

describe('/journal index', () => {
  it('renders H1 Journal and all 4 post cards', () => {
    render(<JournalIndexPage />);
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Journal');
    for (const p of posts) {
      expect(screen.getByText(p.title)).toBeInTheDocument();
    }
  });
});

describe('/journal/[slug] post page', () => {
  it('generates static params for 4 posts', () => {
    expect(generateStaticParams()).toHaveLength(4);
  });

  it('generates per-post metadata', async () => {
    const md = await generateMetadata({
      params: Promise.resolve({ slug: posts[0].slug }),
    } as never);
    expect(md.title).toBe(posts[0].title);
  });

  it('renders title, date, cover and body paragraphs + CTA', async () => {
    const jsx = await PostPage({ params: Promise.resolve({ slug: posts[0].slug }) } as never);
    render(jsx);
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(posts[0].title);
    expect(screen.getByText(posts[0].date)).toBeInTheDocument();
    const paragraphs = screen.getAllByText(/we are thrilled|showroom|test-drive|vehicles section/i);
    expect(paragraphs.length).toBeGreaterThan(2);
    expect(screen.getByText(/book a visit in bangkok/i)).toBeInTheDocument();
  });
});
