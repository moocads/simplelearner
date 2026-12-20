/**
 * Page copy around the Strapi-backed forms: contact / book a tour and the waiting list.
 * Edit here and redeploy — this content is not managed in Strapi.
 */
import type { ContactPage, WaitlistPage } from '@/lib/types';

export const contactPage: ContactPage = {
  hero: {
    eyebrow: "Contact",
    title: "We’d Love to Hear From You",
    subtitle: "Ask a question, request a tour or learn more about enrolment.",
    image: null,
  },
  formHeading: {
    eyebrow: "Send a Message",
    title: "How Can We Help?",
    intro: "Choose “Book a Tour” and we’ll contact you to arrange a visit.",
  },
  seo: {
    metaTitle: "Contact & Book a Tour | Simple Learners Childcare North York",
    metaDescription: "Contact Simple Learners at 3905 Keele St., North York, or request a tour of our childcare centre.",
    noIndex: false,
    shareImage: null,
  },
};

export const waitlistPage: WaitlistPage = {
  privacyNotice: "The information you provide is used only to manage your waiting list request and contact you about enrolment. It is stored securely and never shared with third parties.",
  hero: {
    eyebrow: "Waiting List",
    title: "Join Our Waiting List",
    subtitle: "Tell us about your child and we’ll be in touch when a space opens.",
    image: null,
  },
  intro: {
    body: [
      {
        type: "paragraph",
        children: [
          {
            type: "text",
            text: "Complete the form below to add your child to our waiting list. All fields are required.",
          },
        ],
      },
      {
        type: "paragraph",
        children: [
          {
            type: "text",
            text: "Submitting a waiting list request does not guarantee enrolment. Our team will contact you when a space becomes available in your preferred program.",
          },
        ],
      },
    ],
  },
  seo: {
    metaTitle: "Join the Waiting List | Simple Learners Childcare North York",
    metaDescription: "Apply for infant, toddler or preschool childcare at Simple Learners in North York.",
    noIndex: false,
    shareImage: null,
  },
};
