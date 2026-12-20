import type { BrandColor } from './types';

/** Literal class names per brand colour so Tailwind can see them. */
export const BRAND: Record<BrandColor, {
  solid: string; soft: string; tint: string; deepBg: string; text: string; eyebrow: string; onSolid: string; onSolidMuted: string;
}> = {
  magenta: { solid: 'bg-magenta', soft: 'bg-magenta-soft', tint: 'bg-magenta-tint', deepBg: 'bg-magenta-deep', text: 'text-magenta-ink', eyebrow: 'text-magenta', onSolid: 'text-white', onSolidMuted: 'text-white/80' },
  green: { solid: 'bg-green', soft: 'bg-green-soft', tint: 'bg-green-tint', deepBg: 'bg-green-deep', text: 'text-green-deep', eyebrow: 'text-green-deep', onSolid: 'text-green-ink', onSolidMuted: 'text-ink/70' },
  blue: { solid: 'bg-blue-strong', soft: 'bg-blue-soft', tint: 'bg-blue-tint', deepBg: 'bg-blue-deep', text: 'text-blue-deep', eyebrow: 'text-blue-deep', onSolid: 'text-white', onSolidMuted: 'text-white/85' },
  purple: { solid: 'bg-purple', soft: 'bg-purple-soft', tint: 'bg-purple-tint', deepBg: 'bg-purple-deep', text: 'text-purple-deep', eyebrow: 'text-purple', onSolid: 'text-white', onSolidMuted: 'text-white/80' },
  coral: { solid: 'bg-coral', soft: 'bg-coral-soft', tint: 'bg-coral-tint', deepBg: 'bg-coral-deep', text: 'text-coral-deep', eyebrow: 'text-coral-deep', onSolid: 'text-white', onSolidMuted: 'text-white/85' },
  yellow: { solid: 'bg-yellow', soft: 'bg-yellow-soft', tint: 'bg-yellow-tint', deepBg: 'bg-yellow-deep', text: 'text-yellow-deep', eyebrow: 'text-yellow-deep', onSolid: 'text-ink', onSolidMuted: 'text-ink/70' },
};

export const LOGO_BLOCKS: Array<{ letter: string; color: string; rotate: string }> = [
  { letter: 'S', color: 'bg-magenta', rotate: '-rotate-6' },
  { letter: 'I', color: 'bg-green', rotate: 'rotate-[4deg]' },
  { letter: 'M', color: 'bg-blue', rotate: '-rotate-3' },
  { letter: 'P', color: 'bg-purple', rotate: 'rotate-[5deg]' },
  { letter: 'L', color: 'bg-coral', rotate: '-rotate-[4deg]' },
  { letter: 'E', color: 'bg-yellow', rotate: 'rotate-3' },
];
