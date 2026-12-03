'use client';

import React, { useState } from 'react';
import { cn } from '@/lib/utils';
import { Eye, EyeOff } from 'lucide-react';

export interface PasswordInputProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label?: string;
  helperText?: string;
  error?: string;
}

export const PasswordInput = React.forwardRef<HTMLInputElement, PasswordInputProps>(
  ({ className, label, helperText, error, id, ...props }, ref) => {
    const [showPassword, setShowPassword] = useState(false);
    const inputId = id || (label ? label.toLowerCase().replace(/\s+/g, '-') : undefined);

    const togglePasswordVisibility = () => {
      setShowPassword((prev) => !prev);
    };

    return (
      <div className="w-full space-y-1.5">
        {label && (
          <label
            htmlFor={inputId}
            className="block text-sm font-medium text-[#2c3324] dark:text-[#fefcf1]"
          >
            {label}
          </label>
        )}
        <div className="relative flex items-center">
          <input
            type={showPassword ? 'text' : 'password'}
            id={inputId}
            ref={ref}
            className={cn(
              'flex h-11 w-full rounded-xl border border-[#e6e1d4] dark:border-[#2c3428] bg-[#fefcf1]/70 dark:bg-[#161b15] pl-3.5 pr-11 py-2 text-sm text-[#2c3324] dark:text-[#fefcf1] placeholder:text-[#6b7261] dark:placeholder:text-[#6e7564] transition-colors focus:border-[#e0a861] dark:focus:border-[#e0a861] focus:bg-white dark:focus:bg-[#191f17] focus:outline-none focus:ring-2 focus:ring-[#e0a861]/20 disabled:cursor-not-allowed disabled:opacity-50',
              error && 'border-[#c0392b] dark:border-[#ef5350] focus:border-[#c0392b] focus:ring-[#c0392b]/20 bg-[#fdf2f2] dark:bg-[#2d1815]',
              className
            )}
            {...props}
          />
          <button
            type="button"
            onClick={togglePasswordVisibility}
            className="absolute right-3 p-1 text-[#555b4e] dark:text-[#a3ab98] hover:text-[#2c3324] dark:hover:text-[#fefcf1] transition-colors focus:outline-none"
            title={showPassword ? 'Hide password' : 'Show password'}
            aria-label={showPassword ? 'Hide password' : 'Show password'}
            tabIndex={-1}
          >
            {showPassword ? (
              <EyeOff className="h-4 w-4" />
            ) : (
              <Eye className="h-4 w-4" />
            )}
          </button>
        </div>
        {error && <p className="text-xs font-medium text-[#c0392b] dark:text-[#ef5350]">{error}</p>}
        {!error && helperText && (
          <p className="text-xs text-[#555b4e] dark:text-[#a3ab98]">{helperText}</p>
        )}
      </div>
    );
  }
);

PasswordInput.displayName = 'PasswordInput';
