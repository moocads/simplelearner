/**
 * Content sources.
 *  - Page copy, programs, navigation, site settings and events live in code: src/content/*.ts.
 *  - Strapi manages only the blog and the gallery (below), plus the form submissions
 *    (waiting list, contact / book a tour, career applications) — see app/actions.ts.
 * The getters keep one async shape so pages don't care where content comes from.
 */
import { cacheLife } from 'next/cache';
import { cmsGet, type Query } from './strapi';
import type { Article, BlogCategory, GalleryCategory, GalleryImage } from './types';
import { aboutPage } from '@/content/about';
import { careersPage, jobOpenings } from '@/content/careers';
import { events, eventsPage } from '@/content/events';
import { contactPage, waitlistPage } from '@/content/forms';
import { homepage } from '@/content/home';
import { blogPage, galleryPage } from '@/content/listings';
import { menus, nutritionPage } from '@/content/nutrition';
import { faqs, parentsPage, resources } from '@/content/parents';
import { privacyPage } from '@/content/privacy';
import { programs, programsPage } from '@/content/programs';
import { navigation, siteSetting } from '@/content/site';

const fromCode = <T>(value: T) => async () => value;

// ── In code ──────────────────────────────────────────────────────────────────
export const getSiteSetting = fromCode(siteSetting);
export const getNavigation = fromCode(navigation);
export const getHomepage = fromCode(homepage);
export const getAboutPage = fromCode(aboutPage);
export const getProgramsPage = fromCode(programsPage);
export const getParentsPage = fromCode(parentsPage);
export const getNutritionPage = fromCode(nutritionPage);
export const getGalleryPage = fromCode(galleryPage);
export const getEventsPage = fromCode(eventsPage);
export const getBlogPage = fromCode(blogPage);
export const getCareersPage = fromCode(careersPage);
export const getContactPage = fromCode(contactPage);
export const getWaitlistPage = fromCode(waitlistPage);
export const getPrivacyPage = fromCode(privacyPage);

export const getPrograms = fromCode(programs);
export const getJobOpenings = fromCode(jobOpenings);
export const getFaqs = fromCode(faqs);
export const getResources = fromCode(resources);
export const getMenus = fromCode(menus);

export const getEvent = async (slug: string) => events.find((e) => e.slug === slug) ?? null;

/** Upcoming events soonest first; past events most recent first. */
export async function getEvents() {
  'use cache';
  cacheLife('hours'); // re-sorts upcoming vs past as time passes
  const sorted = [...events].sort((a, b) => a.startDate.localeCompare(b.startDate));
  const now = Date.now();
  const upcoming = (e: (typeof events)[number]) => new Date(e.endDate ?? e.startDate).getTime() >= now;
  return { upcoming: sorted.filter(upcoming), past: sorted.filter((e) => !upcoming(e)).reverse() };
}

// ── In Strapi: blog and gallery ──────────────────────────────────────────────
const SEO = { seo: { populate: '*' } } as const;
const list = async <T>(name: string, plural: string, query: Query) => (await cmsGet<T[]>(`/${plural}`, query, [name])) ?? [];

export const getGalleryCategories = () => list<GalleryCategory>('gallery-category', 'gallery-categories', { sort: 'order:asc' });
export const getGalleryImages = () =>
  list<GalleryImage>('gallery-image', 'gallery-images', { sort: ['order:asc', 'createdAt:desc'], populate: { image: true, category: true }, pagination: { pageSize: 200 } });
export const getBlogCategories = () => list<BlogCategory>('blog-category', 'blog-categories', { sort: 'name:asc' });
export const getArticles = () =>
  list<Article>('blog-article', 'blog-articles', { sort: 'publishedAt:desc', populate: { cover: true, category: true }, pagination: { pageSize: 100 } });
export const getArticle = async (slug: string) =>
  (await list<Article>('blog-article', 'blog-articles', { filters: { slug: { $eq: slug } }, populate: { cover: true, category: true, ...SEO } }))[0] ?? null;
