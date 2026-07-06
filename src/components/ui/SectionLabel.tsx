'use client';

import { memo } from 'react';

interface SectionLabelProps {
  children: React.ReactNode;
  action?: React.ReactNode;
}

export const SectionLabel = memo(function SectionLabel({ children, action }: SectionLabelProps) {
  return (
    <div className="flex items-center justify-between mb-3 px-1">
      <div className="text-[11px] uppercase tracking-[0.18em] text-white/35 font-medium">
        {children}
      </div>
      {action}
    </div>
  );
});
