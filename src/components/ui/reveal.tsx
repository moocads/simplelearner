import type { CSSProperties, ReactNode } from 'react';
import { cn } from '@/lib/utils';

/**
 * Subtle fade-up as content scrolls into view, using CSS scroll-driven animations.
 * Content is always visible in the HTML (no JS, no hidden SSR content); browsers without
 * support or with reduced motion simply show it static. See .reveal in globals.css.
 */
export function Reveal({ children, delay = 0, className }: { children: ReactNode; delay?: number; className?: string }) {
  return <div className={cn('reveal', className)} style={{ '--reveal-delay': `${delay}s` } as CSSProperties}>{children}</div>;
}
