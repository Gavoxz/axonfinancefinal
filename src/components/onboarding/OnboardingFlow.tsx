'use client';

import { useState } from 'react';
import { ArrowRight, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Input, Field } from '@/components/ui/Input';
import { useAppStore } from '@/store/appStore';
import { DEFAULT_CATEGORIES } from '@/utils/constants';
import type { Profile } from '@/types';

const STEPS = ['name', 'salary', 'payday', 'savings', 'investment'] as const;
type Step = (typeof STEPS)[number];

export function OnboardingFlow() {
  const updateProfile = useAppStore((s) => s.updateProfile);
  const [stepIndex, setStepIndex] = useState(0);
  const [name, setName] = useState('');
  const [salary, setSalary] = useState('');
  const [payday, setPayday] = useState('');
  const [savingsGoal, setSavingsGoal] = useState('');
  const [investmentGoal, setInvestmentGoal] = useState('');

  const step: Step = STEPS[stepIndex];
  const isLast = stepIndex === STEPS.length - 1;

  const canAdvance = (() => {
    switch (step) {
      case 'name':
        return name.trim().length > 0;
      case 'salary':
        return Number(salary) > 0;
      case 'payday':
        return Number(payday) >= 1 && Number(payday) <= 31;
      case 'savings':
        return savingsGoal.trim().length >= 0;
      case 'investment':
        return investmentGoal.trim().length >= 0;
    }
  })();

  function next() {
    if (isLast) {
      const profile: Profile = {
        name: name.trim(),
        salary: Number(salary) || 0,
        payday: Number(payday) || 1,
        savingsGoal: Number(savingsGoal) || 0,
        investmentGoal: Number(investmentGoal) || 0,
        categories: DEFAULT_CATEGORIES,
        createdAt: new Date().toISOString(),
      };
      updateProfile(profile);
      return;
    }
    setStepIndex((i) => i + 1);
  }

  function back() {
    if (stepIndex > 0) setStepIndex((i) => i - 1);
  }

  return (
    <div className="min-h-[100dvh] flex flex-col bg-ink px-6 pt-[max(3rem,env(safe-area-inset-top))] pb-[max(2rem,env(safe-area-inset-bottom))]">
      {/* Progress */}
      <div className="flex gap-1.5 mb-10">
        {STEPS.map((s, i) => (
          <div
            key={s}
            className={`h-[3px] flex-1 rounded-full transition-colors duration-300 ${
              i <= stepIndex ? 'bg-gold' : 'bg-white/10'
            }`}
          />
        ))}
      </div>

      <div className="flex-1 flex flex-col justify-center animate-fade-up" key={step}>
        {step === 'name' && (
          <>
            <h1 className="text-[26px] font-semibold text-white mb-2 tracking-tight">
              Bem-vindo ao AXONFY
            </h1>
            <p className="text-white/45 text-[15px] mb-8 leading-relaxed">
              Seu organizador financeiro pessoal. Sem login, sem nuvem — tudo
              fica salvo neste dispositivo. Como podemos te chamar?
            </p>
            <Field label="Seu nome">
              <Input value={name} onChange={setName} placeholder="Ex: Gustavo" autoFocus />
            </Field>
          </>
        )}

        {step === 'salary' && (
          <>
            <h1 className="text-[26px] font-semibold text-white mb-2 tracking-tight">
              Qual sua renda mensal?
            </h1>
            <p className="text-white/45 text-[15px] mb-8 leading-relaxed">
              Usamos isso para calcular quanto você ainda pode gastar no mês.
            </p>
            <Field label="Salário / renda mensal (R$)">
              <Input value={salary} onChange={setSalary} placeholder="5000" inputMode="decimal" autoFocus />
            </Field>
          </>
        )}

        {step === 'payday' && (
          <>
            <h1 className="text-[26px] font-semibold text-white mb-2 tracking-tight">
              Dia do pagamento
            </h1>
            <p className="text-white/45 text-[15px] mb-8 leading-relaxed">
              Em que dia do mês sua renda costuma cair na conta?
            </p>
            <Field label="Dia (1-31)">
              <Input value={payday} onChange={setPayday} placeholder="5" inputMode="numeric" autoFocus />
            </Field>
          </>
        )}

        {step === 'savings' && (
          <>
            <h1 className="text-[26px] font-semibold text-white mb-2 tracking-tight">
              Meta de economia
            </h1>
            <p className="text-white/45 text-[15px] mb-8 leading-relaxed">
              Quanto você quer guardar? Pode ajustar depois em Ajustes.
            </p>
            <Field label="Meta de economia (R$)">
              <Input value={savingsGoal} onChange={setSavingsGoal} placeholder="1000" inputMode="decimal" autoFocus />
            </Field>
          </>
        )}

        {step === 'investment' && (
          <>
            <h1 className="text-[26px] font-semibold text-white mb-2 tracking-tight">
              Meta de investimento
            </h1>
            <p className="text-white/45 text-[15px] mb-8 leading-relaxed">
              Quanto você pretende investir por mês?
            </p>
            <Field label="Meta de investimento (R$)">
              <Input value={investmentGoal} onChange={setInvestmentGoal} placeholder="500" inputMode="decimal" autoFocus />
            </Field>
          </>
        )}
      </div>

      <div className="flex gap-3">
        {stepIndex > 0 && (
          <Button variant="secondary" onClick={back} className="w-14 shrink-0">
            <ArrowLeft size={18} className="mx-auto" />
          </Button>
        )}
        <Button onClick={next} disabled={!canAdvance} className="flex-1">
          <span className="flex items-center justify-center gap-2">
            {isLast ? 'Começar' : 'Continuar'}
            <ArrowRight size={16} />
          </span>
        </Button>
      </div>
    </div>
  );
}
