'use client';

import { memo } from 'react';

interface FieldProps {
  label: string;
  children: React.ReactNode;
}

export const Field = memo(function Field({ label, children }: FieldProps) {
  return (
    <label className="block">
      <span className="block text-[12px] text-white/40 mb-2 px-1">{label}</span>
      {children}
    </label>
  );
});

interface InputProps {
  value: string | number;
  onChange: (v: string) => void;
  placeholder?: string;
  type?: string;
  inputMode?: 'text' | 'numeric' | 'decimal';
  autoFocus?: boolean;
}

export const Input = memo(function Input({
  value,
  onChange,
  placeholder,
  type = 'text',
  inputMode = 'text',
  autoFocus,
}: InputProps) {
  return (
    <input
      autoFocus={autoFocus}
      type={type}
      inputMode={inputMode}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      className="w-full h-12 rounded-2xl bg-white/[0.05] border border-hairline px-4 text-[15px] text-white placeholder:text-white/25 outline-none focus:border-white/20 transition-colors"
    />
  );
});
