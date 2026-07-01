import React from 'react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'danger' | 'warning' | 'ghost' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  fullWidth?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', fullWidth, ...props }, ref) => {
    const baseStyles = 'inline-flex items-center justify-center font-bold rounded-2xl transition-all active:active-button disabled:opacity-50 disabled:pointer-events-none uppercase tracking-wide';
    
    const variants = {
      primary: 'bg-[var(--color-primary)] text-white shadow-button-primary hover:bg-[var(--color-primary-dark)]',
      secondary: 'bg-[var(--color-secondary)] text-white shadow-button-secondary hover:bg-[var(--color-secondary-dark)]',
      danger: 'bg-[var(--color-danger)] text-white shadow-button-danger hover:bg-[var(--color-danger-dark)]',
      warning: 'bg-[var(--color-warning)] text-white shadow-button-warning hover:bg-[var(--color-warning-dark)]',
      ghost: 'bg-transparent text-gray-500 hover:bg-gray-100 active:shadow-none',
      outline: 'border-2 border-gray-200 text-gray-500 shadow-button hover:bg-gray-50',
    };

    const sizes = {
      sm: 'h-10 px-4 text-sm',
      md: 'h-12 px-6 text-base',
      lg: 'h-14 px-8 text-lg',
    };

    return (
      <button
        ref={ref}
        className={cn(baseStyles, variants[variant], sizes[size], fullWidth && 'w-full', className)}
        {...props}
      />
    );
  }
);
Button.displayName = 'Button';
