import type { ReactNode } from 'react';

type BadgeVariant = 'azure' | 'teal' | 'navy' | 'alert' | 'warn' | 'neutral';

interface BadgeProps {
  children: ReactNode;
  variant?: BadgeVariant;
  className?: string;
}

const variantMap: Record<BadgeVariant, string> = {
  azure: 'bg-azure-50 text-azure-700 ring-1 ring-azure-200/70',
  teal: 'bg-teal-50 text-teal-700 ring-1 ring-teal-200/70',
  navy: 'bg-navy-900/5 text-navy-700 ring-1 ring-navy-900/10',
  alert: 'bg-alert-50 text-alert-600 ring-1 ring-alert-100',
  warn: 'bg-warn-50 text-warn-600 ring-1 ring-warn-100',
  neutral: 'bg-ink-100 text-ink-700 ring-1 ring-ink-200/70',
};

export default function Badge({ children, variant = 'neutral', className = '' }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-pill px-2.5 py-1 text-[11.5px] font-semibold ${variantMap[variant]} ${className}`}
    >
      {children}
    </span>
  );
}
