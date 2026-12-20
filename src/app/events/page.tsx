import type { Metadata } from 'next';
import { EventCard } from '@/components/sections/cards';
import { EmptyState } from '@/components/sections/empty-state';
import { PageBanner } from '@/components/sections/page-banner';
import { ButtonLink } from '@/components/ui/button';
import { Container, Section, SectionHeading } from '@/components/ui/layout';
import { getEvents, getEventsPage, getSiteSetting } from '@/lib/content';
import { pageMetadata } from '@/lib/metadata';

export async function generateMetadata(): Promise<Metadata> {
  const page = await getEventsPage();
  return pageMetadata('/events', page?.seo, 'Events', page?.hero?.subtitle);
}

export default async function EventsPage() {
  const [page, { upcoming, past }, settings] = await Promise.all([getEventsPage(), getEvents(), getSiteSetting()]);
  return (
    <>
      <PageBanner hero={page?.hero} fallbackTitle="Events" />
      <Section tone="white">
        <Container className="max-w-[960px] space-y-16">
          <div>
            <SectionHeading eyebrow="Coming Up" title="Upcoming Events" size="md" className="mb-8" />
            {upcoming.length ? <ul className="space-y-4">{upcoming.map((e) => <li key={e.documentId}><EventCard event={e} /></li>)}</ul> : (
              <EmptyState title="No upcoming events right now" body="New events will be posted here. Follow us on Instagram for the latest from the centre."
                action={settings?.instagramUrl ? <ButtonLink href={settings.instagramUrl} variant="outline" target="_blank" rel="noopener noreferrer">Follow on Instagram</ButtonLink> : undefined} />
            )}
          </div>
          {past.length > 0 && (
            <div>
              <SectionHeading eyebrow="Looking Back" title="Past Events" size="md" eyebrowClassName="text-purple" className="mb-8" />
              <ul className="space-y-4">{past.slice(0, 12).map((e) => <li key={e.documentId}><EventCard event={e} past /></li>)}</ul>
            </div>
          )}
        </Container>
      </Section>
    </>
  );
}
