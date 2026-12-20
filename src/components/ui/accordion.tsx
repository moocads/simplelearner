'use client';

import * as AccordionPrimitive from '@radix-ui/react-accordion';
import { Plus } from 'lucide-react';
import type { ComponentProps } from 'react';
import { cn } from '@/lib/utils';

export const Accordion = AccordionPrimitive.Root;

export function AccordionItem({ className, ...props }: ComponentProps<typeof AccordionPrimitive.Item>) {
  return <AccordionPrimitive.Item className={cn('rounded-3xl bg-white ring-1 ring-line data-[state=open]:ring-2 data-[state=open]:ring-magenta', className)} {...props} />;
}

export function AccordionTrigger({ className, children, ...props }: ComponentProps<typeof AccordionPrimitive.Trigger>) {
  return (
    <AccordionPrimitive.Header>
      <AccordionPrimitive.Trigger
        className={cn('group flex w-full items-center justify-between gap-6 px-6 py-5 text-left text-[18px] font-black text-ink', className)}
        {...props}
      >
        {children}
        <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-magenta-soft text-magenta-ink transition-transform group-data-[state=open]:rotate-45">
          <Plus aria-hidden className="size-5" />
        </span>
      </AccordionPrimitive.Trigger>
    </AccordionPrimitive.Header>
  );
}

export function AccordionContent({ className, children, ...props }: ComponentProps<typeof AccordionPrimitive.Content>) {
  return (
    <AccordionPrimitive.Content className="overflow-hidden" {...props}>
      <div className={cn('px-6 pb-6', className)}>{children}</div>
    </AccordionPrimitive.Content>
  );
}
