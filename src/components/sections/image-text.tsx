import Image from 'next/image';
import { CmsButton } from '@/components/ui/button';
import { Container, Prose, Section, SectionHeading } from '@/components/ui/layout';
import { Reveal } from '@/components/ui/reveal';
import type { ImageText } from '@/lib/types';
import { cn } from '@/lib/utils';

/** Photo + copy. Pass a local `src` such as `/images/photo.jpg`. Leave it empty to keep the colour placeholder. */
export function ImageTextSection({ data, src = '', alt = '', tone = 'white', eyebrowClassName = 'text-purple', placeholder = 'bg-blue-soft' }: {
  data: ImageText | undefined; src?: string; alt?: string; tone?: 'white' | 'cream' | 'yellow'; eyebrowClassName?: string; placeholder?: string;
}) {
  if (!data?.title && !data?.body) return null;
  const imageRight = data.imagePosition === 'right';
  return (
    <Section tone={tone}>
      <Container className="grid items-center gap-12 lg:grid-cols-2 lg:gap-[72px]">
        <Reveal className={cn('relative aspect-[5/4] overflow-hidden rounded-card', !src && placeholder, imageRight && 'lg:order-2')}>
          {src ? <Image src={src} alt={alt} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" /> : null}
        </Reveal>
        <div>
          <SectionHeading eyebrow={data.eyebrow} title={data.title} eyebrowClassName={eyebrowClassName} />
          <Prose text={data.body} className="mt-6" />
          {data.cta && <div className="mt-8"><CmsButton data={data.cta} /></div>}
        </div>
      </Container>
    </Section>
  );
}
