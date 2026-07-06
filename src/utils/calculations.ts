import { Transaction, CategoryTotal, MonthSummary } from '@/types';
import { monthKey, monthLabel } from './format';

export function currentMonthKey(): string {
  return new Date().toISOString().slice(0, 7);
}

export function transactionsForMonth(txs: Transaction[], key: string): Transaction[] {
  return txs.filter((t) => monthKey(t.date) === key);
}

export function totalIncome(txs: Transaction[]): number {
  return txs.filter((t) => t.type === 'income').reduce((s, t) => s + t.value, 0);
}

export function totalExpense(txs: Transaction[]): number {
  return txs.filter((t) => t.type === 'expense').reduce((s, t) => s + t.value, 0);
}

/** Saldo disponível: receitas do mês - despesas do mês. */
export function availableBalance(txs: Transaction[]): number {
  return totalIncome(txs) - totalExpense(txs);
}

export function categoryBreakdown(txs: Transaction[]): CategoryTotal[] {
  const map = new Map<string, number>();
  txs
    .filter((t) => t.type === 'expense')
    .forEach((t) => map.set(t.category, (map.get(t.category) ?? 0) + t.value));
  return Array.from(map.entries())
    .map(([name, value]) => ({ name, value }))
    .sort((a, b) => b.value - a.value);
}

/** Last N months of income vs expense, oldest first. */
export function monthlySummaries(txs: Transaction[], n = 6): MonthSummary[] {
  const now = new Date();
  const keys: string[] = [];
  for (let i = n - 1; i >= 0; i--) {
    const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
    keys.push(d.toISOString().slice(0, 7));
  }
  return keys.map((key) => {
    const monthTxs = transactionsForMonth(txs, key);
    return {
      month: monthLabel(key),
      income: totalIncome(monthTxs),
      expense: totalExpense(monthTxs),
    };
  });
}

/**
 * Builds a short natural-language "resumo inteligente" from real data only.
 * Never invents numbers — every figure comes from actual transactions.
 */
export function smartSummary(
  monthTxs: Transaction[],
  salary: number,
): string {
  const income = totalIncome(monthTxs);
  const expense = totalExpense(monthTxs);
  const balance = income - expense;
  const breakdown = categoryBreakdown(monthTxs);
  const top = breakdown[0];

  if (monthTxs.length === 0) {
    return 'Nenhuma movimentação registrada este mês ainda. Adicione receitas e despesas para ver sua análise.';
  }

  const parts: string[] = [];

  if (balance >= 0) {
    parts.push(`Você está no positivo este mês, com saldo de ${balance.toFixed(0)} reais entre receitas e despesas.`);
  } else {
    parts.push(`Suas despesas já ultrapassaram as receitas este mês em ${Math.abs(balance).toFixed(0)} reais.`);
  }

  if (top) {
    const pct = expense > 0 ? Math.round((top.value / expense) * 100) : 0;
    parts.push(`${top.name} é sua maior categoria de gasto, representando ${pct}% das despesas.`);
  }

  if (salary > 0 && expense > 0) {
    const pctOfSalary = Math.round((expense / salary) * 100);
    parts.push(`Você já comprometeu ${pctOfSalary}% do salário com despesas.`);
  }

  return parts.join(' ');
}
