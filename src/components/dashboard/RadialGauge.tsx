'use client';

import { memo } from 'react';

interface RadialGaugeProps {
  /** 0 to 1 */
  progress: number;
  size?: number;
  strokeWidth?: number;
  label: string;
  value: string;
  tone?: 'gold' | 'danger';
}

export const RadialGauge = memo(function RadialGauge({
  progress,
  size = 200,
  strokeWidth = 14,
  label,
  value,
  tone = 'gold',
}: RadialGaugeProps) {
  const clamped = Math.max(0, Math.min(1, progress));
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference * (1 - clamped);
  const color = tone === 'gold' ? '#C9A961' : '#F87171';

  return (
    <div className="relative flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="rgba(255,255,255,0.06)"
          strokeWidth={strokeWidth}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          style={{ transition: 'stroke-dashoffset 0.8s cubic-bezier(0.16,1,0.3,1)' }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center px-4 text-center">
        <span className="text-[26px] font-semibold text-white tracking-tight leading-none">
          {value}
        </span>
        <span className="text-[11px] uppercase tracking-[0.14em] text-white/40 mt-2">
          {label}
        </span>
      </div>
    </div>
  );
});
