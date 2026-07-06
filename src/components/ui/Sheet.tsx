'use client';

import { useEffect } from 'react';
import { X } from 'lucide-react';

interface SheetProps {
  open: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
}

export function Sheet({ open, onClose, title, children }: SheetProps) {
  useEffect(() => {
    if (open) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center">
      <div
        className="absolute inset-0 bg-black/70 backdrop-blur-sm animate-[fade-up_0.25s_ease-out]"
        onClick={onClose}
      />
      <div className="relative w-full max-w-md bg-surface border-t border-hairline rounded-t-[2rem] px-5 pt-4 pb-[max(1.5rem,env(safe-area-inset-bottom))] animate-scale-in max-h-[88vh] overflow-y-auto">
        <div className="mx-auto mb-4 h-1 w-9 rounded-full bg-white/15" />
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-[17px] font-semibold text-white">{title}</h2>
          <button
            onClick={onClose}
            className="h-8 w-8 flex items-center justify-center rounded-full bg-white/[0.06] text-white/50 active:scale-90 transition-transform"
          >
            <X size={16} />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}
