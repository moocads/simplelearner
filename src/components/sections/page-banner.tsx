import type { ReactNode } from 'react';
import Image from 'next/image';
import type { PageHero } from '@/lib/types';
import { cn } from '@/lib/utils';
import { AccentTitle, Container, Eyebrow } from '@/components/ui/layout';

/** Inner-page banner in the homepage hero's language: cream, organic photo blob, floating blocks, wave. */
export function PageBanner({ hero, fallbackTitle, children, eyebrowClassName = 'text-green-deep', src = '', alt = '' }: {
  hero: PageHero | undefined; fallbackTitle: string; children?: ReactNode; eyebrowClassName?: string; src?: string; alt?: string;
}) {
  const title = hero?.title ?? fallbackTitle;
  return (
    <section className="relative overflow-hidden px-0 pb-24 pt-14 md:pb-28 md:pt-16">
      <Container className={cn('relative grid items-center gap-12', src && 'lg:grid-cols-[1.1fr_1fr]')}>
        <div className={cn('relative z-10', !src && 'mx-auto max-w-[760px] text-center')}>
          {hero?.eyebrow && <Eyebrow className={eyebrowClassName}>{hero.eyebrow}</Eyebrow>}
          <h1 className="text-[44px] leading-[1.04] md:text-[64px]"><AccentTitle text={title} /></h1>
          {hero?.subtitle && <p className={cn('mt-5 text-[19px]', !src && 'mx-auto max-w-[600px]')}>{hero.subtitle}</p>}
          {children && <div className={cn('mt-8 flex flex-wrap gap-3.5', !src && 'justify-center')}>{children}</div>}
        </div>
        {src && (
          <div className="relative min-h-[340px]">
            <div aria-hidden className="absolute inset-[16px_0_0_24px] rounded-[58%_42%_52%_48%/46%_54%_46%_54%] bg-magenta-soft" />
            <div className="absolute inset-[0_20px_24px_0] overflow-hidden rounded-[48%_52%_44%_56%/55%_45%_55%_45%]">
              <Image src={src} alt={alt} fill preload sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" />
            </div>
          </div>
        )}
      </Container>
      {!src && (
        <>
          <span aria-hidden className="absolute left-[8%] top-16 hidden size-12 -rotate-[8deg] rounded-[14px] bg-yellow motion-safe:animate-bob [--r:-8deg] md:block" />
          <span aria-hidden className="absolute bottom-24 right-[9%] hidden size-10 rotate-[10deg] rounded-[12px] bg-blue motion-safe:animate-bob [--r:10deg] [animation-delay:.8s] md:block" />
          <span aria-hidden className="absolute right-[16%] top-20 hidden size-7 rotate-6 rounded-[8px] bg-green motion-safe:animate-bob [--r:6deg] [animation-delay:.4s] md:block" />
        </>
      )}
      <Wave />
    </section>
  );
}

export function Wave({ fill = '#fff' }: { fill?: string }) {
  return (
    <svg viewBox="0 0 1440 80" preserveAspectRatio="none" aria-hidden className="absolute bottom-0 left-0 h-12 w-full md:h-20">
      <path d="M0 50 C 240 10, 420 90, 720 46 S 1200 10, 1440 50 V80 H0Z" fill={fill} />
    </svg>
  );
}
