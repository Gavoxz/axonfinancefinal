'use client';

import { useMemo, useState } from 'react';
import { Plus } from 'lucide-react';
import { useAppStore } from '@/store/appStore';
import { SectionLabel } from '@/components/ui/SectionLabel';
import { TransactionList } from '@/components/transactions/TransactionRow';
import { fmtDate } from '@/utils/format';

type Filter = 'all' | 'income' | 'expense';

export function ExtratoScreen() {
  const transactions = useAppStore((s) => s.transactions);
  const openTxSheet = useAppStore((s) => s.openTxSheet);
  const [filter, setFilter] = useState<Filter>('all');

  const filtered = useMemo(() => {
    if (filter === 'all') return transactions;
    return transactions.filter((t) => t.type === filter);
  }, [transactions, filter]);

  const groups = useMemo(() => {
    const map = new Map<string, typeof filtered>();
    filtered.forEach((t) => {
      const key = t.date.slice(0, 10);
      const arr = map.get(key) ?? [];
      arr.push(t);
      map.set(key, arr);
    });
    return Array.from(map.entries()).sort((a, b) => (a[0] < b[0] ? 1 : -1));
  }, [filtered]);

  return (
    <div className="flex flex-col gap-6 pb-4">
      <div className="flex items-center justify-between pt-1">
        <h1 className="text-[22px] font-semibold text-white tracking-tight">Extrato</h1>
        <button
          onClick={() => openTxSheet()}
          className="h-9 w-9 rounded-full bg-white/[0.07] text-white flex items-center justify-center active:scale-90 transition-transform"
        >
          <Plus size={17} />
        </button>
      </div>

      <div className="flex gap-2">
        {(
          [
            ['all', 'Todas'],
            ['income', 'Receitas'],
            ['expense', 'Despesas'],
          ] as [Filter, string][]
        ).map(([id, label]) => (
          <button
            key={id}
            onClick={() => setFilter(id)}
            className={`px-4 h-9 rounded-full text-[13px] font-medium transition-colors ${
              filter === id ? 'bg-white text-black' : 'bg-white/[0.06] text-white/50'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {groups.length === 0 && (
        <div className="py-16 text-center text-white/30 text-[13px]">
          Nenhuma movimentação encontrada.
        </div>
      )}

      {groups.map(([date, txs]) => (
        <div key={date}>
          <SectionLabel>{fmtDate(new Date(date).toISOString())}</SectionLabel>
          <TransactionList transactions={txs} />
        </div>
      ))}
    </div>
  );
}
