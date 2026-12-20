'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import * as NavigationMenu from '@radix-ui/react-navigation-menu';
import * as Dialog from '@radix-ui/react-dialog';
import { ChevronDown, Menu, X } from 'lucide-react';
import { useState } from 'react';
import type { NavItem } from '@/lib/types';
import { cn } from '@/lib/utils';
import { buttonVariants } from '@/components/ui/button';

const active = (pathname: string, href: string | null | undefined) =>
  !!href && (href === '/' ? pathname === '/' : pathname === href || pathname.startsWith(`${href}/`));

const groupActive = (pathname: string, item: NavItem) =>
  item.children.length ? item.children.some((c) => active(pathname, c.href)) : active(pathname, item.href);

export function DesktopNav({ items }: { items: NavItem[] }) {
  const pathname = usePathname();
  return (
    <NavigationMenu.Root aria-label="Main" className="relative ml-auto hidden lg:block">
      <NavigationMenu.List className="flex items-center gap-1 text-[15px] font-bold">
        {items.map((item) => {
          const isActive = groupActive(pathname, item);
          const linkCls = cn('flex items-center gap-1 rounded-full px-3 py-2 hover:text-magenta', isActive ? 'text-magenta' : 'text-ink');
          if (!item.children.length) {
            return (
              <NavigationMenu.Item key={item.id}>
                <NavigationMenu.Link asChild active={isActive}>
                  <Link href={item.href ?? '/'} className={linkCls} aria-current={isActive ? 'page' : undefined}>{item.label}</Link>
                </NavigationMenu.Link>
              </NavigationMenu.Item>
            );
          }
          return (
            <NavigationMenu.Item key={item.id} className="relative">
              <NavigationMenu.Trigger className={cn(linkCls, 'group')}>
                {item.label}
                <ChevronDown aria-hidden className="size-4 transition-transform group-data-[state=open]:rotate-180" />
              </NavigationMenu.Trigger>
              <NavigationMenu.Content className="absolute left-1/2 top-full z-50 mt-2 w-56 -translate-x-1/2 rounded-3xl bg-white p-2 shadow-pop ring-1 ring-line">
                <ul>
                  {item.children.map((child) => (
                    <li key={child.id}>
                      <NavigationMenu.Link asChild active={active(pathname, child.href)}>
                        <Link
                          href={child.href}
                          className={cn('block rounded-2xl px-4 py-3 font-bold hover:bg-magenta-soft hover:text-magenta-ink', active(pathname, child.href) ? 'text-magenta' : 'text-ink')}
                        >
                          {child.label}
                        </Link>
                      </NavigationMenu.Link>
                    </li>
                  ))}
                </ul>
              </NavigationMenu.Content>
            </NavigationMenu.Item>
          );
        })}
      </NavigationMenu.List>
    </NavigationMenu.Root>
  );
}

export function MobileNav({ items, ctaLabel, ctaHref }: { items: NavItem[]; ctaLabel: string; ctaHref: string }) {
  const pathname = usePathname();
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === pathname; // navigating closes the menu
  return (
    <Dialog.Root open={open} onOpenChange={(o) => setOpenOn(o ? pathname : null)}>
      <Dialog.Trigger className="grid size-12 place-items-center rounded-full bg-white text-ink ring-1 ring-line lg:hidden" aria-label="Open menu">
        <Menu aria-hidden className="size-5" />
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-ink/40" />
        <Dialog.Content className="fixed inset-y-0 right-0 z-50 flex w-[min(92vw,400px)] flex-col overflow-y-auto bg-cream p-6 shadow-pop">
          <div className="flex items-center justify-between">
            <Dialog.Title className="font-display text-2xl text-ink">Menu</Dialog.Title>
            <Dialog.Close className="grid size-11 place-items-center rounded-full bg-white ring-1 ring-line" aria-label="Close menu">
              <X aria-hidden className="size-5" />
            </Dialog.Close>
          </div>
          <Dialog.Description className="sr-only">Site navigation</Dialog.Description>
          <nav aria-label="Mobile" className="mt-6 flex-1">
            <ul className="space-y-1">
              {items.map((item) => (
                <li key={item.id}>
                  {item.children.length ? (
                    <>
                      <p className="px-4 pb-1 pt-4 eyebrow text-muted">{item.label}</p>
                      <ul>
                        {item.children.map((c) => (
                          <li key={c.id}>
                            <Link href={c.href} className={cn('block rounded-2xl px-4 py-3 text-lg font-bold', active(pathname, c.href) ? 'bg-magenta-soft text-magenta-ink' : 'text-ink')}>
                              {c.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </>
                  ) : (
                    <Link href={item.href ?? '/'} className={cn('block rounded-2xl px-4 py-3 text-lg font-bold', active(pathname, item.href) ? 'bg-magenta-soft text-magenta-ink' : 'text-ink')}>
                      {item.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </nav>
          <Link href={ctaHref} className={cn(buttonVariants({ variant: 'primary', size: 'lg' }), 'mt-6 w-full')}>{ctaLabel}</Link>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
