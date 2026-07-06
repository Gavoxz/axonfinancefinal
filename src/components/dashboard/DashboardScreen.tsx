'use client';

import { Plus, ArrowDownLeft, ArrowUpRight } from 'lucide-react';
import { useAppStore } from '@/store/appStore';
import { Card } from '@/components/ui/Card';
import { SectionLabel } from '@/components/ui/SectionLabel';
import { Pill } from '@/components/ui/Pill';
import { RadialGauge } from '@/components/dashboard/RadialGauge';
import { TransactionList } from '@/components/transactions/TransactionRow';
import { fmt, fmtCompact, daysUntilPayday } from '@/utils/format';
import {
  currentMonthKey,
  transactionsForMonth,
  totalIncome,
  totalExpense,
  availableBalance,
  smartSummary,
} from '@/utils/calculations';

export function DashboardScreen() {
  const profile = useAppStore((s) => s.profile);
  const transactions = useAppStore((s) => s.transactions);
  const goals = useAppStore((s) => s.goals);
  const openTxSheet = useAppStore((s) => s.openTxSheet);

  if (!profile) return null;

  const monthTxs = transactionsForMonth(transactions, currentMonthKey());
  const income = totalIncome(monthTxs);
  const expense = totalExpense(monthTxs);
  const balance = availableBalance(monthTxs);
  const canSpend = Math.max(0, profile.salary - expense);
  const spendProgress = profile.salary > 0 ? 1 - Math.min(1, expense / profile.salary) : 0;
  const isOverBudget = expense > profile.salary && profile.salary > 0;
  const summary = smartSummary(monthTxs, profile.salary);
  const days = daysUntilPayday(profile.payday);

  const savingsGoal = goals.find((g) => g.kind === 'savings');
  const investmentGoal = goals.find((g) => g.kind === 'investment');
  const recent = transactions.slice(0, 5);

  const firstName = profile.name.split(' ')[0];
  const hour = new Date().getHours();
  const greeting = hour < 12 ? 'Bom dia' : hour < 18 ? 'Boa tarde' : 'Boa noite';

  return (
    <div className="flex flex-col gap-7 pb-4">
      <div className="flex items-center justify-between pt-1">
        <div>
          <p className="text-white/40 text-[13px]">{greeting},</p>
          <h1 className="text-[22px] font-semibold text-white tracking-tight">{firstName}</h1>
        </div>
        <Pill tone="neutral">Faltam {days}d p/ pagamento</Pill>
      </div>

      {/* Signature radial gauge */}
      <Card className="flex flex-col items-center py-8 animate-scale-in">
        <RadialGauge
          progress={spendProgress}
          value={fmtCompact(canSpend)}
          label="Ainda pode gastar"
          tone={isOverBudget ? 'danger' : 'gold'}
        />
        {isOverBudget && (
          <p className="mt-4 text-[12px] text-rose-400 px-6 text-center">
            Você ultrapassou o salário do mês em {fmt(expense - profile.salary)}.
          </p>
        )}
      </Card>

      {/* Quick stats */}
      <div className="grid grid-cols-2 gap-3">
        <Card className="p-4">
          <div className="flex items-center gap-2 mb-2 text-emerald-400">
            <ArrowDownLeft size={14} />
            <span className="text-[11px] uppercase tracking-wide text-white/40">Receitas</span>
          </div>
          <p className="text-[18px] font-semibold text-white">{fmt(income)}</p>
        </Card>
        <Card className="p-4">
          <div className="flex items-center gap-2 mb-2 text-white/60">
            <ArrowUpRight size={14} />
            <span className="text-[11px] uppercase tracking-wide text-white/40">Despesas</span>
          </div>
          <p className="text-[18px] font-semibold text-white">{fmt(expense)}</p>
        </Card>
      </div>

      <Card className="p-4">
        <div className="flex items-center justify-between">
          <span className="text-[11px] uppercase tracking-wide text-white/40">Saldo do mês</span>
          <span className={`text-[18px] font-semibold ${balance >= 0 ? 'text-white' : 'text-rose-400'}`}>
            {fmt(balance)}
          </span>
        </div>
      </Card>

      {/* Goals */}
      {(savingsGoal || investmentGoal) && (
        <div>
          <SectionLabel>Metas</SectionLabel>
          <div className="grid grid-cols-2 gap-3">
            {savingsGoal && <GoalMiniCard label="Economia" goal={savingsGoal} />}
            {investmentGoal && <GoalMiniCard label="Investimento" goal={investmentGoal} />}
          </div>
        </div>
      )}

      {/* Smart summary */}
      <div>
        <SectionLabel>Resumo inteligente</SectionLabel>
        <Card className="p-4">
          <p className="text-[13.5px] text-white/65 leading-relaxed">{summary}</p>
        </Card>
      </div>

      {/* Recent transactions */}
      <div>
        <SectionLabel>Últimas movimentações</SectionLabel>
        <TransactionList transactions={recent} />
      </div>

      <button
        onClick={() => openTxSheet()}
        className="fixed bottom-24 right-5 h-14 w-14 rounded-full bg-[#F5F5F4] text-black flex items-center justify-center shadow-[0_8px_30px_rgba(0,0,0,0.4)] active:scale-95 transition-transform z-30"
        aria-label="Adicionar movimentação"
      >
        <Plus size={24} />
      </button>
    </div>
  );
}

function GoalMiniCard({ label, goal }: { label: string; goal: { target: number; current: number } }) {
  const pct = goal.target > 0 ? Math.min(100, Math.round((goal.current / goal.target) * 100)) : 0;
  return (
    <Card className="p-4">
      <span className="text-[11px] uppercase tracking-wide text-white/40">{label}</span>
      <p className="text-[16px] font-semibold text-white mt-1">{fmtCompact(goal.current)}</p>
      <p className="text-[11px] text-white/35 mb-2">de {fmtCompact(goal.target)}</p>
      <div className="h-1.5 rounded-full bg-white/[0.06] overflow-hidden">
        <div className="h-full bg-gold rounded-full transition-all duration-700" style={{ width: `${pct}%` }} />
      </div>
    </Card>
  );
}
