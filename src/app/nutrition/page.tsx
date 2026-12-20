import type { Metadata } from 'next';
import { Download } from 'lucide-react';
import { FeatureCards } from '@/components/sections/features';
import { ImageTextSection } from '@/components/sections/image-text';
import { PageBanner } from '@/components/sections/page-banner';
import { Blocks } from '@/components/ui/blocks';
import { Container, Section, SectionHeading } from '@/components/ui/layout';
import { getMenus, getNutritionPage } from '@/lib/content';
import { formatDate } from '@/lib/format';
import { pageMetadata } from '@/lib/metadata';
import { mediaUrl } from '@/lib/media';

export async function generateMetadata(): Promise<Metadata> {
  const page = await getNutritionPage();
  return pageMetadata('/nutrition', page?.seo, 'Nutrition', page?.hero?.subtitle);
}

export default async function NutritionPage() {
  const [page, menus] = await Promise.all([getNutritionPage(), getMenus()]);
  const menu = menus[0];
  return (
    <>
      <PageBanner hero={page?.hero} fallbackTitle="Nutrition" eyebrowClassName="text-yellow-deep" />
      <ImageTextSection data={page?.philosophy} src="" alt="" eyebrowClassName="text-yellow-deep" placeholder="bg-yellow-soft" />
      {page?.freshMeals?.length ? (
        <section className="rounded-t-section bg-yellow-soft py-20 md:py-[104px]">
          <Container>
            <SectionHeading eyebrow={page.freshMealsHeading?.eyebrow} title={page.freshMealsHeading?.title} eyebrowClassName="text-yellow-deep" className="mb-12" />
            <FeatureCards items={page.freshMeals.map((m) => ({ ...m, color: 'yellow' as const }))} />
            {page.mealSchedule?.length ? (
              <div className="mt-16">
                <SectionHeading eyebrow={page.scheduleHeading?.eyebrow} title={page.scheduleHeading?.title} size="md" eyebrowClassName="text-yellow-deep" className="mb-8" />
                <ol className="divide-y divide-line rounded-card bg-white px-6">
                  {page.mealSchedule.map((m) => (
                    <li key={m.id} className="grid gap-1 py-5 sm:grid-cols-[140px_1fr]"><span className="font-black text-yellow-deep">{m.time}</span><span><strong className="text-ink">{m.activity}</strong>{m.details && <span className="block">{m.details}</span>}</span></li>
                  ))}
                </ol>
              </div>
            ) : null}
          </Container>
        </section>
      ) : null}
      <ImageTextSection data={page?.allergies} src="" alt="" eyebrowClassName="text-coral-deep" placeholder="bg-coral-soft" />
      {menu && (
        <Section>
          <Container className="max-w-[900px]">
            <SectionHeading eyebrow={page?.menuHeading?.eyebrow} title={page?.menuHeading?.title ?? 'Current Menu'} className="mb-8" />
            <div className="rounded-card bg-white p-8 ring-1 ring-line">
              <h3 className="text-[28px]">{menu.title}</h3>
              {(menu.startDate || menu.endDate) && <p className="mt-1 font-bold text-muted">{formatDate(menu.startDate)}{menu.endDate && ` – ${formatDate(menu.endDate)}`}</p>}
              {menu.description && <p className="mt-4">{menu.description}</p>}
              <Blocks content={menu.body} className="mt-6" />
              {menu.document && (
                <a href={mediaUrl(menu.document) ?? '#'} target="_blank" rel="noopener noreferrer" className="mt-8 inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3.5 font-black text-white hover:bg-plum hover:text-white">
                  <Download aria-hidden className="size-5" /> Download menu
                </a>
              )}
            </div>
          </Container>
        </Section>
      )}
    </>
  );
}
