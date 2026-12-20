/**
 * Programs page copy and the three programs (also used on the homepage and waiting list form).
 * Age badges show only when ageRangeVerified is true — see docs/CLIENT_CONFIRMATION.md.
 * Edit here and redeploy — this content is not managed in Strapi.
 */
import type { Program, ProgramsPage } from '@/lib/types';

export const programsPage: ProgramsPage = {
  hero: {
    eyebrow: "Our Programs",
    title: "Care That Grows With Your Child",
    subtitle: "Full-time infant, toddler and preschool programs, Monday to Friday, 7:00 AM – 6:00 PM.",
    image: null,
  },
  overview: {
    eyebrow: "Program Overview",
    title: "Every Stage, Thoughtfully Supported",
    intro: "Each program builds on the last, so children grow with familiar routines, caring educators and new challenges that match their development.",
  },
  environment: {
    eyebrow: "Our Learning Environment",
    title: "Indoor and Outdoor Spaces to Explore",
    body: "Bright classrooms, hands-on learning materials and our own outdoor playground give children room to move, create and discover every day.",
    imagePosition: "left",
    image: null,
    cta: {
      label: "Explore Our Gallery",
      href: "/gallery",
      variant: "link",
    },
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
    metaTitle: "Infant, Toddler & Preschool Programs in North York | Simple Learners",
    metaDescription: "Full-time infant care, toddler care and preschool programs in North York, with play-based learning and Registered Early Childhood Educators.",
    noIndex: false,
    shareImage: null,
  },
};

export const programs: Program[] = [
  {
    documentId: "lcyihyef2knghdw34vc96cgy",
    name: "Infant Care",
    slug: "infant-care",
    ageRange: "6 weeks – 18 months",
    ageRangeVerified: true,
    summary: "Gentle, individual routines with sensory play, early language and lots of loving attention.",
    description: "Our infant program follows each baby’s own rhythm for feeding, sleeping and play. Educators partner closely with parents to provide consistent, responsive care in a calm and nurturing space.",
    color: "green",
    order: 1,
    waitlistKey: "infant",
    image: null,
    objectives: [
      {
        id: 10,
        text: "Language development",
      },
      {
        id: 11,
        text: "Motor skill development",
      },
      {
        id: 12,
        text: "Social and emotional development",
      },
      {
        id: 13,
        text: "Sensory exploration",
      },
    ],
    activities: [
      {
        id: 14,
        text: "Individual routines",
      },
      {
        id: 15,
        text: "Sensory play",
      },
      {
        id: 16,
        text: "Music, rhymes and books",
      },
      {
        id: 17,
        text: "Age-appropriate play",
      },
      {
        id: 18,
        text: "Ongoing collaboration with parents",
      },
    ],
  },
  {
    documentId: "bn6vpw3cykia0arrde70sebd",
    name: "Toddler Care",
    slug: "toddler-care",
    ageRange: "18 – 30 months",
    ageRangeVerified: false,
    summary: "Building independence and confidence through creative play, new words and friendships.",
    description: "Toddlers are ready to do more on their own. We encourage independence and self-confidence through everyday routines, creative play and time indoors and outdoors.",
    color: "purple",
    order: 2,
    waitlistKey: "toddler",
    image: null,
    objectives: [
      {
        id: 27,
        text: "Independence and self-confidence",
      },
      {
        id: 28,
        text: "Communication and language",
      },
      {
        id: 29,
        text: "Social interaction",
      },
      {
        id: 30,
        text: "Sensory exploration",
      },
    ],
    activities: [
      {
        id: 31,
        text: "Creative play",
      },
      {
        id: 32,
        text: "Indoor and outdoor activities",
      },
      {
        id: 33,
        text: "Toilet learning based on individual readiness",
      },
      {
        id: 34,
        text: "Group and individual play",
      },
    ],
  },
  {
    documentId: "eqxo8u4zb7gt1kvo1k7ux9mz",
    name: "Preschool Program",
    slug: "preschool-program",
    ageRange: "2.5 – 4 years",
    ageRangeVerified: false,
    summary: "Early literacy, numeracy and problem-solving that prepare children for kindergarten.",
    description: "Our preschool program prepares children for kindergarten through play-based learning, projects and discovery, supporting each child until they are ready for school.",
    color: "yellow",
    order: 3,
    waitlistKey: "preschool",
    image: null,
    objectives: [
      {
        id: 44,
        text: "Kindergarten readiness",
      },
      {
        id: 45,
        text: "Literacy and numeracy",
      },
      {
        id: 46,
        text: "Problem-solving",
      },
      {
        id: 47,
        text: "Social and emotional development",
      },
      {
        id: 48,
        text: "Physical development",
      },
    ],
    activities: [
      {
        id: 49,
        text: "Creative and scientific exploration",
      },
      {
        id: 50,
        text: "Individual and group activities",
      },
      {
        id: 51,
        text: "Stories, art and music",
      },
      {
        id: 52,
        text: "Outdoor play",
      },
    ],
  },
];
