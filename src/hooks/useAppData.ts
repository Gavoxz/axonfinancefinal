import { useEffect } from 'react';
import { loadKey } from '@/services/db';
import { K_PROFILE, K_TRANSACTIONS, K_GOALS } from '@/utils/constants';
import { useAppStore } from '@/store/appStore';
import type { Profile, Transaction, Goal } from '@/types';

/**
 * Bootstraps the app on mount by loading all data from localStorage and
 * hydrating the Zustand store. Must be called once from AppShell.
 */
export function useAppData(): void {
  useEffect(() => {
    const profile = loadKey<Profile | null>(K_PROFILE, null);
    const transactions = loadKey<Transaction[]>(K_TRANSACTIONS, []);
    const goals = loadKey<Goal[]>(K_GOALS, []);
    useAppStore.getState().hydrate({ profile, transactions, goals });
  }, []);
}
