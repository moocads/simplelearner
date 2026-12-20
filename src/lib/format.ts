const TZ = 'America/Toronto';

export function formatDate(value: string | null | undefined, opts: Intl.DateTimeFormatOptions = { dateStyle: 'long' }) {
  if (!value) return '';
  const date = /^\d{4}-\d{2}-\d{2}$/.test(value) ? new Date(`${value}T12:00:00`) : new Date(value);
  return new Intl.DateTimeFormat('en-CA', { timeZone: TZ, ...opts }).format(date);
}

export function formatEventDate(start: string, end?: string | null) {
  const day = formatDate(start, { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' });
  const time = (v: string) => formatDate(v, { hour: 'numeric', minute: '2-digit' });
  if (!end) return `${day} · ${time(start)}`;
  return formatDate(start) === formatDate(end)
    ? `${day} · ${time(start)} – ${time(end)}`
    : `${day} – ${formatDate(end, { month: 'long', day: 'numeric', year: 'numeric' })}`;
}

export const telHref = (phone: string) => `tel:+1${phone.replace(/\D/g, '').replace(/^1(?=\d{10}$)/, '')}`;
export const paragraphs = (text: string | null | undefined) => (text ?? '').split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean);
export const lines = (text: string | null | undefined) => (text ?? '').split('\n').map((l) => l.trim()).filter(Boolean);

export const EMPLOYMENT_LABEL = { full_time: 'Full-time', part_time: 'Part-time', supply: 'Supply', contract: 'Contract' } as const;
