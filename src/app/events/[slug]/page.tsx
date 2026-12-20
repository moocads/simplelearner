import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { CalendarDays, MapPin } from 'lucide-react';
import { Blocks } from '@/components/ui/blocks';
import { Container, Eyebrow, Prose } from '@/components/ui/layout';
import { getEvent, getEvents } from '@/lib/content';
import { formatEventDate } from '@/lib/format';
import { pageMetadata } from '@/lib/metadata';
import { SITE_URL } from '@/lib/site';

export async function generateStaticParams() {
  const { upcoming, past } = await getEvents();
  const all = [...upcoming, ...past];
  // Cache Components needs at least one sample param; the placeholder renders a 404.
  return all.length ? all.map((e) => ({ slug: e.slug })) : [{ slug: '__none__' }];
}

export async function generateMetadata({ params }: PageProps<'/events/[slug]'>): Promise<Metadata> {
  const { slug } = await params;
  const event = await getEvent(slug);
  return event ? pageMetadata(`/events/${slug}`, event.seo, event.title, event.summary) : {};
}

export default async function EventPage({ params }: PageProps<'/events/[slug]'>) {
  const { slug } = await params;
  const event = await getEvent(slug);
  if (!event) notFound();
  const coverSrc = event.cover?.url?.startsWith('/') ? event.cover.url : null;
  const gallery = (event.images ?? []).flatMap((img) => (img.url?.startsWith('/') ? [img] : []));
  const jsonLd = {
    '@context': 'https://schema.org', '@type': 'Event', name: event.title, startDate: event.startDate, endDate: event.endDate ?? undefined,
    description: event.summary ?? undefined, image: coverSrc ?? undefined, url: `${SITE_URL}/events/${slug}`,
    location: { '@type': 'Place', name: event.location ?? 'Simple Learners', address: '3905 Keele St., Unit 1 & 2, North York, ON M3J 1N6' },
  };
  return (
    <article className="py-14 md:py-20">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }} />
      <Container className="max-w-[860px]">
        <Link href="/events" className="font-black text-magenta-ink hover:underline">← All events</Link>
        <Eyebrow className="mt-8 text-green-deep">Event</Eyebrow>
        <h1 className="text-[40px] leading-[1.06] md:text-[56px]">{event.title}</h1>
        <div className="mt-6 flex flex-wrap gap-x-7 gap-y-2 font-bold text-ink">
          <p className="flex items-center gap-2"><CalendarDays aria-hidden className="size-5 text-magenta" />{formatEventDate(event.startDate, event.endDate)}</p>
          {event.location && <p className="flex items-center gap-2"><MapPin aria-hidden className="size-5 text-magenta" />{event.location}</p>}
        </div>
        {coverSrc && (
          <div className="relative mt-10 aspect-[16/9] overflow-hidden rounded-card">
            <Image src={coverSrc} alt={event.cover?.alternativeText ?? ''} fill preload sizes="(min-width: 860px) 812px, 100vw" className="object-cover" />
          </div>
        )}
        <div className="mt-10">{event.body?.length ? <Blocks content={event.body} /> : <Prose text={event.summary} />}</div>
        {gallery.length ? (
          <ul className="mt-12 grid gap-4 sm:grid-cols-2">
            {gallery.map((img, i) => (
              <li key={i} className="relative aspect-[4/3] overflow-hidden rounded-3xl">
                <Image src={img.url} alt={img.alternativeText ?? ''} fill sizes="(min-width: 640px) 400px, 100vw" className="object-cover" />
              </li>
            ))}
          </ul>
        ) : null}
      </Container>
    </article>
  );
}
