import Link from 'next/link';
import { ButtonLink } from '@/components/ui/button';
import { getNavigation, getSiteSetting } from '@/lib/content';
import type { NavItem } from '@/lib/types';
import { Logo } from './logo';
import { DesktopNav, MobileNav } from './main-nav';

const FALLBACK_NAV: NavItem[] = [
  { id: 1, label: 'Home', href: '/', children: [] },
  { id: 2, label: 'About Us', href: '/about', children: [] },
  { id: 3, label: 'Programs', href: '/programs', children: [] },
  { id: 4, label: 'Parents', href: '/parents', children: [{ id: 41, label: 'Parent Resources', href: '/parents' }, { id: 42, label: 'Nutrition', href: '/nutrition' }] },
  { id: 5, label: 'Our Centre', href: '/gallery', children: [{ id: 51, label: 'Gallery', href: '/gallery' }, { id: 52, label: 'Events', href: '/events' }] },
  { id: 6, label: 'Blog', href: '/blog', children: [] },
  { id: 7, label: 'Contact', href: '/contact', children: [] },
];

export async function SiteHeader() {
  const [nav, settings] = await Promise.all([getNavigation(), getSiteSetting()]);
  const items = nav?.mainItems?.length ? nav.mainItems : FALLBACK_NAV;
  const ctaLabel = nav?.ctaLabel ?? 'Join Waitlist';
  const ctaHref = nav?.ctaHref ?? '/waitlist';
  return (
    <>
      {settings?.announcement && <p className="bg-plum px-6 py-2 text-center text-sm font-bold text-white">{settings.announcement}</p>}
      <header className="sticky top-0 z-40 border-b border-line bg-cream/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-[1200px] items-center gap-6 px-6 py-3.5">
          <Link href="/" aria-label="Simple Learners home" className="shrink-0 rounded-xl">
            <Logo logo={settings?.logo} />
          </Link>
          <DesktopNav items={items} />
          <div className="ml-auto flex items-center gap-3 lg:ml-0">
            <ButtonLink href={ctaHref} size="md" className="hidden sm:inline-flex">{ctaLabel}</ButtonLink>
            <MobileNav items={items} ctaLabel={ctaLabel} ctaHref={ctaHref} />
          </div>
        </div>
      </header>
    </>
  );
}
