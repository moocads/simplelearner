import Image from 'next/image';
import Link from 'next/link';
import { BRAND } from '@/lib/brand';
import type { Program } from '@/lib/types';
import { cn } from '@/lib/utils';

const HOME_PHOTOS: Record<Program['waitlistKey'], { src: string; alt: string }> = {
  infant: { src: '/images/infant-home.jpg', alt: 'Two young children sitting on a rug and drawing' },
  toddler: { src: '/images/toddler-home.jpg', alt: 'Toddlers sitting together and clapping' },
  preschool: { src: '/images/pre-school-home.jpg', alt: 'A teacher and preschool children raising their hands' },
};

/** Program card (homepage section 04). Age badges only show once the range is verified. */
export function ProgramCard({ program }: { program: Program }) {
  const c = BRAND[program.color ?? 'green'];
  const photo = HOME_PHOTOS[program.waitlistKey];
  return (
    <article className={cn('flex flex-col rounded-card px-5 pb-8 pt-5', c.soft)}>
      <div className="relative">
        <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[999px_999px_24px_24px]">
          <Image src={photo.src} alt={photo.alt} fill sizes="(min-width: 1024px) 380px, 100vw" className="object-cover" />
        </div>
        {program.ageRangeVerified && program.ageRange && (
          <span className={cn('absolute -bottom-[18px] left-5 z-10 rounded-full px-3.5 py-2 text-[13px] font-black text-white', c.deepBg)}>{program.ageRange}</span>
        )}
      </div>
      <div className="flex flex-1 flex-col px-3 pt-9">
        <h3 className="text-[30px] leading-[1.1]">{program.name}</h3>
        {program.summary && <p className="mb-5 mt-2.5 flex-1">{program.summary}</p>}
        <Link href={`/programs#${program.slug}`} className={cn('font-black hover:underline', c.text)}>
          Learn More →<span className="sr-only"> about {program.name}</span>
        </Link>
      </div>
    </article>
  );
}
