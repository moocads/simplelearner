import type { Metadata } from 'next';
import { CtaPanel } from '@/components/sections/cta-panel';
import { FoundationCards } from '@/components/sections/features';
import { ImageTextSection } from '@/components/sections/image-text';
import { PageBanner } from '@/components/sections/page-banner';
import { Container, Section, SectionHeading } from '@/components/ui/layout';
import { getAboutPage } from '@/lib/content';
import { pageMetadata } from '@/lib/metadata';

export async function generateMetadata(): Promise<Metadata> {
  const page = await getAboutPage();
  return pageMetadata('/about', page?.seo, 'About Us', page?.hero?.subtitle);
}

export default async function AboutPage() {
  const page = await getAboutPage();
  return (
    <>
      <PageBanner hero={page?.hero} fallbackTitle="About Us" />
      <ImageTextSection data={page?.whoWeAre} src="/images/about-page-a-home-away-from-home.jpg" alt="" eyebrowClassName="text-purple" />
      {(page?.mission || page?.vision) && (
        <Section>
          <Container className="grid gap-6 md:grid-cols-2">
            {page.mission && (
              <div className="rounded-card bg-magenta p-9 text-white md:p-11">
                <p className="eyebrow text-magenta-soft">Our Mission</p>
                <p className="mt-5 text-[19px] leading-relaxed">{page.mission}</p>
              </div>
            )}
            {page.vision && (
              <div className="rounded-card bg-green-soft p-9 md:p-11">
                <p className="eyebrow text-green-deep">Our Vision</p>
                <p className="mt-5 text-[19px] leading-relaxed text-ink">{page.vision}</p>
              </div>
            )}
          </Container>
        </Section>
      )}
      <ImageTextSection data={page?.philosophy} src="/images/learning-through-play-simple-learner.jpg" alt="" eyebrowClassName="text-blue-deep" placeholder="bg-yellow-soft" />
      {page?.foundations?.length ? (
        <Section tone="plum">
          <Container>
            <SectionHeading eyebrow={page.foundationsHeading?.eyebrow} title={page.foundationsHeading?.title} intro={page.foundationsHeading?.intro} eyebrowClassName="text-yellow" light className="mb-[52px] max-w-[720px]" />
            <FoundationCards items={page.foundations} />
          </Container>
        </Section>
      ) : null}
      <ImageTextSection data={page?.educators} src="/images/learning-through-play-simple-learner.jpg" alt="" tone="cream" eyebrowClassName="text-green-deep" placeholder="bg-green-soft" />
      <CtaPanel cta={page?.cta} sectionClassName="bg-cream" />
    </>
  );
}
