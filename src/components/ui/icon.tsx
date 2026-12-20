import {
  Apple, BookOpen, CircleCheck, Clock, FileText, Heart, House, Leaf, Mail, MapPin, Music, Palette, Phone, Shapes,
  ShieldCheck, Star, Sun, Users, UsersRound, Utensils, type LucideIcon,
} from 'lucide-react';
import type { IconName } from '@/lib/types';

const ICONS: Record<IconName, LucideIcon> = {
  heart: Heart, shield: ShieldCheck, blocks: Shapes, apple: Apple, sun: Sun, family: UsersRound, book: BookOpen,
  palette: Palette, music: Music, leaf: Leaf, home: House, users: Users, utensils: Utensils, clock: Clock, star: Star,
  map: MapPin, phone: Phone, mail: Mail, file: FileText, check: CircleCheck,
};

export function Icon({ name, className }: { name: IconName | null | undefined; className?: string }) {
  const Cmp = ICONS[name ?? 'star'] ?? Star;
  return <Cmp aria-hidden className={className} strokeWidth={2} />;
}

export function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className={className}>
      <rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r=".6" fill="currentColor" />
    </svg>
  );
}
