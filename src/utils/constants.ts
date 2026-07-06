// ─────────────────────────────────────────────
// Application-wide constants
// ─────────────────────────────────────────────

/** localStorage keys */
export const K_PROFILE = 'axonfy:profile';
export const K_TRANSACTIONS = 'axonfy:transactions';
export const K_GOALS = 'axonfy:goals';
export const BACKUP_VERSION = 1;

/** Default expense / income categories shown to new users */
export const DEFAULT_CATEGORIES: string[] = [
  'Salário',
  'Casa',
  'Alimentação',
  'Transporte',
  'Saúde',
  'Educação',
  'Assinaturas',
  'Lazer',
  'Compras',
  'Investimentos',
  'Outros',
];

export const TABS: { id: import('@/types').Tab; label: string }[] = [
  { id: 'dashboard', label: 'Início' },
  { id: 'extrato', label: 'Extrato' },
  { id: 'metas', label: 'Metas' },
  { id: 'relatorios', label: 'Relatórios' },
  { id: 'config', label: 'Ajustes' },
];
