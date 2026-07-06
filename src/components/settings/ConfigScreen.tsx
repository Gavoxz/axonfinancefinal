'use client';

import { useRef, useState } from 'react';
import { Download, Upload, Trash2, Check } from 'lucide-react';
import { useAppStore } from '@/store/appStore';
import { Card } from '@/components/ui/Card';
import { SectionLabel } from '@/components/ui/SectionLabel';
import { Field, Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { BACKUP_VERSION } from '@/utils/constants';
import type { Backup } from '@/types';

export function ConfigScreen() {
  const profile = useAppStore((s) => s.profile);
  const transactions = useAppStore((s) => s.transactions);
  const goals = useAppStore((s) => s.goals);
  const updateProfile = useAppStore((s) => s.updateProfile);
  const clearAll = useAppStore((s) => s.clearAll);
  const hydrate = useAppStore((s) => s.hydrate);

  const fileInput = useRef<HTMLInputElement>(null);
  const [confirmClear, setConfirmClear] = useState(false);
  const [imported, setImported] = useState(false);
  const [name, setName] = useState(profile?.name ?? '');
  const [salary, setSalary] = useState(String(profile?.salary ?? ''));
  const [payday, setPayday] = useState(String(profile?.payday ?? ''));
  const [savingsGoal, setSavingsGoal] = useState(String(profile?.savingsGoal ?? ''));
  const [investmentGoal, setInvestmentGoal] = useState(String(profile?.investmentGoal ?? ''));
  const [saved, setSaved] = useState(false);

  if (!profile) return null;

  function save() {
    if (!profile) return;
    updateProfile({
      ...profile,
      name: name.trim() || profile.name,
      salary: Number(salary) || 0,
      payday: Math.min(31, Math.max(1, Number(payday) || 1)),
      savingsGoal: Number(savingsGoal) || 0,
      investmentGoal: Number(investmentGoal) || 0,
    });
    setSaved(true);
    setTimeout(() => setSaved(false), 1800);
  }

  function exportBackup() {
    const backup: Backup = {
      version: BACKUP_VERSION,
      exportedAt: new Date().toISOString(),
      profile,
      transactions,
      goals,
    };
    const blob = new Blob([JSON.stringify(backup, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `axonfy-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  }

  function importBackup(file: File) {
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const data = JSON.parse(String(reader.result)) as Backup;
        hydrate({
          profile: data.profile ?? null,
          transactions: data.transactions ?? [],
          goals: data.goals ?? [],
        });
        if (data.profile) updateProfile(data.profile);
        setImported(true);
        setTimeout(() => setImported(false), 1800);
      } catch {
        alert('Arquivo de backup inválido.');
      }
    };
    reader.readAsText(file);
  }

  return (
    <div className="flex flex-col gap-6 pb-4">
      <h1 className="text-[22px] font-semibold text-white tracking-tight pt-1">Ajustes</h1>

      <div>
        <SectionLabel>Perfil</SectionLabel>
        <Card className="p-4 flex flex-col gap-4">
          <Field label="Nome">
            <Input value={name} onChange={setName} />
          </Field>
          <Field label="Salário / renda mensal (R$)">
            <Input value={salary} onChange={setSalary} inputMode="decimal" />
          </Field>
          <Field label="Dia do pagamento">
            <Input value={payday} onChange={setPayday} inputMode="numeric" />
          </Field>
          <Field label="Meta de economia (R$)">
            <Input value={savingsGoal} onChange={setSavingsGoal} inputMode="decimal" />
          </Field>
          <Field label="Meta de investimento (R$)">
            <Input value={investmentGoal} onChange={setInvestmentGoal} inputMode="decimal" />
          </Field>
          <Button onClick={save}>
            <span className="flex items-center justify-center gap-2">
              {saved ? <Check size={16} /> : null}
              {saved ? 'Salvo' : 'Salvar alterações'}
            </span>
          </Button>
        </Card>
      </div>

      <div>
        <SectionLabel>Dados</SectionLabel>
        <Card className="p-2 flex flex-col divide-y divide-white/[0.06]">
          <button
            onClick={exportBackup}
            className="flex items-center gap-3 px-3 py-3.5 text-left active:bg-white/[0.03] rounded-2xl"
          >
            <Download size={17} className="text-white/50" />
            <span className="text-[14.5px] text-white flex-1">Exportar backup (JSON)</span>
          </button>
          <button
            onClick={() => fileInput.current?.click()}
            className="flex items-center gap-3 px-3 py-3.5 text-left active:bg-white/[0.03] rounded-2xl"
          >
            <Upload size={17} className="text-white/50" />
            <span className="text-[14.5px] text-white flex-1">
              {imported ? 'Backup importado ✓' : 'Importar backup (JSON)'}
            </span>
          </button>
          <input
            ref={fileInput}
            type="file"
            accept="application/json"
            className="hidden"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) importBackup(file);
              e.target.value = '';
            }}
          />
          <button
            onClick={() => (confirmClear ? clearAll() : setConfirmClear(true))}
            className="flex items-center gap-3 px-3 py-3.5 text-left active:bg-white/[0.03] rounded-2xl"
          >
            <Trash2 size={17} className="text-rose-400" />
            <span className="text-[14.5px] text-rose-400 flex-1">
              {confirmClear ? 'Toque novamente para confirmar' : 'Limpar todos os dados'}
            </span>
          </button>
        </Card>
      </div>

      <p className="text-center text-white/25 text-[11px] pt-2">
        AXONFY — todos os dados ficam salvos apenas neste dispositivo.
      </p>
    </div>
  );
}
