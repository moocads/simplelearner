import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import { Analytics } from '@/components/site/analytics';
import { SiteFooter } from '@/components/site/site-footer';
import { SiteHeader } from '@/components/site/site-header';
import { StructuredData } from '@/components/site/structured-data';
import { getSiteSetting } from '@/lib/content';
import { SITE_URL } from '@/lib/site';
import { mediaUrl } from '@/lib/media';
import './globals.css';

const caprasimo = localFont({
  src: '../../node_modules/@fontsource/caprasimo/files/caprasimo-latin-400-normal.woff2',
  variable: '--font-caprasimo',
  weight: '400',
  display: 'swap',
});

const lato = localFont({
  src: [
    { path: '../../node_modules/@fontsource/lato/files/lato-latin-400-normal.woff2', weight: '400', style: 'normal' },
    { path: '../../node_modules/@fontsource/lato/files/lato-latin-700-normal.woff2', weight: '700', style: 'normal' },
    { path: '../../node_modules/@fontsource/lato/files/lato-latin-900-normal.woff2', weight: '900', style: 'normal' },
  ],
  variable: '--font-lato',
  display: 'swap',
});

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSiteSetting();
  const seo = settings?.defaultSeo;
  const image = mediaUrl(seo?.shareImage);
  const name = settings?.siteName ?? 'Simple Learners';
  return {
    metadataBase: new URL(SITE_URL),
    title: { default: seo?.metaTitle ?? name, template: `%s | ${name}` },
    description: seo?.metaDescription ?? undefined,
    openGraph: { siteName: name, type: 'website', locale: 'en_CA', ...(image ? { images: [image] } : {}) },
  };
}

export const viewport: Viewport = { themeColor: '#FFF9F2' };

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="en-CA" className={`${caprasimo.variable} ${lato.variable}`}>
      <body className="flex min-h-dvh flex-col">
        <a href="#main" className="sr-only z-[60] rounded-full bg-white px-5 py-3 font-black text-ink focus:not-sr-only focus:fixed focus:left-4 focus:top-4">
          Skip to content
        </a>
        <SiteHeader />
        <main id="main" className="flex-1">{children}</main>
        <SiteFooter />
        <StructuredData />
        <Analytics />
      </body>
    </html>
  );
}
