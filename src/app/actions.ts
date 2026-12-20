'use server';

import { headers } from 'next/headers';
import { rateLimit } from '@/lib/rate-limit';
import { STRAPI_URL } from '@/lib/media';

export type FormState = {
  status: 'idle' | 'success' | 'error';
  message?: string;
  errors?: Record<string, string>;
  values?: Record<string, string>;
  /** Changes on every failed submit so the form remounts with the returned values. */
  attempt?: number;
  /** Analytics event to fire on success (event name only — no personal data). */
  event?: 'waitlist_submit' | 'tour_inquiry_submit' | 'contact_submit' | 'career_application_submit';
};

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const DATE = /^\d{4}-\d{2}-\d{2}$/;
const PROGRAMS = ['infant', 'toddler', 'preschool'];
const INQUIRY_TYPES = ['general', 'book_a_tour', 'enrollment', 'other'];
const RESUME_TYPES = new Set(['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document']);
const MAX_RESUME_BYTES = 4 * 1024 * 1024; // under Vercel's 4.5 MB request limit
const MIN_FILL_MS = 3000;

const read = (form: FormData, fields: string[]) => Object.fromEntries(fields.map((f) => [f, String(form.get(f) ?? '').trim()]));
const phoneOk = (v: string) => { const d = v.replace(/\D/g, ''); return d.length >= 10 && d.length <= 15; };

class Errors {
  map: Record<string, string> = {};
  required(values: Record<string, string>, fields: Record<string, string>) {
    for (const [f, label] of Object.entries(fields)) if (!values[f]) this.map[f] = `Please enter ${label}.`;
  }
  check(ok: boolean, field: string, message: string) { if (!ok && !this.map[field]) this.map[field] = message; }
  get any() { return Object.keys(this.map).length > 0; }
}

/** Honeypot + minimum fill time + per-IP rate limit. Returns a state to short-circuit with, or null. */
async function guard(form: FormData, bucket: string): Promise<FormState | null> {
  const startedAt = Number(form.get('startedAt') ?? 0);
  if (String(form.get('website') ?? '') !== '' || (startedAt && Date.now() - startedAt < MIN_FILL_MS)) {
    return { status: 'success', message: 'Thank you.' }; // look successful to bots
  }
  const h = await headers();
  const ip = h.get('x-forwarded-for')?.split(',')[0]?.trim() || h.get('x-real-ip') || 'unknown';
  if (!rateLimit(`${bucket}:${ip}`)) {
    return { status: 'error', message: 'Too many submissions from your connection. Please wait a few minutes, or call or email us directly.', attempt: Date.now() };
  }
  return null;
}

const invalid = (errors: Errors, values: Record<string, string>): FormState =>
  ({ status: 'error', message: 'Please check the highlighted fields.', errors: errors.map, values, attempt: Date.now() });
const failed = (values: Record<string, string>): FormState =>
  ({ status: 'error', message: 'Sorry, we couldn’t send your form just now. Please try again, or call or email us directly.', values, attempt: Date.now() });

async function strapiCreate(collection: string, data: Record<string, unknown>) {
  const res = await fetch(`${STRAPI_URL}/api/${collection}`, {
    method: 'POST',
    headers: { 'content-type': 'application/json', authorization: `Bearer ${process.env.STRAPI_API_TOKEN}` },
    body: JSON.stringify({ data }),
    signal: AbortSignal.timeout(10000),
  });
  if (!res.ok) throw new Error(`Strapi ${res.status}: ${(await res.text()).slice(0, 300)}`);
}

