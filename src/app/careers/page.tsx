import type { Metadata } from 'next';
import { CareerForm } from '@/components/forms/career-form';
import { ImageTextSection } from '@/components/sections/image-text';
import { PageBanner } from '@/components/sections/page-banner';
import { Blocks } from '@/components/ui/blocks';
import { Container, Section, SectionHeading } from '@/components/ui/layout';
import { getCareersPage, getJobOpenings } from '@/lib/content';
import { EMPLOYMENT_LABEL } from '@/lib/format';
import { pageMetadata } from '@/lib/metadata';

export async function generateMetadata(): Promise<Metadata> {
  const page = await getCareersPage();
  return pageMetadata('/careers', page?.seo, 'Careers', page?.hero?.subtitle);
}

export default async function CareersPage() {
  const [page, jobs] = await Promise.all([getCareersPage(), getJobOpenings()]);
  return (
    <>
      <PageBanner hero={page?.hero} fallbackTitle="Careers" />
      <ImageTextSection data={page?.intro} src="" alt="" eyebrowClassName="text-purple" placeholder="bg-purple-soft" />
      <Section>
        <Container className="max-w-[900px]">
          <SectionHeading eyebrow={page?.openingsHeading?.eyebrow} title={page?.openingsHeading?.title ?? 'Current Openings'} className="mb-8" />
          {jobs.length ? (
            <ul className="space-y-4">
              {jobs.map((job) => (
                <li key={job.documentId}>
                  <details className="group rounded-card bg-white p-7 ring-1 ring-line open:ring-2 open:ring-magenta">
                    <summary className="flex cursor-pointer list-none flex-wrap items-center justify-between gap-3">
                      <span><span className="block font-display text-[26px] text-ink">{job.title}</span>{job.summary && <span className="mt-1 block">{job.summary}</span>}</span>
                      <span className="rounded-full bg-green-soft px-4 py-1.5 text-sm font-black text-green-deep">{EMPLOYMENT_LABEL[job.employmentType]}</span>
                    </summary>
                    <Blocks content={job.description} className="mt-6 border-t border-line pt-6" />
                  </details>
                </li>
              ))}
            </ul>
          ) : (
            <p className="rounded-card bg-white p-7 ring-1 ring-line">{page?.noOpeningsText ?? 'There are no open positions at the moment, but we welcome general applications.'}</p>
          )}
        </Container>
      </Section>
      <Section tone="white" id="apply" className="scroll-mt-24">
        <Container className="max-w-[900px]">
          <SectionHeading eyebrow={page?.formHeading?.eyebrow} title={page?.formHeading?.title ?? 'Apply'} intro={page?.formHeading?.intro} eyebrowClassName="text-green-deep" className="mb-10" />
          <div className="rounded-panel bg-cream p-6 md:p-10"><CareerForm positions={jobs.map((j) => j.title)} /></div>
        </Container>
      </Section>
    </>
  );
}
