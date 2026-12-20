import type { ComponentProps } from 'react';
import { cn } from '@/lib/utils';

export const controlClass =
  'block w-full rounded-2xl border-2 border-line bg-white px-4 py-3.5 text-[16px] text-ink placeholder:text-muted/70 transition-colors focus:border-magenta focus:outline-none focus-visible:outline-none aria-[invalid=true]:border-coral-deep';

export function Label({ className, ...props }: ComponentProps<'label'>) {
  return <label className={cn('mb-1.5 block text-[15px] font-black text-ink', className)} {...props} />;
}
export function Input({ className, ...props }: ComponentProps<'input'>) {
  return <input className={cn(controlClass, className)} {...props} />;
}
export function Textarea({ className, ...props }: ComponentProps<'textarea'>) {
  return <textarea className={cn(controlClass, 'min-h-32', className)} {...props} />;
}
export function NativeSelect({ className, ...props }: ComponentProps<'select'>) {
  return (
    <select
      className={cn(controlClass, "appearance-none bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 24 24%22 fill=%22none%22 stroke=%22%23231A33%22 stroke-width=%222.5%22><path d=%22m6 9 6 6 6-6%22/></svg>')] bg-[length:18px] bg-[right_1rem_center] bg-no-repeat pr-11", className)}
      {...props}
    />
  );
}
