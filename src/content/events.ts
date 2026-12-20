/**
 * Events page copy and the list of events. Leave the list empty until the client confirms an event.
 * Edit here and redeploy — this content is not managed in Strapi.
 */
import type { BasicPage, EventItem } from '@/lib/types';

export const eventsPage: BasicPage = {
  hero: {
    eyebrow: "Our Centre",
    title: "Events",
    subtitle: "Celebrations, open houses and family events at Simple Learners.",
    image: null,
  },
  seo: {
    metaTitle: "Events | Simple Learners Childcare North York",
    metaDescription: "Upcoming and past events for Simple Learners families.",
    noIndex: false,
    shareImage: null,
  },
};

export const events: EventItem[] = [];
