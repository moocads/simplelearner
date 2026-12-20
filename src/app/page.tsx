import type { Metadata } from 'next';
import Image from 'next/image';
import { ArticleCard, EventCard } from '@/components/sections/cards';
import { CtaPanel } from '@/components/sections/cta-panel';
import { FeatureList, FoundationCards } from '@/components/sections/features';
import { LocationSection } from '@/components/sections/location';
import { Wave } from '@/components/sections/page-banner';
import { ProgramCard } from '@/components/sections/program-card';
import { ButtonLink, CmsButton } from '@/components/ui/button';
import { Icon } from '@/components/ui/icon';
import { AccentTitle, Container, Eyebrow, Prose, Section, SectionHeading } from '@/components/ui/layout';
import { Reveal } from '@/components/ui/reveal';
import { BRAND } from '@/lib/brand';
import { getArticles, getEvents, getHomepage, getPrograms, getSiteSetting } from '@/lib/content';
import { pageMetadata } from '@/lib/metadata';
import { cn } from '@/lib/utils';

export async function generateMetadata(): Promise<Metadata> {
  const page = await getHomepage();
  return pageMetadata('/', page?.seo, 'Simple Learners');
}

const CENTRE_SLOTS = [
  { className: 'col-span-2 h-60 sm:row-span-2 sm:h-full', placeholder: 'bg-blue-soft', src: '', alt: '' },
  { className: 'col-span-2 h-44 sm:h-full', placeholder: 'bg-green-soft', src: '', alt: '' },
  { className: 'aspect-square sm:aspect-auto sm:h-full', placeholder: 'bg-magenta-soft', src: '', alt: '' },
  { className: 'aspect-square sm:aspect-auto sm:h-full', placeholder: 'bg-yellow-soft', src: '', alt: '' },
];
const NUTRITION_PHOTO = { src: '', alt: '' };

