'use client';

import { useEffect } from 'react';
import { Plus, ChevronRight } from 'lucide-react';
import { useAppStore } from '@/store/appStore';
import { Card } from '@/components/ui/Card';
import { SectionLabel } from '@/components/ui/SectionLabel';
import { fmt } from '@/utils/format';
import { uid } from '@/utils/format';
import type { Goal } from '@/types';

export function MetasScreen() {
  const profile = useAppStore((s) => s.profile);
  const goals = useAppStore((s) => s.goals);
  const saveGoal = useAppStore((s) => s.saveGoal);
  const openGoalSheet = useAppStore((s) => s.openGoalSheet);

  // Ensure the two built-in goals (savings/investment) exist, derived from profile.
  useEffect(() => {
    if (!profile) return;
    const hasSavings = goals.some((g) => g.kind === 'savings');
    const hasInvestment = goals.some((g) => g.kind === 'investment');
    if (!hasSavings && profile.savingsGoal > 0) {
      const g: Goal = {
        id: uid(),
        kind: 'savings',
        name: 'Economia',
        target: profile.savingsGoal,
        current: 0,
        createdAt: new Date().toISOString(),
      };
      saveGoal(g);
    }
    if (!hasInvestment && profile.investmentGoal > 0) {
      const g: Goal = {
        id: uid(),
        kind: 'investment',
        name: 'Investimento',
        target: profile.investmentGoal,
        current: 0,
        createdAt: new Date().toISOString(),
      };
      saveGoal(g);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [profile]);

  const custom = goals.filter((g) => g.kind === 'custom');
  const builtIn = goals.filter((g) => g.kind !== 'custom');

  return (
    <div className="flex flex-col gap-6 pb-4">
      <div className="flex items-center justify-between pt-1">
        <h1 className="text-[22px] font-semibold text-white tracking-tight">Metas</h1>
        <button
          onClick={() => openGoalSheet()}
          className="h-9 w-9 rounded-full bg-white/[0.07] text-white flex items-center justify-center active:scale-90 transition-transform"
        >
          <Plus size={17} />
        </button>
      </div>

      {goals.length === 0 && (
        <div className="py-16 text-center text-white/30 text-[13px]">
          Nenhuma meta cadastrada. Defina metas em Ajustes ou crie uma personalizada.
        </div>
      )}

      {builtIn.length > 0 && (
        <div>
          <SectionLabel>Planejamento</SectionLabel>
          <div className="flex flex-col gap-3">
            {builtIn.map((g) => (
              <GoalRow key={g.id} goal={g} onClick={() => openGoalSheet(g)} />
            ))}
          </div>
        </div>
      )}

      {custom.length > 0 && (
        <div>
          <SectionLabel>Metas pessoais</SectionLabel>
          <div className="flex flex-col gap-3">
            {custom.map((g) => (
              <GoalRow key={g.id} goal={g} onClick={() => openGoalSheet(g)} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function GoalRow({ goal, onClick }: { goal: Goal; onClick: () => void }) {
  const pct = goal.target > 0 ? Math.min(100, Math.round((goal.current / goal.target) * 100)) : 0;
  return (
    <Card className="p-4 active:scale-[0.99] transition-transform" onClick={onClick}>
      <div className="flex items-center justify-between mb-3">
        <span className="text-[14.5px] font-medium text-white">{goal.name}</span>
        <ChevronRight size={16} className="text-white/30" />
      </div>
      <div className="flex items-end justify-between mb-2">
        <span className="text-[18px] font-semibold text-white">{fmt(goal.current)}</span>
        <span className="text-[12px] text-white/35">meta {fmt(goal.target)}</span>
      </div>
      <div className="h-1.5 rounded-full bg-white/[0.06] overflow-hidden">
        <div className="h-full bg-gold rounded-full transition-all duration-700" style={{ width: `${pct}%` }} />
      </div>
      <span className="text-[11px] text-white/35 mt-2 block">{pct}% concluído</span>
    </Card>
  );
}
