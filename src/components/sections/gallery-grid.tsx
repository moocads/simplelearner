'use client';

import Image from 'next/image';
import * as Dialog from '@radix-ui/react-dialog';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { useMemo, useState } from 'react';
import type { GalleryCategory, GalleryImage } from '@/lib/types';
import { cn } from '@/lib/utils';

/** Category filter, lazy-loaded grid and accessible lightbox. Image URLs are resolved on the server. */
export function GalleryGrid({ images, categories }: { images: (GalleryImage & { src: string })[]; categories: GalleryCategory[] }) {
  const [filter, setFilter] = useState('all');
  const [index, setIndex] = useState<number | null>(null);
  const visible = useMemo(() => (filter === 'all' ? images : images.filter((i) => i.category?.slug === filter)), [images, filter]);
  const used = categories.filter((c) => images.some((i) => i.category?.slug === c.slug));
  const current = index === null ? null : visible[index];
  const step = (d: number) => setIndex((i) => (i === null ? i : (i + d + visible.length) % visible.length));

  return (
    <>
      {used.length > 0 && (
        <div role="group" aria-label="Filter photos" className="mb-10 flex flex-wrap gap-2.5">
          {[{ slug: 'all', name: 'All' }, ...used].map((c) => (
            <button key={c.slug} type="button" aria-pressed={filter === c.slug} onClick={() => { setFilter(c.slug); setIndex(null); }}
              className={cn('rounded-full px-5 py-2.5 font-black ring-2 transition', filter === c.slug ? 'bg-ink text-white ring-ink' : 'bg-white text-ink ring-line hover:ring-ink')}>
              {c.name}
            </button>
          ))}
        </div>
      )}
      <ul className="columns-1 gap-5 sm:columns-2 lg:columns-3">
        {visible.map((img, i) => (
          <li key={img.documentId} className="mb-5 break-inside-avoid">
            <button type="button" onClick={() => setIndex(i)} className="group block w-full overflow-hidden rounded-card text-left">
              <Image src={img.src} alt={img.image.alternativeText ?? img.title} width={img.image.width ?? 1200} height={img.image.height ?? 900}
                sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw" className="h-auto w-full transition duration-500 group-hover:scale-[1.03]" />
              <span className="sr-only">Open photo: {img.title}</span>
            </button>
            {img.caption && <p className="mt-2 px-1 text-[15px]">{img.caption}</p>}
          </li>
        ))}
      </ul>
      <Dialog.Root open={current !== null} onOpenChange={(o) => !o && setIndex(null)}>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-50 bg-ink/90" />
          <Dialog.Content className="fixed inset-0 z-50 grid place-items-center p-4 md:p-12" onKeyDown={(e) => { if (e.key === 'ArrowRight') step(1); if (e.key === 'ArrowLeft') step(-1); }}>
            {current && (
              <figure className="relative flex max-h-full w-full max-w-5xl flex-col items-center">
                <Image src={current.src} alt={current.image.alternativeText ?? current.title} width={current.image.width ?? 1600} height={current.image.height ?? 1200}
                  sizes="100vw" className="max-h-[78vh] w-auto rounded-3xl object-contain" />
                <figcaption className="mt-4 text-center text-white">
                  <Dialog.Title className="font-display text-2xl text-white">{current.title}</Dialog.Title>
                  <Dialog.Description className={cn('text-white/80', !current.caption && 'sr-only')}>{current.caption ?? `Photo ${index! + 1} of ${visible.length}`}</Dialog.Description>
                </figcaption>
              </figure>
            )}
            <Dialog.Close className="absolute right-4 top-4 grid size-12 place-items-center rounded-full bg-white text-ink" aria-label="Close"><X aria-hidden className="size-5" /></Dialog.Close>
            {visible.length > 1 && (
              <>
                <button type="button" onClick={() => step(-1)} className="absolute left-4 top-1/2 grid size-12 -translate-y-1/2 place-items-center rounded-full bg-white text-ink" aria-label="Previous photo"><ChevronLeft aria-hidden /></button>
                <button type="button" onClick={() => step(1)} className="absolute right-4 top-1/2 grid size-12 -translate-y-1/2 place-items-center rounded-full bg-white text-ink" aria-label="Next photo"><ChevronRight aria-hidden /></button>
              </>
            )}
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </>
  );
}
