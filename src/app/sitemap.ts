import type { MetadataRoute } from 'next';
import { getArticles, getEvents } from '@/lib/content';
import { SITE_URL } from '@/lib/site';

const PAGES = ['', '/about', '/programs', '/parents', '/nutrition', '/gallery', '/events', '/blog', '/careers', '/contact', '/waitlist'];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [articles, events] = await Promise.all([getArticles(), getEvents()]);
  return [
    ...PAGES.map((p) => ({ url: `${SITE_URL}${p}`, priority: p === '' ? 1 : p === '/waitlist' || p === '/programs' ? 0.9 : 0.7 })),
    ...articles.map((a) => ({ url: `${SITE_URL}/blog/${a.slug}`, lastModified: a.publishedAt, priority: 0.5 })),
    ...[...events.upcoming, ...events.past].map((e) => ({ url: `${SITE_URL}/events/${e.slug}`, priority: 0.5 })),
  ];
}
