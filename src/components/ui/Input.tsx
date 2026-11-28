import type { InputHTMLAttributes, ReactNode } from 'react';

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  helperText?: string;
  errorText?: string;
  leftIcon?: ReactNode;
  rightElement?: ReactNode;
}

export function Input({
  label,
  helperText,
  errorText,
  leftIcon,
  rightElement,
  id,
  className = '',
  ...props
}: InputProps) {
  const inputId = id ?? (label ? label.toLowerCase().replace(/\s+/g, '-') : undefined);

  return (
    <div className="flex flex-col gap-1.5 w-full">
      {label && (
        <label
          htmlFor={inputId}
          className="text-xs font-medium text-charcoal tracking-wide"
        >
          {label}
        </label>
      )}
      <div className="relative flex items-center">
        {leftIcon && (
          <span className="pointer-events-none absolute left-4 text-on-surface-variant">
            {leftIcon}
          </span>
        )}
        <input
          id={inputId}
          className={`w-full min-h-[44px] rounded-full bg-white border border-outline-variant px-4 py-2.5 text-sm text-charcoal placeholder:text-on-surface-variant/70 transition-colors focus:border-primary focus:outline-none ${
            leftIcon ? 'pl-11' : ''
          } ${rightElement ? 'pr-24' : ''} ${
            errorText ? 'border-error' : ''
          } ${className}`}
          {...props}
        />
        {rightElement && (
          <div className="absolute right-1.5 flex items-center">{rightElement}</div>
        )}
      </div>
      {errorText ? (
        <p className="text-xs text-error pl-2">{errorText}</p>
      ) : helperText ? (
        <p className="text-xs text-on-surface-variant pl-2">{helperText}</p>
      ) : null}
    </div>
  );
}
