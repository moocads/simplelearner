'use client';

import { CheckCircle2, LoaderCircle } from 'lucide-react';
import { useEffect, useRef, type ComponentProps, type ReactNode } from 'react';
import type { FormState } from '@/app/actions';
import { Input, Label, NativeSelect, Textarea } from '@/components/ui/form';
import { track } from '@/lib/track';
import { cn } from '@/lib/utils';

type Base = { name: string; label: string; state: FormState; required?: boolean; hint?: string; className?: string };

const describedBy = (name: string, state: FormState, hint?: string) => (state.errors?.[name] ? `${name}-error` : hint ? `${name}-hint` : undefined);

function Field({ name, label, state, required, hint, className, children }: Base & { children: ReactNode }) {
  const error = state.errors?.[name];
  return (
    <div className={className}>
      <Label htmlFor={name}>{label}{required && <span aria-hidden className="text-magenta"> *</span>}</Label>
      {children}
      {hint && !error && <p id={`${name}-hint`} className="mt-1.5 text-sm text-muted">{hint}</p>}
      {error && <p id={`${name}-error`} className="mt-1.5 text-sm font-black text-coral-deep">{error}</p>}
    </div>
  );
}

export function TextField({ name, label, state, required, hint, className, ...props }: Base & ComponentProps<'input'>) {
  return (
    <Field {...{ name, label, state, required, hint, className }}>
      <Input id={name} name={name} required={required} aria-required={required} defaultValue={props.type === 'file' ? undefined : state.values?.[name] ?? props.defaultValue}
        aria-invalid={state.errors?.[name] ? true : undefined} aria-describedby={describedBy(name, state, hint)} {...props} />
    </Field>
  );
}

export function TextAreaField({ name, label, state, required, hint, className, ...props }: Base & ComponentProps<'textarea'>) {
  return (
    <Field {...{ name, label, state, required, hint, className }}>
      <Textarea id={name} name={name} required={required} aria-required={required} defaultValue={state.values?.[name]}
        aria-invalid={state.errors?.[name] ? true : undefined} aria-describedby={describedBy(name, state, hint)} {...props} />
    </Field>
  );
}

export function SelectField({ name, label, state, required, hint, className, options, placeholder, defaultValue }: Base & {
  options: { value: string; label: string }[]; placeholder: string; defaultValue?: string;
}) {
  return (
    <Field {...{ name, label, state, required, hint, className }}>
      <NativeSelect id={name} name={name} required={required} aria-required={required} defaultValue={state.values?.[name] ?? defaultValue ?? ''}
        aria-invalid={state.errors?.[name] ? true : undefined} aria-describedby={describedBy(name, state, hint)}>
        <option value="" disabled>{placeholder}</option>
        {options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
      </NativeSelect>
    </Field>
  );
}

export function ConsentField({ name, state, children }: { name: string; state: FormState; children: ReactNode }) {
  const error = state.errors?.[name];
  return (
    <div>
      <label className="flex cursor-pointer items-start gap-3 rounded-2xl bg-cream p-4 text-[15px]">
        <input type="checkbox" name={name} value="yes" defaultChecked={state.values?.[name] === 'yes'} required aria-required
          aria-invalid={error ? true : undefined} aria-describedby={error ? `${name}-error` : undefined}
          className="mt-1 size-5 shrink-0 accent-magenta" />
        <span>{children}</span>
      </label>
      {error && <p id={`${name}-error`} className="mt-1.5 text-sm font-black text-coral-deep">{error}</p>}
    </div>
  );
}

/** Honeypot (bots fill it) + the time the form was rendered (bots submit instantly). */
export function SpamFields() {
  const started = useRef<HTMLInputElement>(null);
  // Set after mount (not during prerender); an empty value simply skips the timing check.
  useEffect(() => { if (started.current) started.current.value = String(Date.now()); }, []);
  return (
    <>
      <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label>Website <input type="text" name="website" tabIndex={-1} autoComplete="off" defaultValue="" /></label>
      </div>
      <input ref={started} type="hidden" name="startedAt" defaultValue="" />
    </>
  );
}

export function FormError({ state }: { state: FormState }) {
  if (state.status !== 'error' || !state.message) return null;
  return <p role="alert" className="rounded-2xl bg-coral-soft px-5 py-4 font-black text-coral-deep">{state.message}</p>;
}

export function Submit({ pending, children, className }: { pending: boolean; children: ReactNode; className?: string }) {
  return (
    <button type="submit" disabled={pending}
      className={cn('inline-flex min-h-14 w-full items-center justify-center gap-2 rounded-full bg-magenta px-8 text-[17px] font-black text-white shadow-[0_5px_0_var(--color-magenta-deep)] transition hover:bg-magenta-hover active:translate-y-[3px] active:shadow-[0_2px_0_var(--color-magenta-deep)] disabled:cursor-wait disabled:opacity-80 sm:w-auto', className)}>
      {pending && <LoaderCircle aria-hidden className="size-5 animate-spin" />}
      {pending ? 'Sending…' : children}
    </button>
  );
}

export function Success({ state, title }: { state: FormState; title: string }) {
  useEffect(() => { if (state.event) track(state.event); }, [state.event]);
  return (
    <div role="status" className="rounded-card bg-green-soft px-7 py-14 text-center">
      <CheckCircle2 aria-hidden className="mx-auto size-14 text-green-deep" />
      <p className="mt-5 font-display text-[30px] text-ink">{title}</p>
      {state.message && <p className="mx-auto mt-3 max-w-[520px]">{state.message}</p>}
    </div>
  );
}
