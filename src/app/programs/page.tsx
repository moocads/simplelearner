import type { Metadata } from 'next';
import Image from 'next/image';
import { Check } from 'lucide-react';
import { CtaPanel } from '@/components/sections/cta-panel';
import { ImageTextSection } from '@/components/sections/image-text';
import { PageBanner } from '@/components/sections/page-banner';
import { ButtonLink } from '@/components/ui/button';
import { Container, Section, SectionHeading } from '@/components/ui/layout';
import { BRAND } from '@/lib/brand';
import { getPrograms, getProgramsPage } from '@/lib/content';
import { pageMetadata } from '@/lib/metadata';
import type { Program } from '@/lib/types';
import { cn } from '@/lib/utils';

export async function generateMetadata(): Promise<Metadata> {
  const page = await getProgramsPage();
  return pageMetadata('/programs', page?.seo, 'Programs', page?.hero?.subtitle);
}

const PROGRAM_PHOTOS: Record<Program['waitlistKey'], { src: string; alt: string }> = {
  infant: { src: '', alt: '' },
  toddler: { src: '', alt: '' },
  preschool: { src: '', alt: '' },
};

function ProgramSection({ program, index }: { program: Program; index: number }) {
  const c = BRAND[program.color];
  const reverse = index % 2 === 1;
  const photo = PROGRAM_PHOTOS[program.waitlistKey];
  return (
    <article id={program.slug} className="grid scroll-mt-28 items-center gap-12 lg:grid-cols-2 lg:gap-16">
      <div className={cn('relative', reverse && 'lg:order-2')}>
        <div className={cn('relative aspect-[4/3] overflow-hidden rounded-[999px_999px_32px_32px]', !photo.src && c.tint)}>
          {photo.src ? <Image src={photo.src} alt={photo.alt} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" /> : null}
        </div>
        <span aria-hidden className={cn('absolute -bottom-3 size-14 rounded-2xl', c.solid, reverse ? '-left-3 rotate-6' : '-right-3 -rotate-6')} />
      </div>
      <div>
        {program.ageRangeVerified && program.ageRange && <span className={cn('inline-block rounded-full px-4 py-2 text-[13px] font-black text-white', c.deepBg)}>{program.ageRange}</span>}
        <h2 className="mt-4 text-[40px] leading-[1.08] md:text-[48px]">{program.name}</h2>
        {program.description && <p className="mt-4 text-[18px]">{program.description}</p>}
        <div className="mt-8 grid gap-8 sm:grid-cols-2">
          {[['Learning objectives', program.objectives], ['Activities', program.activities]].map(([label, items]) =>
            (items as Program['objectives']).length ? (
              <div key={label as string}>
                <h3 className="font-sans text-[17px] font-black text-ink">{label as string}</h3>
                <ul className="mt-3 space-y-2.5">
                  {(items as Program['objectives']).map((it) => (
                    <li key={it.id} className="flex gap-2.5">
                      <span className={cn('mt-0.5 grid size-6 shrink-0 place-items-center rounded-lg', c.soft, c.text)}><Check aria-hidden className="size-4" strokeWidth={3} /></span>
                      {it.text}
                    </li>
                  ))}
                </ul>
              </div>
            ) : null,
          )}
        </div>
        <ButtonLink href="/waitlist" variant="link" className="mt-9">Join the waiting list</ButtonLink>
      </div>
    </article>
  );
}

export default async function ProgramsPage() {
  const [page, programs] = await Promise.all([getProgramsPage(), getPrograms()]);
  return (
    <>
      <PageBanner hero={page?.hero} fallbackTitle="Our Programs">
        {programs.map((p) => (
          <a key={p.slug} href={`#${p.slug}`} className={cn('rounded-full px-5 py-2.5 font-black text-ink transition hover:-translate-y-0.5', BRAND[p.color].soft)}>{p.name}</a>
        ))}
      </PageBanner>
      <Section tone="white">
        <Container>
          <SectionHeading eyebrow={page?.overview?.eyebrow} title={page?.overview?.title} intro={page?.overview?.intro} align="center" eyebrowClassName="text-magenta" className="mb-20" />
          <div className="space-y-28">{programs.map((p, i) => <ProgramSection key={p.documentId} program={p} index={i} />)}</div>
        </Container>
      </Section>
      <ImageTextSection data={page?.environment} src="" alt="" tone="cream" eyebrowClassName="text-green-deep" placeholder="bg-green-soft" />
      <CtaPanel cta={page?.cta} sectionClassName="bg-cream" />
    </>
  );
}
