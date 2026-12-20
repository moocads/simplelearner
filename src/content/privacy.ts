/**
 * Privacy policy.
 * Edit here and redeploy — this content is not managed in Strapi.
 */
import type { PrivacyPage } from '@/lib/types';

export const privacyPage: PrivacyPage = {
  title: "Privacy Policy",
  lastUpdated: null,
  body: [
    {
      type: "paragraph",
      children: [
        {
          type: "text",
          text: "Our privacy policy is being finalised and will be published here soon.",
        },
      ],
    },
    {
      type: "paragraph",
      children: [
        {
          type: "text",
          text: "If you have questions about how we collect, use or protect personal information, please contact us at info@simplelearners.ca.",
        },
      ],
    },
  ],
  seo: {
    metaTitle: "Privacy Policy | Simple Learners",
    metaDescription: "How Simple Learners handles personal information.",
    noIndex: true,
    shareImage: null,
  },
};
