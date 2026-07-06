'use client';

import { useAppStore } from '@/store/appStore';
import { Card } from '@/components/ui/Card';
import { SectionLabel } from '@/components/ui/SectionLabel';
import { CategoryChart } from '@/components/reports/CategoryChart';
import { MonthlyChart } from '@/components/reports/MonthlyChart';
import { fmt } from '@/utils/format';
import {
  currentMonthKey,
  transactionsForMonth,
  totalIncome,
  totalExpense,
  categoryBreakdown,
  monthlySummaries,
} from '@/utils/calculations';

export function RelatoriosScreen() {
  const transactions = useAppStore((s) => s.transactions);
  const monthTxs = transactionsForMonth(transactions, currentMonthKey());
  const income = totalIncome(monthTxs);
  const expense = totalExpense(monthTxs);
  const categories = categoryBreakdown(monthTxs);
  const summaries = monthlySummaries(transactions, 6);

  return (
    <div className="flex flex-col gap-6 pb-4">
      <h1 className="text-[22px] font-semibold text-white tracking-tight pt-1">Relatórios</h1>

      <div>
        <SectionLabel>Receitas x Despesas — mês atual</SectionLabel>
        <Card className="p-4">
          <div className="grid grid-cols-2 gap-4 mb-2">
            <div>
              <p className="text-[11px] uppercase text-white/40 mb-1">Receitas</p>
              <p className="text-[18px] font-semibold text-white">{fmt(income)}</p>
            </div>
            <div>
              <p className="text-[11px] uppercase text-white/40 mb-1">Despesas</p>
              <p className="text-[18px] font-semibold text-white">{fmt(expense)}</p>
            </div>
          </div>
        </Card>
      </div>

      <div>
        <SectionLabel>Resumo mensal — últimos 6 meses</SectionLabel>
        <Card className="p-4">
          <MonthlyChart data={summaries} />
        </Card>
      </div>

      <div>
        <SectionLabel>Categorias — mês atual</SectionLabel>
        <Card className="p-4">
          <CategoryChart data={categories} />
        </Card>
      </div>
    </div>
  );
}
