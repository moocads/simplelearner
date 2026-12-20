import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArticleCard } from '@/components/sections/cards';
import { CtaPanel } from '@/components/sections/cta-panel';
import { Blocks } from '@/components/ui/blocks';
import { Container, Eyebrow, Section, SectionHeading } from '@/components/ui/layout';
import { getArticle, getArticles, getHomepage } from '@/lib/content';
import { formatDate } from '@/lib/format';
import { pageMetadata } from '@/lib/metadata';
import { SITE_URL } from '@/lib/site';
import { mediaUrl } from '@/lib/media';

export async function generateStaticParams() {
  const articles = await getArticles();
  return articles.length ? articles.map((a) => ({ slug: a.slug })) : [{ slug: '__none__' }];
}

export async function generateMetadata({ params }: PageProps<'/blog/[slug]'>): Promise<Metadata> {
  const { slug } = await params;
  const post = await getArticle(slug);
  if (!post) return {};
  const meta = pageMetadata(`/blog/${slug}`, post.seo, post.title, post.excerpt);
  return { ...meta, openGraph: { ...meta.openGraph, type: 'article', publishedTime: post.publishedAt } };
}

export default async function ArticlePage({ params }: PageProps<'/blog/[slug]'>) {
  const { slug } = await params;
  const [post, all, home] = await Promise.all([getArticle(slug), getArticles(), getHomepage()]);
  if (!post) notFound();
  const coverSrc = mediaUrl(post.cover);
  const others = all.filter((a) => a.slug !== slug);
  const related = [...others.filter((a) => post.category && a.category?.slug === post.category.slug), ...others.filter((a) => !post.category || a.category?.slug !== post.category.slug)].slice(0, 3);
  const jsonLd = {
    '@context': 'https://schema.org', '@type': 'BlogPosting', headline: post.title, datePublished: post.publishedAt,
    image: mediaUrl(post.cover) ?? undefined, author: { '@type': post.author ? 'Person' : 'Organization', name: post.author ?? 'Simple Learners' },
    publisher: { '@type': 'Organization', name: 'Simple Learners' }, mainEntityOfPage: `${SITE_URL}/blog/${slug}`,
  };
  return (
    <>
      <article className="py-14 md:py-20">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }} />
        <Container className="max-w-[800px]">
          <Link href="/blog" className="font-black text-magenta-ink hover:underline">← All articles</Link>
          {post.category && <Eyebrow className="mt-8">{post.category.name}</Eyebrow>}
          <h1 className="mt-2 text-[40px] leading-[1.06] md:text-[56px]">{post.title}</h1>
          <p className="mt-5 font-black text-muted">{formatDate(post.publishedAt)}{post.author ? ` · ${post.author}` : ''}</p>
          {coverSrc && (
            <div className="relative mt-10 aspect-[16/9] overflow-hidden rounded-card">
              <Image src={coverSrc} alt={post.cover?.alternativeText ?? ''} fill preload sizes="(min-width: 800px) 752px, 100vw" className="object-cover" />
            </div>
          )}
          <Blocks content={post.body} className="mt-10 text-[18px]" />
        </Container>
      </article>
      {related.length > 0 && (
        <Section tone="white">
          <Container>
            <SectionHeading eyebrow="Keep Reading" title="Related Articles" size="md" className="mb-10" />
            <ul className="grid gap-8 md:grid-cols-3">{related.map((a) => <li key={a.documentId}><ArticleCard article={a} /></li>)}</ul>
          </Container>
        </Section>
      )}
      <CtaPanel cta={home?.tourCta} sectionClassName="bg-cream pt-20" />
    </>
  );
}
