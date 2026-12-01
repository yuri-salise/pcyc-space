import React from 'react';
import { cn } from '@/lib/utils';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'destructive' | 'gold-subtle';
  size?: 'sm' | 'md' | 'lg' | 'icon';
  isLoading?: boolean;
}

const baseStyles =
  'inline-flex items-center justify-center font-medium rounded-2xl transition-[transform,background-color,border-color] duration-200 ease-out hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-50 disabled:pointer-events-none cursor-pointer active:scale-[0.97] select-none';

const variants = {
  primary:
    'bg-[#2c3324] text-[#fefcf1] font-semibold hover:bg-[#3a4432] shadow-[0_6px_18px_-6px_rgba(31,38,27,0.5),inset_0_1px_0_rgba(255,255,255,0.12)] dark:bg-[#e0a861] dark:text-[#161b15] dark:hover:bg-[#e9bb7d] dark:shadow-none',
  secondary:
    'bg-[#2c3324] dark:bg-[#e0a861] text-[#fefcf1] dark:text-[#0f130e] hover:bg-[#3a4432] dark:hover:bg-[#e2c08d] shadow-sm hover:shadow-md',
  outline:
    'border-2 border-[#2c3324]/20 dark:border-[#e6e1d4]/30 text-[#2c3324] dark:text-[#fefcf1] hover:bg-[#2c3324]/5 dark:hover:bg-[#fefcf1]/10 hover:border-[#2c3324]/40 dark:hover:border-[#e6e1d4]/50',
  ghost:
    'text-[#2c3324] dark:text-[#fefcf1] hover:bg-[#2c3324]/8 dark:hover:bg-[#fefcf1]/10',
  destructive:
    'bg-[#c0392b] dark:bg-[#ef5350] text-white hover:bg-[#a93226] dark:hover:bg-[#e53935]',
  'gold-subtle':
    'bg-[#f3eddf] dark:bg-[#262015] text-[#915e21] dark:text-[#e2c08d] border border-[#e0a861]/30 dark:border-[#e0a861]/30 hover:bg-[#ebe1cb] dark:hover:bg-[#352c1a]',
};

const sizes = {
  sm: 'text-xs px-3.5 py-1.5 gap-1.5 tracking-normal',
  md: 'text-sm px-5 py-2.5 gap-2 tracking-tight',
  lg: 'text-base px-6 py-3.5 gap-2.5 font-semibold tracking-tight',
  icon: 'p-2.5 rounded-xl aspect-square',
};

/** Button styling for links, so a link never wraps a <button>. */
export function buttonClass({
  variant = 'primary',
  size = 'md',
  className,
}: Pick<ButtonProps, 'variant' | 'size' | 'className'> = {}) {
  return cn(baseStyles, variants[variant], sizes[size], className);
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', isLoading = false, disabled, children, ...props }, ref) => (
    <button
      ref={ref}
      disabled={disabled || isLoading}
      aria-busy={isLoading || undefined}
      className={buttonClass({ variant, size, className })}
      {...props}
    >
      {isLoading && (
        <svg
          aria-hidden
              className="animate-spin h-4 w-4 text-current"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
              />
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
              />
            </svg>
      )}
      {children}
    </button>
  )
);

Button.displayName = 'Button';
