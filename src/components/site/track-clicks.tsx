'use client';

import { useEffect } from 'react';
import { track, type TrackEvent } from '@/lib/track';

/** Tracks clicks on any element with data-track="phone_click" | "email_click". */
export function TrackClicks() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const el = (e.target as HTMLElement).closest<HTMLElement>('[data-track]');
      if (el?.dataset.track) track(el.dataset.track as TrackEvent);
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);
  return null;
}
