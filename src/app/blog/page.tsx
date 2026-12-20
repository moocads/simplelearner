import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { BlogList } from '@/components/sections/blog-list';
import { ArticleCard } from '@/components/sections/cards';
import { EmptyState } from '@/components/sections/empty-state';
import { PageBanner } from '@/components/sections/page-banner';
import { Container, Eyebrow, Section } from '@/components/ui/layout';
import { getArticles, getBlogCategories, getBlogPage } from '@/lib/content';
import { formatDate } from '@/lib/format';
import { pageMetadata } from '@/lib/metadata';
import { mediaUrl } from '@/lib/media';

export async function generateMetadata(): Promise<Metadata> {
  const page = await getBlogPage();
  return pageMetadata('/blog', page?.seo, 'Blog', page?.hero?.subtitle);
}

export default async function BlogPage() {
  const [page, articles, categories] = await Promise.all([getBlogPage(), getArticles(), getBlogCategories()]);
  const featured = articles.find((a) => a.featured);
  const featuredSrc = mediaUrl(featured?.cover);
  const rest = featured ? articles.filter((a) => a !== featured) : articles;
  return (
    <>
      <PageBanner hero={page?.hero} fallbackTitle="Blog" />
      <Section tone="white">
        <Container>
          {!articles.length && <EmptyState title="Stories coming soon" body="Centre news and early learning ideas for families will appear here." />}
          {featured && (
            <Link href={`/blog/${featured.slug}`} className="group mb-16 grid items-center gap-10 rounded-panel bg-magenta-soft p-6 md:p-8 lg:grid-cols-2">
              <div className="relative aspect-[16/11] overflow-hidden rounded-card bg-magenta-tint">
                {featuredSrc ? <Image src={featuredSrc} alt={featured.cover?.alternativeText ?? ''} fill preload sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" /> : null}
              </div>
              <div>
                <Eyebrow>Featured{featured.category ? ` · ${featured.category.name}` : ''}</Eyebrow>
                <h2 className="text-[34px] leading-tight group-hover:text-magenta md:text-[44px]">{featured.title}</h2>
                {featured.excerpt && <p className="mt-4">{featured.excerpt}</p>}
                <p className="mt-5 text-sm font-black text-muted">{formatDate(featured.publishedAt)}</p>
              </div>
            </Link>
          )}
          {rest.length > 0 && (
            <BlogList
              categories={categories.map((c) => ({ slug: c.slug, name: c.name }))}
              items={rest.map((a) => ({ key: a.documentId, category: a.category?.slug ?? null, card: <ArticleCard article={a} /> }))}
            />
          )}
        </Container>
      </Section>
    </>
  );
}
