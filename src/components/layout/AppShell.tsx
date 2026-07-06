'use client';

import { useAppData } from '@/hooks/useAppData';
import { useAppStore } from '@/store/appStore';
import { OnboardingFlow } from '@/components/onboarding/OnboardingFlow';
import { BottomNav } from '@/components/layout/BottomNav';
import { DashboardScreen } from '@/components/dashboard/DashboardScreen';
import { ExtratoScreen } from '@/components/transactions/ExtratoScreen';
import { MetasScreen } from '@/components/goals/MetasScreen';
import { RelatoriosScreen } from '@/components/reports/RelatoriosScreen';
import { ConfigScreen } from '@/components/settings/ConfigScreen';
import { TransactionSheet } from '@/components/transactions/TransactionSheet';
import { GoalSheet } from '@/components/goals/GoalSheet';

export function AppShell() {
  useAppData();
  const loading = useAppStore((s) => s.loading);
  const profile = useAppStore((s) => s.profile);
  const tab = useAppStore((s) => s.tab);

  if (loading) {
    return (
      <div className="min-h-[100dvh] flex items-center justify-center bg-ink">
        <div className="h-8 w-8 rounded-full border-2 border-white/10 border-t-white/60 animate-spin" />
      </div>
    );
  }

  if (!profile) {
    return <OnboardingFlow />;
  }

  return (
    <div className="min-h-[100dvh] bg-ink">
      <main className="max-w-md mx-auto px-4 pt-[max(1.5rem,env(safe-area-inset-top))] pb-28">
        {tab === 'dashboard' && <DashboardScreen />}
        {tab === 'extrato' && <ExtratoScreen />}
        {tab === 'metas' && <MetasScreen />}
        {tab === 'relatorios' && <RelatoriosScreen />}
        {tab === 'config' && <ConfigScreen />}
      </main>
      <BottomNav />
      <TransactionSheet />
      <GoalSheet />
    </div>
  );
}
