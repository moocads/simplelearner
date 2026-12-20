import Image from 'next/image';
import Link from 'next/link';
import { CalendarDays, MapPin } from 'lucide-react';
import { formatDate, formatEventDate } from '@/lib/format';
import { mediaUrl } from '@/lib/media';
import type { Article, EventItem } from '@/lib/types';
import { cn } from '@/lib/utils';

export function ArticleCard({ article, className }: { article: Article; className?: string }) {
  const src = mediaUrl(article.cover);
  return (
    <Link href={`/blog/${article.slug}`} className={cn('group flex h-full flex-col', className)}>
      <div className={cn('relative aspect-[16/10] overflow-hidden rounded-card', !src && 'bg-green-soft')}>
        {src ? <Image src={src} alt={article.cover?.alternativeText ?? ''} fill sizes="(min-width: 1024px) 380px, 100vw" className="object-cover" /> : null}
      </div>
      <p className="mt-5 text-sm font-black text-muted">
        {article.category && <span className="text-magenta-ink">{article.category.name} · </span>}
        {formatDate(article.publishedAt)}
      </p>
      <h3 className="mt-1.5 text-[26px] leading-tight group-hover:text-magenta">{article.title}</h3>
      {article.excerpt && <p className="mt-2 line-clamp-3">{article.excerpt}</p>}
    </Link>
  );
}

export function EventCard({ event, past }: { event: EventItem; past?: boolean }) {
  const src = event.cover?.url?.startsWith('/') ? event.cover.url : null;
  return (
    <Link href={`/events/${event.slug}`} className={cn('group grid gap-5 rounded-card bg-white p-5 ring-1 ring-line transition hover:ring-2 hover:ring-magenta sm:grid-cols-[auto_1fr]', past && 'opacity-80')}>
      <div className="relative grid size-28 place-items-center overflow-hidden rounded-3xl bg-yellow-soft text-center">
        {src ? (
          <Image src={src} alt={event.cover?.alternativeText ?? ''} fill sizes="112px" className="object-cover" />
        ) : (
          <span className="leading-none text-ink">
            <span className="block text-sm font-black uppercase tracking-widest text-yellow-deep">{formatDate(event.startDate, { month: 'short' })}</span>
            <span className="mt-1 block font-display text-[40px]">{formatDate(event.startDate, { day: 'numeric' })}</span>
          </span>
        )}
      </div>
      <div className="self-center">
        <h3 className="text-[24px] leading-tight group-hover:text-magenta">{event.title}</h3>
        <p className="mt-2 flex items-center gap-1.5 text-[15px] font-bold"><CalendarDays aria-hidden className="size-4 text-magenta" />{formatEventDate(event.startDate, event.endDate)}</p>
        {event.location && <p className="mt-1 flex items-center gap-1.5 text-[15px]"><MapPin aria-hidden className="size-4 text-magenta" />{event.location}</p>}
        {event.summary && <p className="mt-2">{event.summary}</p>}
      </div>
    </Link>
  );
}
