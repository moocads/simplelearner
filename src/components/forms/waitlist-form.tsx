'use client';

import Link from 'next/link';
import { useActionState } from 'react';
import { submitWaitlist, type FormState } from '@/app/actions';
import { ConsentField, FormError, SelectField, SpamFields, Submit, Success, TextField } from './fields';

const initial: FormState = { status: 'idle' };

export function WaitlistForm({ programs, privacyNotice }: { programs: { value: string; label: string }[]; privacyNotice: string | null }) {
  const [state, action, pending] = useActionState(submitWaitlist, initial);
  if (state.status === 'success') return <Success state={state} title="Request received" />;
  return (
    <form key={state.attempt} action={action} noValidate className="relative grid gap-5 sm:grid-cols-2">
      <SpamFields />
      <TextField name="parentName" label="Parent / Guardian Name" state={state} required autoComplete="name" />
      <TextField name="childName" label="Child’s Full Name" state={state} required autoComplete="off" />
      <TextField name="email" type="email" label="Email Address" state={state} required autoComplete="email" />
      <TextField name="phone" type="tel" label="Phone Number" state={state} required autoComplete="tel" />
      <TextField name="childDob" type="date" label="Child’s Date of Birth" state={state} required />
      <TextField name="startDate" type="date" label="Requested Start Date" state={state} required />
      <SelectField name="program" label="Preferred Program" state={state} required options={programs} placeholder="Choose a program" className="sm:col-span-2" />
      <div className="sm:col-span-2">
        <ConsentField name="consent" state={state}>
          {privacyNotice ?? 'I agree that Simple Learners may store this information to manage my waiting list request.'}{' '}
          See our <Link href="/privacy-policy" className="font-black text-magenta-ink underline">Privacy Policy</Link>.
        </ConsentField>
      </div>
      <div className="space-y-4 sm:col-span-2">
        <FormError state={state} />
        <Submit pending={pending}>Join Our Waiting List</Submit>
      </div>
    </form>
  );
}
