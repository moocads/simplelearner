import type { ReactNode } from 'react';

export function EmptyState({ title, body, action }: { title: string; body?: string; action?: ReactNode }) {
  return (
    <div className="rounded-card bg-white px-6 py-16 text-center ring-1 ring-line">
      <span aria-hidden className="mx-auto flex w-fit gap-1.5">
        <span className="size-5 -rotate-6 rounded-md bg-magenta" /><span className="size-5 rotate-6 rounded-md bg-green" /><span className="size-5 -rotate-3 rounded-md bg-yellow" />
      </span>
      <p className="mt-6 font-display text-[30px] text-ink">{title}</p>
      {body && <p className="mx-auto mt-2 max-w-[460px]">{body}</p>}
      {action && <div className="mt-7">{action}</div>}
    </div>
  );
}
