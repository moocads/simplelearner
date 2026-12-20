import Image from 'next/image';
import { mediaUrl } from '@/lib/media';
import type { Media } from '@/lib/types';
import { cn } from '@/lib/utils';

/**
 * Fills its frame with a static `src` or a CMS image. With neither, shows a
 * soft brand-coloured placeholder.
 */
export function ImageFrame({ media, src: srcProp, className, placeholder = 'bg-blue-soft', sizes = '(min-width: 1024px) 50vw, 100vw', priority, alt }: {
  media?: Media | null; src?: string; className?: string; placeholder?: string; sizes?: string; priority?: boolean; alt?: string;
}) {
  const src = srcProp || mediaUrl(media);
  return (
    <div className={cn('relative overflow-hidden', !src && placeholder, className)}>
      {src ? (
        <Image src={src} alt={alt ?? media?.alternativeText ?? ''} fill sizes={sizes} priority={priority} className="object-cover" />
      ) : (
        <span aria-hidden className="absolute inset-0 grid place-items-center">
          <span className="flex gap-1.5 opacity-40">
            <span className="size-4 -rotate-6 rounded-[5px] bg-white" />
            <span className="size-4 rotate-6 rounded-[5px] bg-white" />
            <span className="size-4 -rotate-3 rounded-[5px] bg-white" />
          </span>
        </span>
      )}
    </div>
  );
}

/** Natural-size image (articles, gallery masonry). */
export function CmsImage({ media, className, sizes = '100vw', priority }: { media: Media | null | undefined; className?: string; sizes?: string; priority?: boolean }) {
  const src = mediaUrl(media);
  if (!src || !media?.width || !media.height) return null;
  return <Image src={src} alt={media.alternativeText ?? ''} width={media.width} height={media.height} sizes={sizes} priority={priority} className={className} />;
}
