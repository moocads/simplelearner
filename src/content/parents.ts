/**
 * Parents page copy, FAQs and downloadable documents (add client-approved items only).
 * Edit here and redeploy — this content is not managed in Strapi.
 */
import type { Faq, ParentsPage, Resource } from '@/lib/types';

export const parentsPage: ParentsPage = {
  hero: {
    eyebrow: "For Parents",
    title: "Everything You Need to Get Started",
    subtitle: "Information and resources to help your family feel at home at Simple Learners.",
    image: null,
  },
  welcome: {
    eyebrow: "Welcome to Simple Learners",
    title: "Partners in Your Child’s Early Years",
    body: "We see every family as a partner. Open, ongoing communication helps us understand your child and support their growth at home and at the centre.",
    imagePosition: "right",
    image: null,
    cta: null,
  },
  enrollmentHeading: {
    eyebrow: "Enrolment",
    title: "How to Join Simple Learners",
    intro: null,
  },
  enrollmentSteps: [
    {
      id: 15,
      title: "Join the waiting list",
      description: "Tell us about your child and the program you’re interested in.",
      icon: "file",
      color: "magenta",
    },
    {
      id: 16,
      title: "We contact you",
      description: "Our team reaches out when a space opens or if we need more information.",
      icon: "phone",
      color: "green",
    },
    {
      id: 17,
      title: "Visit the centre",
      description: "Book a tour to see our classrooms and meet our educators.",
      icon: "home",
      color: "blue",
    },
    {
      id: 18,
      title: "Get ready for day one",
      description: "We’ll share everything you need to prepare for your child’s first day.",
      icon: "check",
      color: "yellow",
    },
  ],
  firstDay: null,
  routineHeading: {
    eyebrow: "Daily Routines",
    title: "A Day at Simple Learners",
    intro: null,
  },
  dailyRoutine: [],
  familyResources: null,
  faqHeading: {
    eyebrow: "FAQ",
    title: "Frequently Asked Questions",
    intro: null,
  },
  documentsHeading: {
    eyebrow: "Documents",
    title: "Documents and Downloads",
    intro: null,
  },
  cta: {
    eyebrow: "Enrolment",
    title: "Ready to Join Simple Learners?",
    body: "Add your child to our waiting list and our team will be in touch when a space opens in their program.",
    primaryButton: {
      label: "Join Our Waiting List",
      href: "/waitlist",
      variant: "primary",
    },
    secondaryButton: {
      label: "Book a Tour",
      href: "/contact?subject=book-a-tour",
      variant: "secondary",
    },
  },
  seo: {
    metaTitle: "Parent Resources | Simple Learners Childcare North York",
    metaDescription: "Enrolment information, resources and answers to common questions for Simple Learners families.",
    noIndex: false,
    shareImage: null,
  },
};

export const faqs: Faq[] = [];

export const resources: Resource[] = [];
