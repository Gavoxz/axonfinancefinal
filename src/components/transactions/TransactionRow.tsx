'use client';

import { ArrowDownLeft, ArrowUpRight, Pencil, Trash2 } from 'lucide-react';
import { Transaction } from '@/types';
import { fmt, fmtRelativeDate } from '@/utils/format';
import { useSwipe } from '@/hooks/useSwipe';
import { useAppStore } from '@/store/appStore';

interface TransactionRowProps {
  tx: Transaction;
}

export function TransactionRow({ tx }: TransactionRowProps) {
  const { dx, onTouchStart, onTouchMove, onTouchEnd, close } = useSwipe();
  const openTxSheet = useAppStore((s) => s.openTxSheet);
  const deleteTx = useAppStore((s) => s.deleteTx);
  const isIncome = tx.type === 'income';

  return (
    <div className="relative overflow-hidden rounded-2xl">
      <div className="absolute inset-y-0 right-0 flex items-stretch">
        <button
          onClick={() => {
            openTxSheet(tx);
            close();
          }}
          className="w-12 flex items-center justify-center bg-white/10 text-white/70"
        >
          <Pencil size={15} />
        </button>
        <button
          onClick={() => deleteTx(tx)}
          className="w-12 flex items-center justify-center bg-rose-500/20 text-rose-400"
        >
          <Trash2 size={15} />
        </button>
      </div>
      <div
        onTouchStart={onTouchStart}
        onTouchMove={onTouchMove}
        onTouchEnd={onTouchEnd}
        style={{ transform: `translateX(${dx}px)`, transition: dx === 0 ? 'transform 0.25s ease-out' : 'none' }}
        className="relative flex items-center gap-3 bg-surface px-3 py-3"
      >
        <div
          className={`h-9 w-9 rounded-full flex items-center justify-center shrink-0 ${
            isIncome ? 'bg-emerald-500/10 text-emerald-400' : 'bg-white/[0.06] text-white/50'
          }`}
        >
          {isIncome ? <ArrowDownLeft size={16} /> : <ArrowUpRight size={16} />}
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-[14px] text-white truncate">{tx.name}</p>
          <p className="text-[12px] text-white/35">
            {tx.category} · {fmtRelativeDate(tx.date)}
          </p>
        </div>
        <span className={`text-[14px] font-medium shrink-0 ${isIncome ? 'text-emerald-400' : 'text-white'}`}>
          {isIncome ? '+' : '-'}
          {fmt(tx.value)}
        </span>
      </div>
    </div>
  );
}

interface TransactionListProps {
  transactions: Transaction[];
  emptyLabel?: string;
}

export function TransactionList({ transactions, emptyLabel = 'Nenhuma movimentação ainda.' }: TransactionListProps) {
  if (transactions.length === 0) {
    return (
      <div className="py-10 text-center text-white/30 text-[13px]">{emptyLabel}</div>
    );
  }
  return (
    <div className="flex flex-col gap-2">
      {transactions.map((tx) => (
        <TransactionRow key={tx.id} tx={tx} />
      ))}
    </div>
  );
}
