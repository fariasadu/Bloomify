import type { ButtonHTMLAttributes, ReactNode } from 'react';

export type ButtonVariant = 'primary' | 'secondary' | 'soft' | 'outline' | 'ghost';
export type ButtonSize = 'sm' | 'md' | 'lg' | 'icon';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  fullWidth?: boolean;
}

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    'bg-primary text-on-primary hover:bg-primary-hover shadow-sm active:scale-[0.99]',
  secondary:
    'bg-secondary text-on-secondary hover:opacity-92 shadow-sm active:scale-[0.99]',
  soft:
    'bg-blush-pink text-charcoal hover:bg-surface-container-high border border-outline-variant/60',
  outline:
    'bg-white text-charcoal border border-outline-variant hover:border-primary hover:text-primary',
  ghost:
    'bg-transparent text-charcoal hover:bg-blush-pink/70',
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: 'min-h-[40px] px-4 py-2 text-xs font-medium',
  md: 'min-h-[44px] px-6 py-2.5 text-sm font-medium',
  lg: 'min-h-[48px] px-8 py-3 text-sm font-semibold',
  icon: 'h-11 w-11 p-0',
};

export function Button({
  variant = 'primary',
  size = 'md',
  leftIcon,
  rightIcon,
  fullWidth = false,
  className = '',
  children,
  type = 'button',
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={`inline-flex items-center justify-center gap-2 rounded-full whitespace-nowrap shrink-0 transition-all duration-200 ease-[var(--ease-atelier)] disabled:opacity-50 disabled:pointer-events-none ${variantClasses[variant]} ${sizeClasses[size]} ${fullWidth ? 'w-full' : ''} ${className}`}
      {...props}
    >
      {leftIcon && <span className="shrink-0">{leftIcon}</span>}
      {children}
      {rightIcon && <span className="shrink-0">{rightIcon}</span>}
    </button>
  );
}
