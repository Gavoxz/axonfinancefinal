'use client';

import { memo } from 'react';

export type PillTone = 'neutral' | 'up' | 'down' | 'warn' | 'gold';

interface PillProps {
  children: React.ReactNode;
  tone?: PillTone;
}

const toneClasses: Record<PillTone, string> = {
  neutral: 'bg-white/[0.06] text-white/60',
  up: 'bg-emerald-500/10 text-emerald-400',
  down: 'bg-rose-500/10 text-rose-400',
  warn: 'bg-amber-500/10 text-amber-400',
  gold: 'bg-gold/10 text-gold',
};

export const Pill = memo(function Pill({ children, tone = 'neutral' }: PillProps) {
  return (
    <span
      className={`text-[11px] px-2 py-1 rounded-full font-medium tracking-wide ${toneClasses[tone]}`}
    >
      {children}
    </span>
  );
});
