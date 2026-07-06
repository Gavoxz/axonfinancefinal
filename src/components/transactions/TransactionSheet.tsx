'use client';

import { useEffect, useState } from 'react';
import { Sheet } from '@/components/ui/Sheet';
import { Field, Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { useAppStore } from '@/store/appStore';
import { uid } from '@/utils/format';
import type { Transaction, TransactionType } from '@/types';

export function TransactionSheet() {
  const txSheet = useAppStore((s) => s.txSheet);
  const closeTxSheet = useAppStore((s) => s.closeTxSheet);
  const saveTx = useAppStore((s) => s.saveTx);
  const deleteTx = useAppStore((s) => s.deleteTx);
  const categories = useAppStore((s) => s.profile?.categories ?? []);

  const editing = txSheet.editing;
  const [type, setType] = useState<TransactionType>('expense');
  const [name, setName] = useState('');
  const [value, setValue] = useState('');
  const [category, setCategory] = useState('');
  const [date, setDate] = useState('');

  useEffect(() => {
    if (txSheet.open) {
      if (editing) {
        setType(editing.type);
        setName(editing.name);
        setValue(String(editing.value));
        setCategory(editing.category);
        setDate(editing.date.slice(0, 10));
      } else {
        setType(txSheet.defaultType ?? 'expense');
        setName('');
        setValue('');
        setCategory(categories[0] ?? 'Outros');
        setDate(new Date().toISOString().slice(0, 10));
      }
    }
  }, [txSheet.open, editing, txSheet.defaultType, categories]);

  function submit() {
    if (!name.trim() || Number(value) <= 0) return;
    const tx: Transaction = {
      id: editing?.id ?? uid(),
      type,
      name: name.trim(),
      category,
      value: Number(value),
      date: new Date(date).toISOString(),
      createdAt: editing?.createdAt ?? new Date().toISOString(),
    };
    saveTx(tx);
    closeTxSheet();
  }

  return (
    <Sheet open={txSheet.open} onClose={closeTxSheet} title={editing ? 'Editar movimentação' : 'Nova movimentação'}>
      <div className="flex flex-col gap-4">
        <div className="grid grid-cols-2 gap-2">
          <button
            onClick={() => setType('income')}
            className={`h-11 rounded-2xl text-[14px] font-medium transition-colors ${
              type === 'income' ? 'bg-emerald-500/15 text-emerald-400' : 'bg-white/[0.05] text-white/40'
            }`}
          >
            Receita
          </button>
          <button
            onClick={() => setType('expense')}
            className={`h-11 rounded-2xl text-[14px] font-medium transition-colors ${
              type === 'expense' ? 'bg-white/15 text-white' : 'bg-white/[0.05] text-white/40'
            }`}
          >
            Despesa
          </button>
        </div>

        <Field label="Descrição">
          <Input value={name} onChange={setName} placeholder="Ex: Supermercado" autoFocus />
        </Field>

        <Field label="Valor (R$)">
          <Input value={value} onChange={setValue} placeholder="0,00" inputMode="decimal" />
        </Field>

        <Field label="Categoria">
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full h-12 rounded-2xl bg-white/[0.05] border border-hairline px-4 text-[15px] text-white outline-none appearance-none"
          >
            {categories.map((c) => (
              <option key={c} value={c} className="bg-surface">
                {c}
              </option>
            ))}
          </select>
        </Field>

        <Field label="Data">
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="w-full h-12 rounded-2xl bg-white/[0.05] border border-hairline px-4 text-[15px] text-white outline-none [color-scheme:dark]"
          />
        </Field>

        <div className="flex gap-2 mt-2">
          {editing && (
            <Button
              variant="danger"
              className="w-14 shrink-0"
              onClick={() => {
                deleteTx(editing);
                closeTxSheet();
              }}
            >
              Excluir
            </Button>
          )}
          <Button onClick={submit} className="flex-1">
            Salvar
          </Button>
        </div>
      </div>
    </Sheet>
  );
}
