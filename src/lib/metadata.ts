import type { Metadata } from 'next';
import { mediaUrl } from './media';
import type { Seo } from './types';

/** Page metadata with a canonical URL (metadataBase is set in the root layout). */
export function pageMetadata(path: string, seo: Seo | undefined, fallbackTitle: string, fallbackDescription?: string | null): Metadata {
  const image = mediaUrl(seo?.shareImage);
  const description = seo?.metaDescription ?? fallbackDescription ?? undefined;
  return {
    title: seo?.metaTitle ? { absolute: seo.metaTitle } : fallbackTitle,
    description,
    alternates: { canonical: path },
    robots: seo?.noIndex ? { index: false, follow: true } : undefined,
    openGraph: { title: seo?.metaTitle ?? fallbackTitle, description, url: path, ...(image ? { images: [image] } : {}) },
  };
}
