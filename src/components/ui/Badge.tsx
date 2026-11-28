import type { ReactNode } from 'react';

export type BadgeTone = 'sage' | 'rose' | 'blush' | 'numeric';

export interface BadgeProps {
  tone?: BadgeTone;
  children: ReactNode;
  className?: string;
}

const toneMap: Record<BadgeTone, string> = {
  sage: 'bg-secondary-container text-on-secondary-container',
  rose: 'bg-primary text-on-primary',
  blush: 'bg-blush-pink text-charcoal',
  numeric: 'bg-primary text-on-primary min-w-[20px] h-5 px-1.5 text-[11px] tabular-nums',
};

export function Badge({ tone = 'sage', children, className = '' }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center justify-center rounded-full px-2.5 py-0.5 text-[11px] font-medium whitespace-nowrap shrink-0 ${toneMap[tone]} ${className}`}
    >
      {children}
    </span>
  );
}
