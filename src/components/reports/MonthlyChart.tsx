'use client';

import { BarChart, Bar, XAxis, ResponsiveContainer, Tooltip } from 'recharts';
import { MonthSummary } from '@/types';
import { fmt } from '@/utils/format';

export function MonthlyChart({ data }: { data: MonthSummary[] }) {
  return (
    <div style={{ width: '100%', height: 180 }}>
      <ResponsiveContainer>
        <BarChart data={data} barGap={4} margin={{ top: 8, left: 0, right: 0, bottom: 0 }}>
          <XAxis
            dataKey="month"
            tick={{ fill: 'rgba(255,255,255,0.35)', fontSize: 11 }}
            axisLine={false}
            tickLine={false}
          />
          <Tooltip
            formatter={(v: number) => fmt(v)}
            cursor={{ fill: 'rgba(255,255,255,0.03)' }}
            contentStyle={{
              background: '#1B1B1E',
              border: '1px solid rgba(255,255,255,0.08)',
              borderRadius: 12,
              fontSize: 12,
              color: '#fff',
            }}
          />
          <Bar dataKey="income" fill="#C9A961" radius={[4, 4, 0, 0]} maxBarSize={14} />
          <Bar dataKey="expense" fill="#5D5D5F" radius={[4, 4, 0, 0]} maxBarSize={14} />
        </BarChart>
      </ResponsiveContainer>
      <div className="flex items-center gap-4 justify-center mt-2">
        <div className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-gold" />
          <span className="text-[11px] text-white/40">Receitas</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-[#5D5D5F]" />
          <span className="text-[11px] text-white/40">Despesas</span>
        </div>
      </div>
    </div>
  );
}
