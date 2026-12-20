'use client';

import { useActionState } from 'react';
import { submitContact, type FormState } from '@/app/actions';
import { FormError, SelectField, SpamFields, Submit, Success, TextAreaField, TextField } from './fields';

const initial: FormState = { status: 'idle' };
const TYPES = [
  { value: 'general', label: 'General Inquiry' },
  { value: 'book_a_tour', label: 'Book a Tour' },
  { value: 'enrollment', label: 'Enrolment Inquiry' },
  { value: 'other', label: 'Other' },
];
export const SUBJECT_TO_TYPE: Record<string, string> = { 'book-a-tour': 'book_a_tour', enrollment: 'enrollment', enrolment: 'enrollment' };

/** `preset` comes from ?subject= (read on the server) so the form is in the HTML. */
export function ContactForm({ preset = 'general' }: { preset?: string }) {
  const [state, action, pending] = useActionState(submitContact, initial);
  if (state.status === 'success') return <Success state={state} title="Message sent" />;
  return (
    <form key={state.attempt} action={action} noValidate className="relative grid gap-5 sm:grid-cols-2">
      <SpamFields />
      <TextField name="name" label="Full Name" state={state} required autoComplete="name" className="sm:col-span-2" />
      <TextField name="email" type="email" label="Email Address" state={state} required autoComplete="email" />
      <TextField name="phone" type="tel" label="Phone Number" state={state} autoComplete="tel" />
      <SelectField name="inquiryType" label="Inquiry Type" state={state} required options={TYPES} placeholder="Choose one" defaultValue={preset} className="sm:col-span-2" />
      <TextAreaField name="message" label="Message" state={state} required className="sm:col-span-2"
        placeholder={preset === 'book_a_tour' ? 'Let us know which days and times usually work best for you.' : undefined} />
      <div className="space-y-4 sm:col-span-2">
        <FormError state={state} />
        <Submit pending={pending}>Send Message</Submit>
      </div>
    </form>
  );
}
