/**
 * Global Zustand store.
 *
 * Holds all application state (profile, transactions, goals, active tab,
 * sheet visibility) and provides actions that also persist to localStorage.
 */

import { create } from 'zustand';
import { Profile, Transaction, Goal, Tab } from '@/types';
import { saveKey, removeKey } from '@/services/db';
import { K_TRANSACTIONS, K_GOALS, K_PROFILE } from '@/utils/constants';

interface TxSheet {
  open: boolean;
  editing: Transaction | null;
  defaultType?: 'income' | 'expense';
}

interface GoalSheet {
  open: boolean;
  editing: Goal | null;
}

interface AppState {
  loading: boolean;
  profile: Profile | null;
  transactions: Transaction[];
  goals: Goal[];
  tab: Tab;
  txSheet: TxSheet;
  goalSheet: GoalSheet;

  setLoading: (v: boolean) => void;
  setProfile: (p: Profile | null) => void;
  setTab: (t: Tab) => void;

  openTxSheet: (editing?: Transaction, defaultType?: 'income' | 'expense') => void;
  closeTxSheet: () => void;
  openGoalSheet: (editing?: Goal) => void;
  closeGoalSheet: () => void;

  saveTx: (tx: Transaction) => void;
  deleteTx: (tx: Transaction) => void;
  saveGoal: (g: Goal) => void;
  deleteGoal: (g: Goal) => void;
  updateProfile: (p: Profile) => void;
  clearAll: () => void;
  hydrate: (data: { profile: Profile | null; transactions: Transaction[]; goals: Goal[] }) => void;
}

export const useAppStore = create<AppState>((set, get) => ({
  loading: true,
  profile: null,
  transactions: [],
  goals: [],
  tab: 'dashboard',
  txSheet: { open: false, editing: null },
  goalSheet: { open: false, editing: null },

  setLoading: (v) => set({ loading: v }),
  setProfile: (p) => set({ profile: p }),
  setTab: (t) => set({ tab: t }),

  openTxSheet: (editing, defaultType) =>
    set({ txSheet: { open: true, editing: editing ?? null, defaultType } }),
  closeTxSheet: () => set({ txSheet: { open: false, editing: null } }),
  openGoalSheet: (editing) => set({ goalSheet: { open: true, editing: editing ?? null } }),
  closeGoalSheet: () => set({ goalSheet: { open: false, editing: null } }),

  saveTx: (tx) => {
    const { transactions } = get();
    const exists = transactions.some((t) => t.id === tx.id);
    const next = exists
      ? transactions.map((t) => (t.id === tx.id ? tx : t))
      : [tx, ...transactions];
    next.sort((a, b) => (a.date < b.date ? 1 : -1));
    set({ transactions: next });
    saveKey(K_TRANSACTIONS, next);
  },

  deleteTx: (tx) => {
    const next = get().transactions.filter((t) => t.id !== tx.id);
    set({ transactions: next });
    saveKey(K_TRANSACTIONS, next);
  },

  saveGoal: (g) => {
    const { goals } = get();
    const exists = goals.some((x) => x.id === g.id);
    const next = exists ? goals.map((x) => (x.id === g.id ? g : x)) : [...goals, g];
    set({ goals: next });
    saveKey(K_GOALS, next);
  },

  deleteGoal: (g) => {
    const next = get().goals.filter((x) => x.id !== g.id);
    set({ goals: next });
    saveKey(K_GOALS, next);
  },

  updateProfile: (p) => {
    set({ profile: p });
    saveKey(K_PROFILE, p);
  },

  clearAll: () => {
    set({ transactions: [], goals: [], profile: null });
    removeKey(K_TRANSACTIONS);
    removeKey(K_GOALS);
    removeKey(K_PROFILE);
  },

  hydrate: (data) => set({ ...data, loading: false }),
}));
