import type { ReactNode } from 'react';

interface CardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
  padding?: 'sm' | 'md' | 'lg';
}

const paddingMap = {
  sm: 'p-5',
  md: 'p-6',
  lg: 'p-7',
};

export default function Card({ children, className = '', hover = true, padding = 'md' }: CardProps) {
  return (
    <div
      className={`rounded-card border border-ink-100/80 bg-white shadow-soft ${paddingMap[padding]} ${
        hover ? 'transition-all duration-300 ease-out hover:-translate-y-0.5 hover:shadow-soft-hover' : ''
      } ${className}`}
    >
      {children}
    </div>
  );
}
