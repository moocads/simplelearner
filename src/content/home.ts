/**
 * Homepage copy. Latest blog posts and events are added automatically.
 * Edit here and redeploy — this content is not managed in Strapi.
 */
import type { Homepage } from '@/lib/types';

export const homepage: Homepage = {
  heroBadgeTitle: "How Does Learning Happen?",
  heroBadgeText: "Guided by Ontario’s framework",
  introBadge: "Registered ECEs",
  hero: {
    eyebrow: "Early Learning & Childcare · North York",
    title: "Little Moments.\n**Big** Beginnings.",
    subtitle: "A caring space where children feel safe, build confidence, explore their curiosity and develop a lifelong love of learning.",
    image: null,
  },
  heroHighlights: [
    {
      id: 1,
      label: "Infants from 6 weeks",
      color: "green",
    },
    {
      id: 2,
      label: "Mon–Fri · 7 AM–6 PM",
      color: "blue",
    },
    {
      id: 3,
      label: "Meals made on-site",
      color: "yellow",
    },
  ],
  primaryCta: {
    label: "Join Our Waiting List",
    href: "/waitlist",
    variant: "primary",
  },
  secondaryCta: {
    label: "Book a Tour",
    href: "/contact?subject=book-a-tour",
    variant: "secondary",
  },
  intro: {
    eyebrow: "Welcome to Simple Learners",
    title: "A Place to Learn, Grow and Belong",
    body: "Simple Learners is an inclusive early learning and childcare centre in North York. Every day is built around your child’s safety, well-being and natural curiosity — with room to play, create and discover.\n\nOur Registered Early Childhood Educators and childcare assistants work closely with families, so your child feels supported at home and at the centre.",
    imagePosition: "left",
    image: null,
    cta: {
      label: "Discover Simple Learners",
      href: "/about",
      variant: "link",
    },
  },
  introSecondaryImage: null,
  programsHeading: {
    eyebrow: "Our Programs",
    title: "Care That Grows With Your Child",
    intro: null,
  },
  whyHeading: {
    eyebrow: "Why Simple Learners",
    title: "More Than Childcare",
    intro: "Parents choose us for the people, the spaces and the everyday care that helps children thrive.",
  },
  whyItems: [
    {
      id: 1,
      title: "Caring Educators",
      description: "Registered ECEs and assistants who get to know every child.",
      icon: "heart",
      color: "magenta",
    },
    {
      id: 2,
      title: "Safe Environments",
      description: "Thoughtful indoor and outdoor spaces designed around safety.",
      icon: "shield",
      color: "green",
    },
    {
      id: 3,
      title: "Play-Based Learning",
      description: "Curiosity leads the way through hands-on, joyful play.",
      icon: "blocks",
      color: "purple",
    },
    {
      id: 4,
      title: "Fresh, Nutritious Meals",
      description: "Breakfast, lunch and snacks prepared on-site every day.",
      icon: "apple",
      color: "yellow",
    },
    {
      id: 5,
      title: "Indoor & Outdoor Play",
      description: "Bright classrooms plus our own outdoor playground.",
      icon: "sun",
      color: "blue",
    },
    {
      id: 6,
      title: "Family Partnership",
      description: "Open, ongoing communication with every family.",
      icon: "family",
      color: "coral",
    },
  ],
  approachHeading: {
    eyebrow: "Our Approach to Learning",
    title: "Four Foundations for Every Child",
    intro: "Our curriculum follows Ontario’s How Does Learning Happen? framework, which puts four foundations at the heart of early development.",
  },
  approachItems: [
    {
      id: 7,
      title: "Belonging",
      description: "Every child feels connected to others and valued for who they are.",
      icon: "heart",
      color: "magenta",
    },
    {
      id: 8,
      title: "Well-Being",
      description: "Healthy bodies and minds, with a strong sense of self.",
      icon: "sun",
      color: "green",
    },
    {
      id: 9,
      title: "Engagement",
      description: "Active exploration that sparks curiosity and play.",
      icon: "blocks",
      color: "yellow",
    },
    {
      id: 10,
      title: "Expression",
      description: "Confidence to communicate through words, art and movement.",
      icon: "palette",
      color: "blue",
    },
  ],
  centreHeading: {
    eyebrow: "Explore Our Centre",
    title: "Spaces Made for Discovery",
    intro: null,
  },
  centreImages: [],
  centreCta: {
    label: "Explore Our Gallery",
    href: "/gallery",
    variant: "secondary",
  },
  nutritionHeading: {
    eyebrow: "Nutrition",
    title: "Fresh Meals, Made Right Here",
    intro: "Our full-time chefs prepare balanced meals on-site each day, with care taken around food allergies and dietary needs.",
  },
  nutritionMeals: [
    {
      id: 4,
      label: "Breakfast",
      color: "yellow",
    },
    {
      id: 5,
      label: "Lunch",
      color: "yellow",
    },
    {
      id: 6,
      label: "Afternoon Snack",
      color: "yellow",
    },
  ],
  nutritionImage: null,
  nutritionCta: {
    label: "Learn About Our Nutrition",
    href: "/nutrition",
    variant: "link",
  },
  updatesHeading: {
    eyebrow: "Latest Updates",
    title: "News & Events at the Centre",
    intro: null,
  },
  tourCta: {
    eyebrow: "Visit Us",
    title: "Come Experience Simple Learners",
    body: "See our classrooms, meet our educators and ask anything you like. We’ll contact you to find a time that works.",
    primaryButton: {
      label: "Book a Tour",
      href: "/contact?subject=book-a-tour",
      variant: "primary",
    },
    secondaryButton: {
      label: "Join Our Waiting List",
      href: "/waitlist",
      variant: "secondary",
    },
  },
  locationHeading: {
    eyebrow: "Find Us",
    title: "Visit Our Centre",
    intro: null,
  },
  seo: {
    metaTitle: "Simple Learners | Childcare & Early Learning in North York",
    metaDescription: "Infant, toddler and preschool childcare in North York with Registered Early Childhood Educators, fresh meals made on-site and a play-based approach. Join our waiting list.",
    noIndex: false,
    shareImage: null,
  },
};
