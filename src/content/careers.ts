/**
 * Careers page copy and open positions (never list an opening the client has not confirmed).
 * Applications themselves are stored in Strapi.
 * Edit here and redeploy — this content is not managed in Strapi.
 */
import type { CareersPage, JobOpening } from '@/lib/types';

export const careersPage: CareersPage = {
  noOpeningsText: "There are no open positions at the moment, but we welcome general applications.",
  hero: {
    eyebrow: "Careers",
    title: "Grow With Us",
    subtitle: "Join a caring team dedicated to giving children the best start in life.",
    image: null,
  },
  intro: {
    eyebrow: "Working at Simple Learners",
    title: "Make a Difference Every Day",
    body: "We’re always happy to hear from caring, qualified people who share our passion for play-based early learning. Apply for a current opening or send us a general application.",
    imagePosition: "right",
    image: null,
    cta: null,
  },
  openingsHeading: {
    eyebrow: "Open Positions",
    title: "Current Openings",
    intro: null,
  },
  formHeading: {
    eyebrow: "Apply",
    title: "Send Us Your Application",
    intro: "Share your details and résumé. We’ll contact you if there’s a suitable opportunity.",
  },
  seo: {
    metaTitle: "Careers | Early Childhood Educator Jobs North York | Simple Learners",
    metaDescription: "Join the Simple Learners team in North York. Send us your application and résumé.",
    noIndex: false,
    shareImage: null,
  },
};

export const jobOpenings: JobOpening[] = [];
