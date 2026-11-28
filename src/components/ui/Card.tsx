import type { HTMLAttributes, ReactNode } from 'react';

export type CardTone = 'elevated' | 'blush' | 'cream';

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  tone?: CardTone;
  interactive?: boolean;
  children: ReactNode;
}

const toneClasses: Record<CardTone, string> = {
  elevated: 'bg-white border border-outline-variant/80 shadow-[var(--shadow-card)]',
  blush: 'bg-blush-pink border border-outline-variant/50',
  cream: 'bg-surface-container border border-outline-variant/60',
};

export function Card({
  tone = 'elevated',
  interactive = false,
  className = '',
  children,
  ...props
}: CardProps) {
  return (
    <div
      className={`rounded-lg transition-all duration-200 ease-[var(--ease-atelier)] ${toneClasses[tone]} ${
        interactive
          ? 'hover:-translate-y-0.5 hover:shadow-[var(--shadow-card-hover)]'
          : ''
      } ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}
