import { Clock, MapPin, Phone } from 'lucide-react';
import { ButtonLink } from '@/components/ui/button';
import { Container, Section, SectionHeading } from '@/components/ui/layout';
import { lines, telHref } from '@/lib/format';
import type { SectionHeading as Heading, SiteSetting } from '@/lib/types';

/** Address, hours, contact and map (homepage section 11, also used on Contact). */
export function LocationSection({ settings, heading, tone = 'white' }: { settings: SiteSetting | null; heading?: Heading; tone?: 'white' | 'cream' }) {
  const c = settings?.contact;
  if (!c) return null;
  return (
    <Section tone={tone}>
      <Container className="grid items-stretch gap-14 lg:grid-cols-[1fr_1.3fr]">
        <div>
          <SectionHeading eyebrow={heading?.eyebrow ?? 'Find Us'} title={heading?.title ?? 'Visit Our Centre'} size="md" />
          <dl className="mt-8 space-y-[22px]">
            {c.address && (
              <div className="flex gap-4">
                <dt className="grid size-12 shrink-0 place-items-center rounded-[14px] bg-magenta-soft text-magenta-ink"><MapPin aria-label="Address" className="size-[22px]" /></dt>
                <dd><strong className="text-ink">Address</strong>{lines(c.address).map((l, i) => <span key={i} className="block">{l}</span>)}</dd>
              </div>
            )}
            {c.hours && (
              <div className="flex gap-4">
                <dt className="grid size-12 shrink-0 place-items-center rounded-[14px] bg-green-soft text-green-deep"><Clock aria-label="Hours" className="size-[22px]" /></dt>
                <dd><strong className="block text-ink">Hours</strong>{c.hours}</dd>
              </div>
            )}
            {(c.phone || c.email) && (
              <div className="flex gap-4">
                <dt className="grid size-12 shrink-0 place-items-center rounded-[14px] bg-blue-soft text-blue-deep"><Phone aria-label="Contact" className="size-[22px]" /></dt>
                <dd>
                  <strong className="block text-ink">Contact</strong>
                  {c.phone && <a href={telHref(c.phone)} data-track="phone_click" className="underline-offset-4 hover:underline">{c.phone}</a>}
                  {c.phone && c.email && ' · '}
                  {c.email && <a href={`mailto:${c.email}`} data-track="email_click" className="underline-offset-4 hover:underline">{c.email}</a>}
                </dd>
              </div>
            )}
          </dl>
          {c.directionsUrl && <ButtonLink href={c.directionsUrl} variant="dark" className="mt-8" target="_blank" rel="noopener noreferrer">Get Directions</ButtonLink>}
        </div>
        {c.mapEmbedUrl ? (
          <iframe
            title={`Map showing ${settings?.siteName ?? 'Simple Learners'}`}
            src={c.mapEmbedUrl}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="min-h-[300px] w-full rounded-card lg:min-h-[420px] border-0 bg-map"
          />
        ) : <div className="min-h-[300px] rounded-card bg-map lg:min-h-[420px]" />}
      </Container>
    </Section>
  );
}
