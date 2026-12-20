import type { Media } from './types';

export const STRAPI_URL = process.env.STRAPI_URL ?? 'http://127.0.0.1:1337';

export function mediaUrl(media: Media | null | undefined): string | null {
  if (!media?.url) return null;
  if (media.url.startsWith('http') || media.url.startsWith('/images/') || media.url.startsWith('/simple-learner')) return media.url;
  return `${STRAPI_URL}${media.url}`;
}
