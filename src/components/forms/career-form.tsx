'use client';

import { useActionState } from 'react';
import { submitCareer, type FormState } from '@/app/actions';
import { FormError, SelectField, SpamFields, Submit, Success, TextAreaField, TextField } from './fields';

const initial: FormState = { status: 'idle' };

export function CareerForm({ positions }: { positions: string[] }) {
  const [state, action, pending] = useActionState(submitCareer, initial);
  if (state.status === 'success') return <Success state={state} title="Application received" />;
  const options = [...positions, 'General application'].map((p) => ({ value: p, label: p }));
  return (
    <form key={state.attempt} action={action} noValidate className="relative grid gap-5 sm:grid-cols-2">
      <SpamFields />
      <TextField name="name" label="Full Name" state={state} required autoComplete="name" className="sm:col-span-2" />
      <TextField name="email" type="email" label="Email" state={state} required autoComplete="email" />
      <TextField name="phone" type="tel" label="Phone Number" state={state} required autoComplete="tel" />
      <SelectField name="position" label="Position of Interest" state={state} options={options} placeholder="Choose a position" defaultValue="General application" className="sm:col-span-2" />
      <TextAreaField name="message" label="Message" state={state} className="sm:col-span-2" />
      <TextField name="resume" type="file" label="Résumé" state={state} required hint="PDF or Word document, up to 4 MB." className="sm:col-span-2"
        accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document" />
      <div className="space-y-4 sm:col-span-2">
        <FormError state={state} />
        <Submit pending={pending}>Submit Application</Submit>
      </div>
    </form>
  );
}
