import type { Metadata } from 'next';
import { FileText } from 'lucide-react';
import { CtaPanel } from '@/components/sections/cta-panel';
import { FeatureCards } from '@/components/sections/features';
import { ImageTextSection } from '@/components/sections/image-text';
import { PageBanner } from '@/components/sections/page-banner';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Blocks } from '@/components/ui/blocks';
import { Container, Section, SectionHeading } from '@/components/ui/layout';
import { getFaqs, getParentsPage, getResources } from '@/lib/content';
import { pageMetadata } from '@/lib/metadata';
import { mediaUrl } from '@/lib/media';

export async function generateMetadata(): Promise<Metadata> {
  const page = await getParentsPage();
  return pageMetadata('/parents', page?.seo, 'Parent Resources', page?.hero?.subtitle);
}

/** Sections without client-approved content (routine, FAQ, documents) stay hidden until added in Strapi. */
export default async function ParentsPage() {
  const [page, faqs, resources] = await Promise.all([getParentsPage(), getFaqs(), getResources()]);
  return (
    <>
      <PageBanner hero={page?.hero} fallbackTitle="Parent Resources" />
      <ImageTextSection data={page?.welcome} src="/images/parents-page-img-01.jpg" alt="A family smiling together at a kitchen table" eyebrowClassName="text-purple" placeholder="bg-purple-soft" />
      {page?.enrollmentSteps?.length ? (
        <Section>
          <Container>
            <SectionHeading eyebrow={page.enrollmentHeading?.eyebrow} title={page.enrollmentHeading?.title} intro={page.enrollmentHeading?.intro} className="mb-12" />
            <FeatureCards items={page.enrollmentSteps} numbered />
          </Container>
        </Section>
      ) : null}
      <ImageTextSection data={page?.firstDay} src="" alt="" eyebrowClassName="text-green-deep" placeholder="bg-green-soft" />
      {page?.dailyRoutine?.length ? (
        <Section tone="white">
          <Container className="max-w-[900px]">
            <SectionHeading eyebrow={page.routineHeading?.eyebrow} title={page.routineHeading?.title} eyebrowClassName="text-blue-deep" className="mb-10" />
            <ol className="divide-y divide-line rounded-card bg-cream px-6">
              {page.dailyRoutine.map((r) => (
                <li key={r.id} className="grid gap-1 py-5 sm:grid-cols-[140px_1fr]">
                  <span className="font-black text-magenta-ink">{r.time}</span>
                  <span><strong className="text-ink">{r.activity}</strong>{r.details && <span className="block">{r.details}</span>}</span>
                </li>
              ))}
            </ol>
          </Container>
        </Section>
      ) : null}
      {page?.familyResources?.body?.length ? (
        <Section><Container className="max-w-[800px]"><Blocks content={page.familyResources.body} /></Container></Section>
      ) : null}
      {faqs.length > 0 && (
        <Section tone="white">
          <Container className="max-w-[900px]">
            <SectionHeading eyebrow={page?.faqHeading?.eyebrow} title={page?.faqHeading?.title} className="mb-10" />
            <Accordion type="single" collapsible className="space-y-3">
              {faqs.map((f) => (
                <AccordionItem key={f.documentId} value={f.documentId}>
                  <AccordionTrigger>{f.question}</AccordionTrigger>
                  <AccordionContent><Blocks content={f.answer} /></AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </Container>
        </Section>
      )}
      {resources.length > 0 && (
        <Section>
          <Container>
            <SectionHeading eyebrow={page?.documentsHeading?.eyebrow} title={page?.documentsHeading?.title} className="mb-10" />
            <ul className="grid gap-4 md:grid-cols-2">
              {resources.map((r) => (
                <li key={r.documentId}>
                  <a href={mediaUrl(r.file) ?? '#'} target="_blank" rel="noopener noreferrer" className="flex gap-4 rounded-3xl bg-white p-5 ring-1 ring-line hover:ring-2 hover:ring-magenta">
                    <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-magenta-soft text-magenta-ink"><FileText aria-hidden className="size-6" /></span>
                    <span><strong className="block text-ink">{r.title}</strong>{r.description && <span className="text-[15px]">{r.description}</span>}</span>
                  </a>
                </li>
              ))}
            </ul>
          </Container>
        </Section>
      )}
      <CtaPanel cta={page?.cta} sectionClassName="bg-cream pt-20" />
    </>
  );
}
