/**
 * Nutrition page copy and menus (add the client-approved menu when available).
 * Edit here and redeploy — this content is not managed in Strapi.
 */
import type { Menu, NutritionPage } from '@/lib/types';

export const nutritionPage: NutritionPage = {
  hero: {
    eyebrow: "Nutrition",
    title: "Fresh Meals, Made Right Here",
    subtitle: "Healthy, balanced meals and snacks prepared on-site every day by our full-time chefs.",
    image: null,
  },
  philosophy: {
    eyebrow: "Our Nutrition Philosophy",
    title: "Good Food for Growing Minds",
    body: "Healthy, balanced nutrition gives children the energy to play, learn and grow. Mealtimes are also a chance to try new foods, build healthy habits and enjoy time together.",
    imagePosition: "right",
    image: null,
    cta: null,
  },
  freshMealsHeading: {
    eyebrow: "Freshly Prepared Meals",
    title: "Breakfast, Lunch and Afternoon Snack",
    intro: null,
  },
  freshMeals: [
    {
      id: 19,
      title: "Breakfast",
      description: "A nourishing start to the day.",
      icon: "sun",
      color: "yellow",
    },
    {
      id: 20,
      title: "Lunch",
      description: "A balanced, freshly cooked midday meal.",
      icon: "utensils",
      color: "green",
    },
    {
      id: 21,
      title: "Afternoon Snack",
      description: "A healthy boost for afternoon play.",
      icon: "apple",
      color: "coral",
    },
  ],
  scheduleHeading: {
    eyebrow: "Daily Meal Schedule",
    title: "When Meals Are Served",
    intro: null,
  },
  mealSchedule: [],
  allergies: {
    eyebrow: "Allergies & Dietary Needs",
    title: "Caring for Every Child’s Needs",
    body: "We take food allergies and dietary restrictions seriously. Please share your child’s needs with our team during enrolment so we can plan together.",
    imagePosition: "left",
    image: null,
    cta: null,
  },
  menuHeading: {
    eyebrow: "Menus",
    title: "Current Menu",
    intro: null,
  },
  seo: {
    metaTitle: "Nutrition & Meals | Simple Learners Childcare North York",
    metaDescription: "Fresh breakfast, lunch and afternoon snacks prepared on-site by full-time chefs, with care for allergies and dietary needs.",
    noIndex: false,
    shareImage: null,
  },
};

export const menus: Menu[] = [];
