import { CmsButton } from '@/components/ui/button';
import { Container } from '@/components/ui/layout';
import type { Cta } from '@/lib/types';
import { cn } from '@/lib/utils';

/** Magenta "Book a Tour" panel (homepage section 10), reused as the CTA on inner pages. */
export function CtaPanel({ cta, sectionClassName }: { cta: Cta | undefined; sectionClassName?: string }) {
  if (!cta) return null;
  return (
    <section className={cn('px-0 pb-20 md:pb-[104px]', sectionClassName)}>
      <Container>
        <div className="relative overflow-hidden rounded-panel bg-magenta px-6 py-16 text-center md:px-12 md:py-[72px]">
          <span aria-hidden className="absolute -left-10 -top-10 size-40 rotate-[18deg] rounded-[40px] bg-white/12" />
          <span aria-hidden className="absolute -bottom-12 right-10 size-52 rounded-full bg-white/10" />
          <div className="relative">
            {cta.eyebrow && <p className="eyebrow mb-3.5 text-magenta-soft">{cta.eyebrow}</p>}
            <h2 className="text-[38px] leading-[1.06] text-white md:text-[56px]">{cta.title}</h2>
            {cta.body && <p className="mx-auto mb-9 mt-5 max-w-[560px] text-[19px] text-white">{cta.body}</p>}
            <div className="flex flex-wrap justify-center gap-3.5">
              <CmsButton data={cta.primaryButton} tone="onMagenta" />
              <CmsButton data={cta.secondaryButton} tone="onMagenta" />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
