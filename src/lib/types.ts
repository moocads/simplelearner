export type Media = { url: string; alternativeText: string | null; caption?: string | null; width: number | null; height: number | null; mime?: string; name?: string; size?: number };
export type BrandColor = 'magenta' | 'green' | 'blue' | 'purple' | 'coral' | 'yellow';
export type IconName =
  | 'heart' | 'shield' | 'blocks' | 'apple' | 'sun' | 'family' | 'book' | 'palette' | 'music' | 'leaf'
  | 'home' | 'users' | 'utensils' | 'clock' | 'star' | 'map' | 'phone' | 'mail' | 'file' | 'check';

export type Seo = { metaTitle: string | null; metaDescription: string | null; shareImage: Media | null; noIndex: boolean | null } | null;
export type ButtonData = { label: string; href: string; variant: 'primary' | 'secondary' | 'link' } | null;
export type PageHero = { eyebrow: string | null; title: string; subtitle: string | null; image: Media | null } | null;
export type SectionHeading = { eyebrow: string | null; title: string | null; intro: string | null } | null;
export type ImageText = { eyebrow: string | null; title: string | null; body: string | null; image: Media | null; imagePosition: 'left' | 'right'; cta: ButtonData } | null;
export type Cta = { eyebrow: string | null; title: string; body: string | null; primaryButton: ButtonData; secondaryButton: ButtonData } | null;
export type FeatureCard = { id: number; title: string; description: string | null; icon: IconName; color: BrandColor };
export type Highlight = { id: number; label: string; color: BrandColor };
export type ScheduleItem = { id: number; time: string; activity: string; details: string | null };
export type NavLink = { id: number; label: string; href: string };
export type NavItem = { id: number; label: string; href: string | null; children: NavLink[] };

export type Block = {
  type: string; level?: number; format?: 'ordered' | 'unordered'; url?: string; image?: Media; children?: Block[];
  text?: string; bold?: boolean; italic?: boolean; underline?: boolean; strikethrough?: boolean; code?: boolean;
};

export type SiteSetting = {
  siteName: string; legalName: string | null; tagline: string | null; footerIntro: string | null; logo: Media | null;
  contact: { address: string | null; phone: string | null; email: string | null; hours: string | null; mapEmbedUrl: string | null; directionsUrl: string | null } | null;
  instagramUrl: string | null; facebookUrl: string | null; announcement: string | null; defaultSeo: Seo;
};
export type Navigation = { mainItems: NavItem[]; ctaLabel: string | null; ctaHref: string | null; footerExplore: NavLink[]; footerParents: NavLink[] };

export type Homepage = {
  hero: PageHero; heroHighlights: Highlight[]; heroBadgeTitle: string | null; heroBadgeText: string | null;
  primaryCta: ButtonData; secondaryCta: ButtonData; intro: ImageText; introSecondaryImage: Media | null; introBadge: string | null;
  programsHeading: SectionHeading; whyHeading: SectionHeading; whyItems: FeatureCard[];
  approachHeading: SectionHeading; approachItems: FeatureCard[];
  centreHeading: SectionHeading; centreImages: Media[] | null; centreCta: ButtonData;
  nutritionHeading: SectionHeading; nutritionMeals: Highlight[]; nutritionImage: Media | null; nutritionCta: ButtonData;
  updatesHeading: SectionHeading; tourCta: Cta; locationHeading: SectionHeading; seo: Seo;
};
export type AboutPage = { hero: PageHero; whoWeAre: ImageText; mission: string | null; vision: string | null; philosophy: ImageText; foundationsHeading: SectionHeading; foundations: FeatureCard[]; educators: ImageText; cta: Cta; seo: Seo };
export type ProgramsPage = { hero: PageHero; overview: SectionHeading; environment: ImageText; cta: Cta; seo: Seo };
export type ParentsPage = { hero: PageHero; welcome: ImageText; enrollmentHeading: SectionHeading; enrollmentSteps: FeatureCard[]; firstDay: ImageText; routineHeading: SectionHeading; dailyRoutine: ScheduleItem[]; familyResources: { body: Block[] | null } | null; faqHeading: SectionHeading; documentsHeading: SectionHeading; cta: Cta; seo: Seo };
export type NutritionPage = { hero: PageHero; philosophy: ImageText; freshMealsHeading: SectionHeading; freshMeals: FeatureCard[]; scheduleHeading: SectionHeading; mealSchedule: ScheduleItem[]; allergies: ImageText; menuHeading: SectionHeading; seo: Seo };
export type BasicPage = { hero: PageHero; seo: Seo };
export type CareersPage = { hero: PageHero; intro: ImageText; openingsHeading: SectionHeading; noOpeningsText: string | null; formHeading: SectionHeading; seo: Seo };
export type ContactPage = { hero: PageHero; formHeading: SectionHeading; seo: Seo };
export type WaitlistPage = { hero: PageHero; intro: { body: Block[] | null } | null; privacyNotice: string | null; seo: Seo };
export type PrivacyPage = { title: string; lastUpdated: string | null; body: Block[] | null; seo: Seo };

export type Program = {
  documentId: string; name: string; slug: string; ageRange: string | null; ageRangeVerified: boolean; summary: string | null; description: string | null;
  objectives: { id: number; text: string }[]; activities: { id: number; text: string }[]; image: Media | null; color: BrandColor; order: number;
  waitlistKey: 'infant' | 'toddler' | 'preschool';
};
export type BlogCategory = { documentId: string; name: string; slug: string };
export type Article = { documentId: string; title: string; slug: string; excerpt: string | null; body: Block[] | null; cover: Media | null; author: string | null; featured: boolean; publishedAt: string; category: BlogCategory | null; seo: Seo };
export type EventItem = { documentId: string; title: string; slug: string; startDate: string; endDate: string | null; location: string | null; summary: string | null; body: Block[] | null; cover: Media | null; images: Media[] | null; seo: Seo };
export type GalleryCategory = { documentId: string; name: string; slug: string; order: number };
export type GalleryImage = { documentId: string; title: string; caption: string | null; image: Media; order: number; category: GalleryCategory | null };
export type Menu = { documentId: string; title: string; startDate: string | null; endDate: string | null; description: string | null; body: Block[] | null; document: Media | null };
export type Faq = { documentId: string; question: string; answer: Block[] | null; category: string; order: number };
export type Resource = { documentId: string; title: string; description: string | null; file: Media; category: string; order: number };
export type JobOpening = { documentId: string; title: string; slug: string; employmentType: 'full_time' | 'part_time' | 'supply' | 'contract'; summary: string | null; description: Block[] | null };
