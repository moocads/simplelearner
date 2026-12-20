import Link from 'next/link';
import { getNavigation, getSiteSetting } from '@/lib/content';
import { lines, telHref } from '@/lib/format';
import { TOUR_HREF } from '@/lib/site';
import { InstagramIcon } from '@/components/ui/icon';
import { Logo } from './logo';

export async function SiteFooter() {
  const [settings, nav] = await Promise.all([getSiteSetting(), getNavigation()]);
  const c = settings?.contact;
  const explore = nav?.footerExplore?.length ? nav.footerExplore : [
    { id: 1, label: 'About Us', href: '/about' }, { id: 2, label: 'Programs', href: '/programs' }, { id: 3, label: 'Gallery', href: '/gallery' },
    { id: 4, label: 'Events', href: '/events' }, { id: 5, label: 'Blog', href: '/blog' }, { id: 6, label: 'Careers', href: '/careers' },
  ];
  const parents = nav?.footerParents?.length ? nav.footerParents : [
    { id: 1, label: 'Parent Resources', href: '/parents' }, { id: 2, label: 'Nutrition', href: '/nutrition' },
    { id: 3, label: 'Join Waitlist', href: '/waitlist' }, { id: 4, label: 'Book a Tour', href: TOUR_HREF },
  ];
  const linkCls = 'text-plum-text hover:text-white';
  return (
    <footer className="relative overflow-hidden rounded-t-section bg-plum px-6 pt-[88px] text-[15px] text-plum-text">
      <div className="mx-auto grid max-w-[1200px] gap-10 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Logo logo={null} light />
          <p className="mt-4">{settings?.footerIntro ?? 'Inclusive early learning and childcare in North York, Ontario.'}</p>
        </div>
        <nav aria-label="Footer — explore">
          <p className="mb-3.5 font-black text-white">Explore</p>
          <ul className="flex flex-col gap-2">{explore.map((l) => <li key={l.id}><Link href={l.href} className={linkCls}>{l.label}</Link></li>)}</ul>
        </nav>
        <nav aria-label="Footer — for parents">
          <p className="mb-3.5 font-black text-white">For Parents</p>
          <ul className="flex flex-col gap-2">{parents.map((l) => <li key={l.id}><Link href={l.href} className={linkCls}>{l.label}</Link></li>)}</ul>
        </nav>
        <div>
          <p className="mb-3.5 font-black text-white">Get in Touch</p>
          {c?.address && <address className="mb-2 not-italic">{lines(c.address).map((l, i) => <span key={i} className="block">{l}</span>)}</address>}
          <p className="mb-2">
            {c?.phone && <a href={telHref(c.phone)} className={`${linkCls} block`} data-track="phone_click">{c.phone}</a>}
            {c?.email && <a href={`mailto:${c.email}`} className={`${linkCls} block`} data-track="email_click">{c.email}</a>}
          </p>
          {settings?.instagramUrl && (
            <a href={settings.instagramUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 font-black text-yellow hover:text-white">
              <InstagramIcon className="size-4" /> Instagram →
            </a>
          )}
        </div>
      </div>
      <div className="mx-auto mt-14 flex max-w-[1200px] flex-wrap justify-between gap-4 border-t border-white/15 py-[22px] text-sm">
        <span>© <Year /> {settings?.legalName ?? 'Simple Learners Early Learning and Childcare Centre'}</span>
        <span className="flex gap-6">
          <Link href="/privacy-policy" className={linkCls}>Privacy Policy</Link>
          <Link href="/careers" className={linkCls}>Careers</Link>
        </span>
      </div>
      <div aria-hidden className="mt-2 whitespace-nowrap text-center font-display text-[clamp(80px,17vw,250px)] leading-[.8] text-plum-soft">Learners</div>
    </footer>
  );
}

async function Year() {
  'use cache';
  return <>{new Date().getFullYear()}</>;
}
