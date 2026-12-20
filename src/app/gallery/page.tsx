import type { Metadata } from 'next';
import { EmptyState } from '@/components/sections/empty-state';
import { GalleryGrid } from '@/components/sections/gallery-grid';
import { PageBanner } from '@/components/sections/page-banner';
import { ButtonLink } from '@/components/ui/button';
import { Container, Section } from '@/components/ui/layout';
import { getGalleryCategories, getGalleryImages, getGalleryPage } from '@/lib/content';
import { pageMetadata } from '@/lib/metadata';
import { TOUR_HREF } from '@/lib/site';
import { mediaUrl } from '@/lib/media';

export async function generateMetadata(): Promise<Metadata> {
  const page = await getGalleryPage();
  return pageMetadata('/gallery', page?.seo, 'Gallery', page?.hero?.subtitle);
}

export default async function GalleryPage() {
  const [page, images, categories] = await Promise.all([getGalleryPage(), getGalleryImages(), getGalleryCategories()]);
  const withSrc = images.flatMap((i) => { const src = mediaUrl(i.image); return src ? [{ ...i, src }] : []; });
  return (
    <>
      <PageBanner hero={page?.hero} fallbackTitle="Gallery" />
      <Section tone="white">
        <Container>
          {withSrc.length ? <GalleryGrid images={withSrc} categories={categories} /> : (
            <EmptyState title="Photos coming soon" body="We’re preparing photos of our classrooms and playground. In the meantime, we’d love to show you around in person."
              action={<ButtonLink href={TOUR_HREF}>Book a Tour</ButtonLink>} />
          )}
        </Container>
      </Section>
    </>
  );
}