export async function submitWaitlist(_: FormState, form: FormData): Promise<FormState> {
  const values = read(form, ['parentName', 'childName', 'email', 'phone', 'childDob', 'startDate', 'program', 'consent']);
  const blocked = await guard(form, 'waitlist');
  if (blocked) return { ...blocked, values };

  const e = new Errors();
  e.required(values, {
    parentName: 'your name', childName: 'your child’s full name', email: 'your email address', phone: 'your phone number',
    childDob: 'your child’s date of birth', startDate: 'a requested start date', program: 'a preferred program',
  });
  e.check(EMAIL.test(values.email), 'email', 'Please enter a valid email address.');
  e.check(phoneOk(values.phone), 'phone', 'Please enter a phone number including area code.');
  e.check(DATE.test(values.childDob) && new Date(values.childDob) <= new Date(), 'childDob', 'Please enter a valid date of birth.');
  e.check(DATE.test(values.startDate), 'startDate', 'Please enter a valid start date.');
  e.check(PROGRAMS.includes(values.program), 'program', 'Please choose a program.');
  e.check(values.consent === 'yes', 'consent', 'Please confirm you agree to the privacy notice.');
  if (e.any) return invalid(e, values);

  try {
    const { consent, ...rest } = values;
    await strapiCreate('waitlist-applications', { ...rest, consent: consent === 'yes' });
  } catch (error) {
    console.error('[waitlist]', error);
    return failed(values);
  }
  return {
    status: 'success',
    event: 'waitlist_submit',
    message: 'Thank you — your request has been received. We’ve sent a confirmation to your email, and our team will contact you when a space becomes available. Joining the waiting list does not guarantee enrolment.',
  };
}

export async function submitContact(_: FormState, form: FormData): Promise<FormState> {
  const values = read(form, ['name', 'email', 'phone', 'inquiryType', 'message']);
  const blocked = await guard(form, 'contact');
  if (blocked) return { ...blocked, values };

  const e = new Errors();
  e.required(values, { name: 'your full name', email: 'your email address', message: 'a message' });
  e.check(EMAIL.test(values.email), 'email', 'Please enter a valid email address.');
  e.check(!values.phone || phoneOk(values.phone), 'phone', 'Please enter a phone number including area code.');
  e.check(INQUIRY_TYPES.includes(values.inquiryType), 'inquiryType', 'Please choose an inquiry type.');
  e.check(values.message.length <= 5000, 'message', 'Please keep your message under 5,000 characters.');
  if (e.any) return invalid(e, values);

  try {
    await strapiCreate('contact-inquiries', { ...values, phone: values.phone || null });
  } catch (error) {
    console.error('[contact]', error);
    return failed(values);
  }
  const tour = values.inquiryType === 'book_a_tour';
  return {
    status: 'success',
    event: tour ? 'tour_inquiry_submit' : 'contact_submit',
    message: tour
      ? 'Thank you! We’ve received your tour request and will contact you to arrange a time that works for you.'
      : 'Thank you for reaching out. Our team will get back to you as soon as possible.',
  };
}

export async function submitCareer(_: FormState, form: FormData): Promise<FormState> {
  const values = read(form, ['name', 'email', 'phone', 'position', 'message']);
  const blocked = await guard(form, 'career');
  if (blocked) return { ...blocked, values };

  const resume = form.get('resume');
  const hasResume = resume instanceof File && resume.size > 0;
  const e = new Errors();
  e.required(values, { name: 'your full name', email: 'your email address', phone: 'your phone number' });
  e.check(EMAIL.test(values.email), 'email', 'Please enter a valid email address.');
  e.check(phoneOk(values.phone), 'phone', 'Please enter a phone number including area code.');
  e.check(hasResume, 'resume', 'Please attach your résumé.');
  if (hasResume) {
    e.check(RESUME_TYPES.has(resume.type), 'resume', 'Please upload a PDF or Word document.');
    e.check(resume.size <= MAX_RESUME_BYTES, 'resume', 'Please upload a file smaller than 4 MB.');
  }
  if (e.any) return invalid(e, values);

  try {
    const upload = new FormData();
    upload.append('files', resume as File, (resume as File).name);
    const res = await fetch(`${STRAPI_URL}/api/upload`, {
      method: 'POST',
      headers: { authorization: `Bearer ${process.env.STRAPI_API_TOKEN}` },
      body: upload,
      signal: AbortSignal.timeout(30000),
    });
    if (!res.ok) throw new Error(`Upload ${res.status}: ${(await res.text()).slice(0, 300)}`);
    const [file] = (await res.json()) as Array<{ id: number }>;
    await strapiCreate('career-applications', { ...values, position: values.position || 'General application', message: values.message || null, resume: file.id });
  } catch (error) {
    console.error('[career]', error);
    return failed(values);
  }
  return { status: 'success', event: 'career_application_submit', message: 'Thank you for applying. Our team will review your application and contact you if there’s a suitable opportunity.' };
}
