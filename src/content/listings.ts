/**
 * Banner copy for the Strapi-driven listing pages (blog and gallery).
 * Edit here and redeploy — this content is not managed in Strapi.
 */
import type { BasicPage } from '@/lib/types';

export const blogPage: BasicPage = {
  hero: {
    eyebrow: "Blog",
    title: "News & Ideas for Families",
    subtitle: "Centre announcements and early learning tips for parents.",
    image: null,
  },
  seo: {
    metaTitle: "Blog | Simple Learners Childcare North York",
    metaDescription: "News from Simple Learners and early learning articles for parents.",
    noIndex: false,
    shareImage: null,
  },
};

export const galleryPage: BasicPage = {
  hero: {
    eyebrow: "Our Centre",
    title: "Explore Our Centre",
    subtitle: "A look inside our classrooms, playground and everyday learning.",
    image: null,
  },
  seo: {
    metaTitle: "Gallery | Simple Learners Childcare North York",
    metaDescription: "Photos of Simple Learners’ classrooms, outdoor playground and learning activities.",
    noIndex: false,
    shareImage: null,
  },
};
