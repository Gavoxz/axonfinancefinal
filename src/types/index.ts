// ─────────────────────────────────────────────
// Core domain types for AXONFY
// ─────────────────────────────────────────────

export type Tab = 'dashboard' | 'extrato' | 'metas' | 'relatorios' | 'config';

export interface Profile {
  name: string;
  salary: number;
  payday: number; // day of month, 1-31
  savingsGoal: number; // R$ target amount
  investmentGoal: number; // R$ target amount
  categories: string[];
  createdAt: string;
}

export type TransactionType = 'income' | 'expense';

export interface Transaction {
  id: string;
  type: TransactionType;
  name: string;
  category: string;
  value: number;
  date: string; // ISO date
  createdAt: string;
}

export interface Goal {
  id: string;
  kind: 'savings' | 'investment' | 'custom';
  name: string;
  target: number;
  current: number;
  createdAt: string;
}

export interface CategoryTotal {
  name: string;
  value: number;
}

export interface MonthSummary {
  month: string;
  income: number;
  expense: number;
}

export interface Backup {
  version: number;
  exportedAt: string;
  profile: Profile | null;
  transactions: Transaction[];
  goals: Goal[];
}
