export type TrackEvent = 'waitlist_submit' | 'tour_inquiry_submit' | 'contact_submit' | 'career_application_submit' | 'phone_click' | 'email_click';

type DataLayerWindow = Window & { dataLayer?: unknown[]; gtag?: (...args: unknown[]) => void };

/** Sends a conversion event name only — never form contents or other personal data. */
export function track(event: TrackEvent) {
  if (typeof window === 'undefined') return;
  const w = window as DataLayerWindow;
  if (typeof w.gtag === 'function') w.gtag('event', event);
  else (w.dataLayer ??= []).push({ event });
}
