import Link from 'next/link';
import { Slot } from '@radix-ui/react-slot';
import { cva, type VariantProps } from 'class-variance-authority';
import type { ComponentProps } from 'react';
import { cn } from '@/lib/utils';

/** Buttons from the approved homepage design: chunky pills with a pressed "block" shadow. */
export const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 rounded-full font-black whitespace-nowrap transition-[transform,box-shadow,background-color,color] focus-visible:outline-offset-4 disabled:pointer-events-none disabled:opacity-70',
  {
    variants: {
      variant: {
        primary: 'bg-magenta text-white shadow-[0_5px_0_var(--color-magenta-deep)] hover:bg-magenta-hover hover:text-white active:translate-y-[3px] active:shadow-[0_2px_0_var(--color-magenta-deep)]',
        outline: 'border-2 border-ink bg-white text-ink hover:bg-ink hover:text-white',
        dark: 'bg-ink text-white hover:bg-plum hover:text-white',
        white: 'bg-white text-ink shadow-[0_5px_0_var(--color-magenta-deep)] hover:text-magenta active:translate-y-[3px] active:shadow-[0_2px_0_var(--color-magenta-deep)]',
        'outline-white': 'border-2 border-white text-white hover:bg-white hover:text-magenta',
        link: 'rounded-none border-b-[3px] border-magenta px-0 pb-1 text-ink hover:text-magenta',
      },
      size: {
        md: 'min-h-11 px-[22px] text-[15px]',
        lg: 'min-h-14 px-[30px] text-[17px]',
        none: 'text-[17px]',
      },
    },
    compoundVariants: [{ variant: 'link', className: 'min-h-0 px-0' }],
    defaultVariants: { variant: 'primary', size: 'lg' },
  },
);

type Variants = VariantProps<typeof buttonVariants>;

export function Button({ className, variant, size, asChild, ...props }: ComponentProps<'button'> & Variants & { asChild?: boolean }) {
  const Comp = asChild ? Slot : 'button';
  return <Comp className={cn(buttonVariants({ variant, size }), className)} {...props} />;
}

export function ButtonLink({ className, variant, size, href, children, ...props }: ComponentProps<typeof Link> & Variants) {
  const link = variant === 'link';
  return (
    <Link href={href} className={cn(buttonVariants({ variant, size: link ? 'none' : size }), className)} {...props}>
      {children}
      {link && <span aria-hidden>→</span>}
    </Link>
  );
}

/** Maps a CMS button (primary | secondary | link) to the design's variants. */
export function CmsButton({ data, tone = 'light', size, className }: {
  data: { label: string; href: string; variant: 'primary' | 'secondary' | 'link' } | null | undefined;
  tone?: 'light' | 'onMagenta';
  size?: Variants['size'];
  className?: string;
}) {
  if (!data) return null;
  const map = tone === 'onMagenta'
    ? { primary: 'white', secondary: 'outline-white', link: 'link' } as const
    : { primary: 'primary', secondary: 'outline', link: 'link' } as const;
  return <ButtonLink href={data.href} variant={map[data.variant ?? 'primary']} size={size} className={className}>{data.label}</ButtonLink>;
}
