'use client';

import { memo } from 'react';

interface ButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  type?: 'button' | 'submit';
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger';
  className?: string;
  disabled?: boolean;
}

const variants: Record<string, string> = {
  primary: 'bg-[#F5F5F4] text-black active:scale-[0.98] disabled:opacity-40',
  secondary: 'bg-white/[0.07] text-white active:scale-[0.98] disabled:opacity-40',
  ghost: 'bg-transparent text-white/60 active:scale-[0.98]',
  danger: 'bg-rose-500/10 text-rose-400 active:scale-[0.98]',
};

export const Button = memo(function Button({
  children,
  onClick,
  type = 'button',
  variant = 'primary',
  className = '',
  disabled,
}: ButtonProps) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`h-12 rounded-2xl font-medium text-[15px] transition-transform duration-150 ${variants[variant]} ${className}`}
    >
      {children}
    </button>
  );
});
