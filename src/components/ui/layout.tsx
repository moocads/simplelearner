import type { ComponentProps, ReactNode } from 'react';
import { cn } from '@/lib/utils';
import { paragraphs } from '@/lib/format';

export function Container({ className, ...props }: ComponentProps<'div'>) {
  return <div className={cn('mx-auto w-full max-w-[1200px] px-6', className)} {...props} />;
}

const SECTION_BG = {
  cream: 'bg-cream',
  white: 'bg-white',
  plum: 'bg-plum',
  yellow: 'bg-yellow-soft',
} as const;

export function Section({ tone = 'cream', className, children, ...props }: ComponentProps<'section'> & { tone?: keyof typeof SECTION_BG }) {
  return (
    <section className={cn('px-0 py-20 md:py-[104px]', SECTION_BG[tone], className)} {...props}>
      {children}
    </section>
  );
}

export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return <p className={cn('eyebrow mb-3.5 text-magenta', className)}>{children}</p>;
}

/** Eyebrow + Caprasimo heading + optional intro, as used throughout the design. */
export function SectionHeading({ eyebrow, title, intro, eyebrowClassName, align = 'left', as: Tag = 'h2', size = 'lg', className, light }: {
  eyebrow?: string | null; title?: ReactNode; intro?: string | null; eyebrowClassName?: string; align?: 'left' | 'center';
  as?: 'h1' | 'h2'; size?: 'md' | 'lg' | 'xl'; className?: string; light?: boolean;
}) {
  if (!title && !eyebrow) return null;
  const sizes = { md: 'text-[34px] md:text-[48px] leading-[1.1]', lg: 'text-[36px] md:text-[52px] leading-[1.08]', xl: 'text-[42px] md:text-[64px] leading-[1.04]' };
  return (
    <div className={cn(align === 'center' && 'mx-auto max-w-[640px] text-center', className)}>
      {eyebrow && <Eyebrow className={eyebrowClassName}>{eyebrow}</Eyebrow>}
      {title && <Tag className={cn(sizes[size], light && 'text-white')}>{title}</Tag>}
      {intro && <p className={cn('mt-5', light ? 'text-plum-text' : 'text-body')}>{intro}</p>}
    </div>
  );
}

export function Prose({ text, className }: { text: string | null | undefined; className?: string }) {
  const parts = paragraphs(text);
  if (!parts.length) return null;
  return <div className={cn('space-y-4', className)}>{parts.map((p, i) => <p key={i}>{p}</p>)}</div>;
}

/** Renders "Line one.\n**Accent** line two." — the CMS convention for headings with a magenta word. */
export function AccentTitle({ text }: { text: string }) {
  return (
    <>
      {text.split('\n').map((line, i, all) => (
        <span key={i}>
          {line.split(/(\*\*[^*]+\*\*)/g).map((part, j) =>
            part.startsWith('**') ? <span key={j} className="text-magenta">{part.slice(2, -2)}</span> : part,
          )}
          {i < all.length - 1 && <br />}
        </span>
      ))}
    </>
  );
}

export const plainTitle = (text: string | null | undefined) => (text ?? '').replace(/\*\*/g, '').replace(/\n/g, ' ');
