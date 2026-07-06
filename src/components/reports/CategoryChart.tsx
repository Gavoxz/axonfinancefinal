'use client';

import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import { CategoryTotal } from '@/types';
import { fmt } from '@/utils/format';

const COLORS = ['#C9A961', '#F5F5F4', '#8B8B8D', '#5D5D5F', '#3A3A3C', '#232325'];

export function CategoryChart({ data }: { data: CategoryTotal[] }) {
  if (data.length === 0) {
    return <div className="py-10 text-center text-white/30 text-[13px]">Sem despesas neste período.</div>;
  }
  const top = data.slice(0, 6);

  return (
    <div>
      <div style={{ width: '100%', height: 200 }}>
        <ResponsiveContainer>
          <PieChart>
            <Pie
              data={top}
              dataKey="value"
              nameKey="name"
              innerRadius={55}
              outerRadius={85}
              paddingAngle={2}
              stroke="none"
            >
              {top.map((_, i) => (
                <Cell key={i} fill={COLORS[i % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip
              formatter={(v: number) => fmt(v)}
              contentStyle={{
                background: '#1B1B1E',
                border: '1px solid rgba(255,255,255,0.08)',
                borderRadius: 12,
                fontSize: 12,
                color: '#fff',
              }}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>
      <div className="flex flex-col gap-2 mt-2">
        {top.map((c, i) => (
          <div key={c.name} className="flex items-center justify-between text-[13px]">
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full" style={{ background: COLORS[i % COLORS.length] }} />
              <span className="text-white/70">{c.name}</span>
            </div>
            <span className="text-white/50">{fmt(c.value)}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
