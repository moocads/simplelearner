import type { Metadata } from 'next';
import { WaitlistForm } from '@/components/forms/waitlist-form';
import { PageBanner } from '@/components/sections/page-banner';
import { Blocks } from '@/components/ui/blocks';
import { Container, Section } from '@/components/ui/layout';
import { getPrograms, getWaitlistPage } from '@/lib/content';
import { pageMetadata } from '@/lib/metadata';

const FALLBACK = [
  { value: 'infant', label: 'Infant Care' },
  { value: 'toddler', label: 'Toddler Care' },
  { value: 'preschool', label: 'Preschool Program' },
];

export async function generateMetadata(): Promise<Metadata> {
  const page = await getWaitlistPage();
  return pageMetadata('/waitlist', page?.seo, 'Join the Waiting List', page?.hero?.subtitle);
}

export default async function WaitlistPage() {
  const [page, programs] = await Promise.all([getWaitlistPage(), getPrograms()]);
  const options = programs.length
    ? programs.map((p) => ({ value: p.waitlistKey, label: p.ageRangeVerified && p.ageRange ? `${p.name} (${p.ageRange})` : p.name }))
    : FALLBACK;
  return (
    <>
      <PageBanner hero={page?.hero} fallbackTitle="Join Our Waiting List" />
      <Section tone="white" className="pt-12 md:pt-16">
        <Container className="max-w-[900px]">
          {page?.intro?.body?.length ? <Blocks content={page.intro.body} className="mb-10 text-[18px]" /> : null}
          <div className="rounded-panel bg-cream p-6 md:p-10">
            <WaitlistForm programs={options} privacyNotice={page?.privacyNotice ?? null} />
          </div>
        </Container>
      </Section>
    </>
  );
}