export default async function HomePage() {
  const [page, programs, settings, articles, events] = await Promise.all([getHomepage(), getPrograms(), getSiteSetting(), getArticles(), getEvents()]);
  const hero = page?.hero;
  const latestArticles = articles.slice(0, 2);
  const nextEvent = events.upcoming[0];

  return (
    <>
      {/* 02 Hero */}
      <section className="relative overflow-hidden px-0 pb-[120px] pt-12 md:pt-[72px]">
        <Container className="grid items-center gap-14 lg:grid-cols-[1fr_1.05fr]">
          <div className="relative z-10">
            {hero?.eyebrow && <Eyebrow className="mb-[18px] text-green-deep">{hero.eyebrow}</Eyebrow>}
            <h1 className="text-[52px] leading-[1.02] sm:text-[64px] lg:text-[76px]"><AccentTitle text={hero?.title ?? 'Little Moments.\n**Big** Beginnings.'} /></h1>
            {hero?.subtitle && <p className="mb-9 mt-6 max-w-[480px] text-[20px]">{hero.subtitle}</p>}
            <div className="flex flex-wrap gap-3.5">
              <CmsButton data={page?.primaryCta} />
              <CmsButton data={page?.secondaryCta} />
            </div>
            {page?.heroHighlights?.length ? (
              <ul className="mt-10 flex flex-wrap gap-x-[22px] gap-y-2 text-[15px] font-bold text-ink">
                {page.heroHighlights.map((h) => (
                  <li key={h.id} className="flex items-center gap-2"><span aria-hidden className={cn('size-2.5 rounded-[3px]', BRAND[h.color].solid)} />{h.label}</li>
                ))}
              </ul>
            ) : null}
          </div>
          <div className="relative min-h-[420px] sm:min-h-[520px]">
            <div aria-hidden className="absolute inset-[20px_0_0_30px] rounded-[58%_42%_52%_48%/46%_54%_46%_54%] bg-magenta-soft" />
            <div className="absolute inset-[0_24px_30px_0] overflow-hidden rounded-[48%_52%_44%_56%/55%_45%_55%_45%]">
              <Image src="/images/hero-image.jpg" alt="A smiling child hugging a teddy bear" fill preload sizes="(min-width: 1024px) 560px, 100vw" className="object-cover" />
            </div>
            <span aria-hidden className="absolute right-1.5 top-[18px] size-16 -rotate-[8deg] rounded-2xl bg-yellow [--r:-8deg] motion-safe:animate-bob" />
            <span aria-hidden className="absolute -left-3.5 bottom-[70px] size-[46px] rotate-[10deg] rounded-xl bg-blue [--r:10deg] [animation-delay:.8s] motion-safe:animate-bob" />
            {page?.heroBadgeTitle && (
              <div className="absolute bottom-0 right-4 flex items-center gap-3.5 rounded-[20px] bg-white px-5 py-4 shadow-pop sm:right-10">
                <span className="grid size-[46px] shrink-0 place-items-center rounded-xl bg-green-soft text-green-deep"><Icon name="heart" className="size-6" /></span>
                <span className="leading-tight"><strong className="block text-[15px] text-ink">{page.heroBadgeTitle}</strong><span className="text-sm">{page.heroBadgeText}</span></span>
              </div>
            )}
          </div>
        </Container>
        <Wave />
      </section>

      {/* 03 Introduction */}
      {page?.intro && (
        <Section tone="white" className="pt-12 md:pt-24">
          <Container className="grid items-center gap-[72px] lg:grid-cols-2">
            <Reveal className="relative h-[400px] sm:h-[480px]">
              <div className="absolute left-0 top-0 h-[320px] w-[62%] overflow-hidden rounded-card sm:h-[400px]">
                <Image src="/images/simple-learner-store-front.jpg" alt="" fill sizes="(min-width: 1024px) 360px, 60vw" className="object-cover" />
              </div>
              <div className="absolute bottom-0 right-0 h-[240px] w-1/2 overflow-hidden rounded-card border-8 border-white sm:h-[300px]">
                <Image src="" alt="" fill sizes="(min-width: 1024px) 300px, 50vw" className="object-cover" />
              </div>
              {page.introBadge && <span className="absolute bottom-[30px] left-8 -rotate-[4deg] rounded-xl bg-yellow px-4 py-2.5 text-sm font-black text-ink">{page.introBadge}</span>}
            </Reveal>
            <div>
              <SectionHeading eyebrow={page.intro.eyebrow} title={page.intro.title} eyebrowClassName="text-purple" />
              <Prose text={page.intro.body} className="mb-8 mt-6" />
              <CmsButton data={page.intro.cta} />
            </div>
          </Container>
        </Section>
      )}

      {/* 04 Programs */}
      {programs.length > 0 && (
        <Section>
          <Container>
            <SectionHeading eyebrow={page?.programsHeading?.eyebrow} title={page?.programsHeading?.title} intro={page?.programsHeading?.intro} align="center" className="mb-14" />
            <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
              {programs.map((p, i) => <Reveal key={p.documentId} delay={i * 0.08}><ProgramCard program={p} /></Reveal>)}
            </div>
          </Container>
        </Section>
      )}

      {/* 05 Why Simple Learners */}
      {page?.whyItems?.length ? (
        <Section tone="white">
          <Container className="grid gap-16 lg:grid-cols-[1fr_2fr]">
            <SectionHeading eyebrow={page.whyHeading?.eyebrow} title={page.whyHeading?.title} intro={page.whyHeading?.intro} eyebrowClassName="text-blue-deep" size="md" />
            <FeatureList items={page.whyItems} />
          </Container>
        </Section>
      ) : null}

      {/* 06 Approach to learning */}
      {page?.approachItems?.length ? (
        <Section tone="plum">
          <Container>
            <div className="mb-[52px] grid items-end gap-8 lg:grid-cols-[1.4fr_1fr]">
              <SectionHeading eyebrow={page.approachHeading?.eyebrow} title={page.approachHeading?.title} eyebrowClassName="text-yellow" light />
              {page.approachHeading?.intro && <p className="text-plum-text">{page.approachHeading.intro}</p>}
            </div>
            <FoundationCards items={page.approachItems} />
          </Container>
        </Section>
      ) : null}

      {/* 07 Explore our centre */}
      <Section>
        <Container>
          <div className="mb-11 flex flex-wrap items-end justify-between gap-6">
            <SectionHeading eyebrow={page?.centreHeading?.eyebrow} title={page?.centreHeading?.title} eyebrowClassName="text-green-deep" />
            <CmsButton data={page?.centreCta} size="md" />
          </div>
          <div className="grid grid-cols-2 gap-3 sm:auto-rows-[220px] sm:grid-cols-4 sm:gap-5">
            {CENTRE_SLOTS.map((slot, i) => (
              <div key={i} className={cn('relative overflow-hidden rounded-card', !slot.src && slot.placeholder, slot.className)}>
                {slot.src ? <Image src={slot.src} alt={slot.alt} fill sizes="(min-width: 640px) 50vw, 100vw" className="object-cover" /> : null}
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* 08 Nutrition */}
      <section className="rounded-t-section bg-yellow-soft px-0 py-20 md:py-[104px]">
        <Container className="grid items-center gap-16 lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow={page?.nutritionHeading?.eyebrow} title={page?.nutritionHeading?.title} eyebrowClassName="text-yellow-deep" />
            {page?.nutritionHeading?.intro && <p className="mb-7 mt-[22px]">{page.nutritionHeading.intro}</p>}
            {page?.nutritionMeals?.length ? (
              <ul className="mb-8 flex flex-wrap gap-3">
                {page.nutritionMeals.map((m) => <li key={m.id} className="rounded-full bg-white px-[18px] py-2.5 text-[15px] font-black text-ink">{m.label}</li>)}
              </ul>
            ) : null}
            {page?.nutritionCta && <ButtonLink href={page.nutritionCta.href} variant="link" className="border-ink">{page.nutritionCta.label}</ButtonLink>}
          </div>
          <Reveal className="relative">
            <div className={cn('relative aspect-[5/4] w-full overflow-hidden rounded-[50%_50%_46%_54%/54%_46%_54%_46%]', !NUTRITION_PHOTO.src && 'bg-yellow-tint')}>
              {NUTRITION_PHOTO.src ? <Image src={NUTRITION_PHOTO.src} alt={NUTRITION_PHOTO.alt} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" /> : null}
            </div>
            <span aria-hidden className="absolute -left-2.5 top-[6%] size-[54px] rotate-[8deg] rounded-[14px] bg-green [--r:8deg] motion-safe:animate-bob" />
          </Reveal>
        </Container>
      </section>

      {/* 09 Latest updates — only when there is published content */}
      {(latestArticles.length > 0 || nextEvent) && (
        <section className="bg-yellow-soft px-0 pb-20">
          <Container>
            <SectionHeading eyebrow={page?.updatesHeading?.eyebrow} title={page?.updatesHeading?.title} eyebrowClassName="text-yellow-deep" size="md" className="mb-10" />
            <div className="grid gap-8 lg:grid-cols-3">
              {nextEvent && <div className="lg:col-span-1"><EventCard event={nextEvent} /></div>}
              {latestArticles.map((a) => <ArticleCard key={a.documentId} article={a} />)}
            </div>
          </Container>
        </section>
      )}

      {/* 10 Book a tour */}
      <CtaPanel cta={page?.tourCta} sectionClassName="bg-yellow-soft" />

      {/* 11 Location & contact */}
      <LocationSection settings={settings} heading={page?.locationHeading} />
    </>
  );
}
