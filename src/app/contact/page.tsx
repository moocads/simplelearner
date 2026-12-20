import type { Metadata } from 'next';
import { Suspense } from 'react';
import { ContactForm, SUBJECT_TO_TYPE } from '@/components/forms/contact-form';
import { LocationSection } from '@/components/sections/location';
import { PageBanner } from '@/components/sections/page-banner';
import { Container, Section, SectionHeading } from '@/components/ui/layout';
import { getContactPage, getSiteSetting } from '@/lib/content';
import { pageMetadata } from '@/lib/metadata';

export async function generateMetadata(): Promise<Metadata> {
  const page = await getContactPage();
  return pageMetadata('/contact', page?.seo, 'Contact', page?.hero?.subtitle);
}

async function ContactFormForSubject({ searchParams }: { searchParams: PageProps<'/contact'>['searchParams'] }) {
  const { subject } = await searchParams;
  const preset = SUBJECT_TO_TYPE[typeof subject === 'string' ? subject : ''] ?? 'general';
  return <ContactForm key={preset} preset={preset} />;
}

export default async function ContactPage({ searchParams }: PageProps<'/contact'>) {
  const [page, settings] = await Promise.all([getContactPage(), getSiteSetting()]);
  return (
    <>
      <PageBanner hero={page?.hero} fallbackTitle="Contact Us" />
      <Section tone="white">
        <Container className="max-w-[900px]">
          <SectionHeading eyebrow={page?.formHeading?.eyebrow} title={page?.formHeading?.title} intro={page?.formHeading?.intro} className="mb-10" />
          <div className="rounded-panel bg-cream p-6 md:p-10">
            {/* ?subject=book-a-tour pre-selects the inquiry type */}
            <Suspense fallback={<ContactForm />}>
              <ContactFormForSubject searchParams={searchParams} />
            </Suspense>
          </div>
        </Container>
      </Section>
      <LocationSection settings={settings} tone="cream" />
    </>
  );
}
