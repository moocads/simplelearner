/**
 * Site-wide settings (contact details, SEO defaults) and navigation.
 * Edit here and redeploy — this content is not managed in Strapi.
 */
import type { Navigation, SiteSetting } from '@/lib/types';

export const siteSetting: SiteSetting = {
  siteName: "Simple Learners",
  legalName: "Simple Learners Early Learning and Childcare Centre",
  tagline: "Early Learning & Childcare · North York",
  footerIntro: "Inclusive early learning and childcare in North York, Ontario.",
  instagramUrl: "https://www.instagram.com/simplelearnerschildcare",
  facebookUrl: null,
  announcement: null,
  logo: null,
  contact: {
    address: "3905 Keele St., Unit 1 & 2\nNorth York, ON M3J 1N6",
    phone: "416-831-0065",
    email: "info@simplelearners.ca",
    hours: "Monday – Friday, 7:00 AM – 6:00 PM",
    mapEmbedUrl: "https://maps.google.com/maps?q=3905%20Keele%20St%2C%20North%20York%2C%20ON%20M3J%201N6&t=m&z=15&output=embed&iwloc=near",
    directionsUrl: "https://www.google.com/maps/dir/?api=1&destination=3905+Keele+St,+North+York,+ON+M3J+1N6",
  },
  defaultSeo: {
    metaTitle: "Simple Learners | Childcare & Early Learning in North York",
    metaDescription: "Infant, toddler and preschool childcare in North York. A caring, play-based early learning centre at 3905 Keele St. Join our waiting list or book a tour.",
    noIndex: false,
    shareImage: null,
  },
};

export const navigation: Navigation = {
  ctaLabel: "Join Waitlist",
  ctaHref: "/waitlist",
  mainItems: [
    {
      id: 1,
      label: "Home",
      href: "/",
      children: [],
    },
    {
      id: 2,
      label: "About Us",
      href: "/about",
      children: [],
    },
    {
      id: 3,
      label: "Programs",
      href: "/programs",
      children: [],
    },
    {
      id: 4,
      label: "Parents",
      href: "/parents",
      children: [
        {
          id: 1,
          label: "Parent Resources",
          href: "/parents",
        },
        {
          id: 2,
          label: "Nutrition",
          href: "/nutrition",
        },
      ],
    },
    {
      id: 5,
      label: "Our Centre",
      href: "/gallery",
      children: [
        {
          id: 3,
          label: "Gallery",
          href: "/gallery",
        },
        {
          id: 4,
          label: "Events",
          href: "/events",
        },
      ],
    },
    {
      id: 6,
      label: "Blog",
      href: "/blog",
      children: [],
    },
    {
      id: 7,
      label: "Contact",
      href: "/contact",
      children: [],
    },
  ],
  footerExplore: [
    {
      id: 5,
      label: "About Us",
      href: "/about",
    },
    {
      id: 6,
      label: "Programs",
      href: "/programs",
    },
    {
      id: 7,
      label: "Gallery",
      href: "/gallery",
    },
    {
      id: 8,
      label: "Events",
      href: "/events",
    },
    {
      id: 9,
      label: "Blog",
      href: "/blog",
    },
    {
      id: 10,
      label: "Careers",
      href: "/careers",
    },
  ],
  footerParents: [
    {
      id: 11,
      label: "Parent Resources",
      href: "/parents",
    },
    {
      id: 12,
      label: "Nutrition",
      href: "/nutrition",
    },
    {
      id: 13,
      label: "Join Waitlist",
      href: "/waitlist",
    },
    {
      id: 14,
      label: "Book a Tour",
      href: "/contact?subject=book-a-tour",
    },
  ],
};
