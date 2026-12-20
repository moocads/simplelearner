/**
 * About Us page copy.
 * Edit here and redeploy — this content is not managed in Strapi.
 */
import type { AboutPage } from '@/lib/types';

export const aboutPage: AboutPage = {
  mission: "To provide high-quality, inclusive and accessible childcare in a safe, nurturing environment — supporting every child’s health and well-being, encouraging creativity and inquiry, and working alongside families and community partners so each child can reach their full potential.",
  vision: "A centre where children are nurtured, engaged and supported as active participants in their own learning, growing emotionally, physically and intellectually.",
  hero: {
    eyebrow: "About Us",
    title: "Where Every Child Is Known and Cared For",
    subtitle: "A warm, inclusive early learning centre in North York, built around safety, well-being and the joy of discovery.",
    image: null,
  },
  whoWeAre: {
    eyebrow: "Who We Are",
    title: "A Home Away From Home",
    body: "Simple Learners offers early learning and childcare for infants, toddlers and preschoolers. Families can feel confident that their children are safe, happy and cared for by a qualified, caring team.\n\nOur play-based environment invites children to explore, discover and solve problems creatively, at their own pace.",
    imagePosition: "right",
    image: null,
    cta: null,
  },
  philosophy: {
    eyebrow: "Our Educational Philosophy",
    title: "Learning Through Play",
    body: "We believe young children learn best through play, exploration and meaningful relationships. Our educators follow each child’s interests and developmental stage, creating experiences that build curiosity, confidence and independence.\n\nOur curriculum is guided by Ontario’s How Does Learning Happen? framework, and we work closely with families so learning continues at home and at the centre.",
    imagePosition: "left",
    image: null,
    cta: null,
  },
  foundationsHeading: {
    eyebrow: "How Does Learning Happen?",
    title: "Four Foundations of Learning",
    intro: "Ontario’s pedagogy for the early years identifies four foundations that every child needs to grow and thrive.",
  },
  foundations: [
    {
      id: 11,
      title: "Belonging",
      description: "Every child feels connected to others and valued for who they are.",
      icon: "heart",
      color: "magenta",
    },
    {
      id: 12,
      title: "Well-Being",
      description: "Healthy bodies and minds, with a strong sense of self.",
      icon: "sun",
      color: "green",
    },
    {
      id: 13,
      title: "Engagement",
      description: "Active exploration that sparks curiosity and play.",
      icon: "blocks",
      color: "yellow",
    },
    {
      id: 14,
      title: "Expression",
      description: "Confidence to communicate through words, art and movement.",
      icon: "palette",
      color: "blue",
    },
  ],
  educators: {
    eyebrow: "Our Educators",
    title: "A Caring, Qualified Team",
    body: "Our team includes Registered Early Childhood Educators and childcare assistants who are dedicated to creating a safe, warm and stimulating environment for every child.",
    imagePosition: "right",
    image: null,
    cta: null,
  },
  cta: {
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
  seo: {
    metaTitle: "About Us | Simple Learners Childcare North York",
    metaDescription: "Learn about Simple Learners’ mission, vision and play-based educational philosophy, guided by Ontario’s How Does Learning Happen? framework.",
    noIndex: false,
    shareImage: null,
  },
};
