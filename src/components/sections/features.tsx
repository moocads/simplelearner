import { BRAND } from '@/lib/brand';
import type { FeatureCard } from '@/lib/types';
import { cn } from '@/lib/utils';
import { Icon } from '@/components/ui/icon';

const TILT = ['-rotate-[5deg]', 'rotate-[4deg]', '-rotate-3', 'rotate-[5deg]', '-rotate-[4deg]', 'rotate-3'];

/** Icon + title + text rows (homepage "Why Simple Learners"). */
export function FeatureList({ items, columns = 2 }: { items: FeatureCard[] | undefined; columns?: 2 | 3 }) {
  if (!items?.length) return null;
  return (
    <ul className={cn('grid gap-x-10 gap-y-9 sm:grid-cols-2', columns === 3 && 'lg:grid-cols-3')}>
      {items.map((item, i) => {
        const c = BRAND[item.color];
        return (
          <li key={item.id ?? i} className="flex gap-[18px]">
            <span className={cn('grid size-14 shrink-0 place-items-center rounded-2xl', c.soft, c.text, TILT[i % TILT.length])}>
              <Icon name={item.icon} className="size-[26px]" />
            </span>
            <div>
              <h3 className="font-sans text-[19px] font-black text-ink">{item.title}</h3>
              {item.description && <p className="mt-1.5 text-base">{item.description}</p>}
            </div>
          </li>
        );
      })}
    </ul>
  );
}

const CARD_TILT = ['-rotate-[1.5deg]', 'rotate-1', '-rotate-1', 'rotate-[1.5deg]'];

/** Solid colour cards with numbers (homepage "Four Foundations"). */
export function FoundationCards({ items }: { items: FeatureCard[] | undefined }) {
  if (!items?.length) return null;
  return (
    <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {items.map((item, i) => {
        const c = BRAND[item.color];
        return (
          <li key={item.id ?? i} className={cn('rounded-[28px] px-[26px] pb-[34px] pt-[30px] motion-safe:transition-transform motion-safe:hover:rotate-0', c.solid, CARD_TILT[i % 4])}>
            <span className={cn('text-[15px] font-black', c.onSolidMuted)}>{String(i + 1).padStart(2, '0')}</span>
            <h3 className={cn('mb-2.5 mt-10 text-[32px]', c.onSolid)}>{item.title}</h3>
            {item.description && <p className={c.onSolid}>{item.description}</p>}
          </li>
        );
      })}
    </ul>
  );
}

/** Card grid used on inner pages (steps, meals). */
export function FeatureCards({ items, numbered }: { items: FeatureCard[] | undefined; numbered?: boolean }) {
  if (!items?.length) return null;
  return (
    <ol className={cn('grid gap-6 sm:grid-cols-2', items.length % 3 === 0 ? 'lg:grid-cols-3' : 'lg:grid-cols-4')}>
      {items.map((item, i) => {
        const c = BRAND[item.color];
        return (
          <li key={item.id ?? i} className={cn('rounded-card p-7', c.soft)}>
            <span className={cn('grid size-14 place-items-center rounded-2xl bg-white', c.text)}>
              {numbered ? <span className="font-display text-2xl">{i + 1}</span> : <Icon name={item.icon} className="size-[26px]" />}
            </span>
            <h3 className="mt-6 text-[26px]">{item.title}</h3>
            {item.description && <p className="mt-2">{item.description}</p>}
          </li>
        );
      })}
    </ol>
  );
}
