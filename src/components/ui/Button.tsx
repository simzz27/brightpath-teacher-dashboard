import type { ButtonHTMLAttributes, ReactNode } from 'react';

type ButtonVariant = 'primary' | 'teal' | 'secondary' | 'ghost';
type ButtonSize = 'sm' | 'md';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
}

const variantMap: Record<ButtonVariant, string> = {
  primary:
    'bg-azure-500 text-white shadow-azure-glow hover:bg-azure-600 active:bg-azure-700',
  teal: 'bg-teal-500 text-white shadow-teal-glow hover:bg-teal-600 active:bg-teal-700',
  secondary:
    'bg-white text-ink-700 border border-ink-200 hover:border-ink-300 hover:bg-ink-100/60 shadow-soft',
  ghost: 'bg-transparent text-ink-500 hover:bg-ink-100 hover:text-ink-700',
};

const sizeMap: Record<ButtonSize, string> = {
  sm: 'px-3.5 py-2 text-[12.5px]',
  md: 'px-4.5 py-2.5 text-[13.5px]',
};

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  ...props
}: ButtonProps) {
  return (
    <button
      className={`inline-flex items-center justify-center gap-2 rounded-pill font-semibold transition-all duration-200 ease-out hover:-translate-y-0.5 active:translate-y-0 disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:translate-y-0 ${variantMap[variant]} ${sizeMap[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
