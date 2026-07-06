'use client';

import { useEffect, useState } from 'react';
import { Sheet } from '@/components/ui/Sheet';
import { Field, Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { useAppStore } from '@/store/appStore';
import { uid } from '@/utils/format';
import type { Goal } from '@/types';

export function GoalSheet() {
  const goalSheet = useAppStore((s) => s.goalSheet);
  const closeGoalSheet = useAppStore((s) => s.closeGoalSheet);
  const saveGoal = useAppStore((s) => s.saveGoal);
  const deleteGoal = useAppStore((s) => s.deleteGoal);

  const editing = goalSheet.editing;
  const [name, setName] = useState('');
  const [target, setTarget] = useState('');
  const [current, setCurrent] = useState('');

  useEffect(() => {
    if (goalSheet.open) {
      setName(editing?.name ?? '');
      setTarget(editing ? String(editing.target) : '');
      setCurrent(editing ? String(editing.current) : '0');
    }
  }, [goalSheet.open, editing]);

  function submit() {
    if (!name.trim() || Number(target) <= 0) return;
    const goal: Goal = {
      id: editing?.id ?? uid(),
      kind: editing?.kind ?? 'custom',
      name: name.trim(),
      target: Number(target),
      current: Number(current) || 0,
      createdAt: editing?.createdAt ?? new Date().toISOString(),
    };
    saveGoal(goal);
    closeGoalSheet();
  }

  const isBuiltIn = editing?.kind === 'savings' || editing?.kind === 'investment';

  return (
    <Sheet open={goalSheet.open} onClose={closeGoalSheet} title={editing ? 'Editar meta' : 'Nova meta'}>
      <div className="flex flex-col gap-4">
        <Field label="Nome da meta">
          <Input value={name} onChange={setName} placeholder="Ex: Reserva de emergência" autoFocus={!isBuiltIn} />
        </Field>
        <Field label="Valor alvo (R$)">
          <Input value={target} onChange={setTarget} placeholder="10000" inputMode="decimal" />
        </Field>
        <Field label="Valor já acumulado (R$)">
          <Input value={current} onChange={setCurrent} placeholder="0" inputMode="decimal" autoFocus={isBuiltIn} />
        </Field>

        <div className="flex gap-2 mt-2">
          {editing && !isBuiltIn && (
            <Button
              variant="danger"
              className="w-14 shrink-0"
              onClick={() => {
                deleteGoal(editing);
                closeGoalSheet();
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
