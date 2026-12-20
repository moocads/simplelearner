import Image from 'next/image';
import type { Media } from '@/lib/types';
import { cn } from '@/lib/utils';

/** Site logo used in the header and footer. `light` adds a cream backing so the black wordmark stays readable on the dark footer. */
export function Logo({ light, className }: { logo?: Media | null; light?: boolean; className?: string }) {
  return (
    <Image
      src="/simple-learner-logo-v5.png"
      alt="Simple Learners"
      width={4893}
      height={2330}
      preload
      className={cn('h-16 w-auto', light && 'rounded-xl bg-cream px-2 py-1', className)}
    />
  );
}
