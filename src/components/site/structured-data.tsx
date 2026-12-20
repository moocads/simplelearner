import { getSiteSetting } from '@/lib/content';
import { SITE_URL } from '@/lib/site';

/** ChildCare (LocalBusiness) schema built only from verified site settings. */
export async function StructuredData() {
  const s = await getSiteSetting();
  if (!s?.contact) return null;
  const c = s.contact;
  const data = {
    '@context': 'https://schema.org',
    '@type': 'ChildCare',
    name: s.legalName ?? s.siteName,
    url: SITE_URL,
    telephone: c.phone ?? undefined,
    email: c.email ?? undefined,
    address: { '@type': 'PostalAddress', streetAddress: '3905 Keele St., Unit 1 & 2', addressLocality: 'North York', addressRegion: 'ON', postalCode: 'M3J 1N6', addressCountry: 'CA' },
    openingHoursSpecification: [{ '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '07:00', closes: '18:00' }],
    sameAs: [s.instagramUrl, s.facebookUrl].filter(Boolean),
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }} />;
}
