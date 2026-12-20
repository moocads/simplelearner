'use client';

import { useState, type ReactNode } from 'react';
import { cn } from '@/lib/utils';

/** Client-side category filter over article cards rendered on the server. */
export function BlogList({ items, categories }: { items: { key: string; category: string | null; card: ReactNode }[]; categories: { slug: string; name: string }[] }) {
  const [filter, setFilter] = useState('all');
  const used = categories.filter((c) => items.some((a) => a.category === c.slug));
  const visible = filter === 'all' ? items : items.filter((a) => a.category === filter);
  return (
    <>
      {used.length > 0 && (
        <div role="group" aria-label="Filter articles by category" className="mb-10 flex flex-wrap gap-2.5">
          {[{ slug: 'all', name: 'All' }, ...used].map((c) => (
            <button key={c.slug} type="button" aria-pressed={filter === c.slug} onClick={() => setFilter(c.slug)}
              className={cn('rounded-full px-5 py-2.5 font-black ring-2 transition', filter === c.slug ? 'bg-ink text-white ring-ink' : 'bg-white text-ink ring-line hover:ring-ink')}>
              {c.name}
            </button>
          ))}
        </div>
      )}
      <ul className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((a) => <li key={a.key}>{a.card}</li>)}
      </ul>
    </>
  );
}
