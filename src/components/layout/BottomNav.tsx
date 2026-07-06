'use client';

import { Home, Receipt, Target, PieChart, Settings } from 'lucide-react';
import { useAppStore } from '@/store/appStore';
import type { Tab } from '@/types';

const ITEMS: { id: Tab; label: string; icon: typeof Home }[] = [
  { id: 'dashboard', label: 'Início', icon: Home },
  { id: 'extrato', label: 'Extrato', icon: Receipt },
  { id: 'metas', label: 'Metas', icon: Target },
  { id: 'relatorios', label: 'Relatórios', icon: PieChart },
  { id: 'config', label: 'Ajustes', icon: Settings },
];

export function BottomNav() {
  const tab = useAppStore((s) => s.tab);
  const setTab = useAppStore((s) => s.setTab);

  return (
    <nav className="fixed bottom-0 inset-x-0 z-20 flex justify-center pb-[env(safe-area-inset-bottom)]">
      <div className="w-full max-w-md flex bg-[#0A0A0B]/80 backdrop-blur-xl border-t border-hairline px-2 pt-2 pb-2">
        {ITEMS.map(({ id, label, icon: Icon }) => {
          const active = tab === id;
          return (
            <button
              key={id}
              onClick={() => setTab(id)}
              className="flex-1 flex flex-col items-center gap-1 py-1.5 rounded-xl transition-colors"
            >
              <Icon size={20} strokeWidth={active ? 2.3 : 1.8} className={active ? 'text-white' : 'text-white/35'} />
              <span className={`text-[10px] font-medium ${active ? 'text-white' : 'text-white/35'}`}>
                {label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
