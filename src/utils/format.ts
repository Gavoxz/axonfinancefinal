// ─────────────────────────────────────────────
// Formatting utilities
// ─────────────────────────────────────────────

/** Format a number as Brazilian Real currency. */
export function fmt(n: number): string {
  return (Number.isFinite(n) ? n : 0).toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  });
}

/** Format a number as compact currency for tight spaces (e.g. R$ 1,2 mil). */
export function fmtCompact(n: number): string {
  const abs = Math.abs(n);
  if (abs >= 1_000_000) return `R$ ${(n / 1_000_000).toFixed(1).replace('.', ',')}mi`;
  if (abs >= 1_000) return `R$ ${(n / 1_000).toFixed(1).replace('.', ',')}mil`;
  return fmt(n);
}

/** Generate a short unique ID. */
export function uid(): string {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
}

/** Format an ISO date as "12 jul" or "12 jul 2025" if not current year. */
export function fmtDate(iso: string): string {
  const d = new Date(iso);
  const now = new Date();
  const opts: Intl.DateTimeFormatOptions =
    d.getFullYear() === now.getFullYear()
      ? { day: '2-digit', month: 'short' }
      : { day: '2-digit', month: 'short', year: 'numeric' };
  return d.toLocaleDateString('pt-BR', opts);
}

/** Return "hoje", "ontem" or a formatted date. */
export function fmtRelativeDate(iso: string): string {
  const d = new Date(iso);
  const now = new Date();
  const startOf = (x: Date) => new Date(x.getFullYear(), x.getMonth(), x.getDate()).getTime();
  const diffDays = Math.round((startOf(now) - startOf(d)) / 86400000);
  if (diffDays === 0) return 'Hoje';
  if (diffDays === 1) return 'Ontem';
  if (diffDays === -1) return 'Amanhã';
  return fmtDate(iso);
}

/** Current month key, e.g. "2026-07" */
export function monthKey(iso: string): string {
  return iso.slice(0, 7);
}

export function monthLabel(key: string): string {
  const [y, m] = key.split('-').map(Number);
  const d = new Date(y, m - 1, 1);
  return d.toLocaleDateString('pt-BR', { month: 'short', year: 'numeric' });
}

/** Days until the next payday, given day-of-month. */
export function daysUntilPayday(payday: number): number {
  const now = new Date();
  let next = new Date(now.getFullYear(), now.getMonth(), payday);
  if (next.getTime() <= now.getTime()) {
    next = new Date(now.getFullYear(), now.getMonth() + 1, payday);
  }
  return Math.ceil((next.getTime() - now.getTime()) / 86400000);
}
