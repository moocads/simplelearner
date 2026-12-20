import { cacheLife, cacheTag } from 'next/cache';
import { STRAPI_URL } from './media';

export { STRAPI_URL, mediaUrl } from './media';

export type Query = { [key: string]: string | number | boolean | Query | Array<string | Query> };

/** Encodes Strapi's nested query syntax, e.g. { populate: { seo: { populate: '*' } } }. */
export function toQuery(query: Query, prefix = ''): string {
  return Object.entries(query)
    .flatMap(([key, value]) => {
      const name = prefix ? `${prefix}[${key}]` : key;
      if (Array.isArray(value)) {
        return value.map((item, i) => (typeof item === 'object' ? toQuery(item, `${name}[${i}]`) : `${name}[${i}]=${encodeURIComponent(item)}`));
      }
      if (typeof value === 'object') return [toQuery(value, name)];
      return [`${name}=${encodeURIComponent(String(value))}`];
    })
    .join('&');
}

/**
 * Cached read from Strapi's public REST API. Strapi calls /api/revalidate whenever content
 * changes, which expires entries by tag; the hourly lifetime is only a safety net.
 */
export async function cmsGet<T>(path: string, query: Query, tags: string[]): Promise<T | null> {
  'use cache';
  cacheTag('cms', ...tags);
  cacheLife('hours');
  try {
    const qs = toQuery(query);
    const res = await fetch(`${STRAPI_URL}/api${path}${qs ? `?${qs}` : ''}`, { signal: AbortSignal.timeout(8000) });
    if (!res.ok) throw new Error(`Strapi ${res.status} ${path}`);
    return ((await res.json()) as { data: T }).data;
  } catch (error) {
    console.error('[cms]', (error as Error).message);
    // Don't keep an outage cached: the server retries after a minute. stale and expire must stay
    // at 5 minutes or more, or the read is excluded from the prerender and App Shell and errors.
    cacheLife({ stale: 300, revalidate: 60, expire: 3600 });
    return null;
  }
}
