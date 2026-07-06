import { forwardRef } from 'react';
import { classNames } from '@utils/classNames';

const variants = {
  primary:
    'bg-brand-600 text-white hover:bg-brand-700 active:bg-brand-800 focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 focus-visible:ring-offset-gray-950',
  secondary:
    'bg-transparent text-gray-200 border border-gray-700 hover:bg-gray-800 hover:border-gray-600 active:bg-gray-700 focus-visible:ring-2 focus-visible:ring-cyan-400',
  ghost:
    'bg-transparent text-gray-300 hover:bg-gray-800 active:bg-gray-700 focus-visible:ring-2 focus-visible:ring-cyan-400',
  danger:
    'bg-red-600 text-white hover:bg-red-700 active:bg-red-800 focus-visible:ring-2 focus-visible:ring-red-400',
};

const sizes = {
  sm: 'h-7 px-3 text-xs gap-1',
  md: 'h-9 px-4 text-sm gap-2',
  lg: 'h-11 px-6 text-base gap-2',
};

export const Button = forwardRef(function Button(
  { variant = 'primary', size = 'md', disabled = false, children, className, ...props },
  ref,
) {
  return (
    <button
      ref={ref}
      disabled={disabled}
      className={classNames(
        'inline-flex items-center justify-center font-medium rounded-md transition-all duration-150 focus:outline-none disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:bg-none',
        variants[variant] || variants.primary,
        sizes[size] || sizes.md,
        className,
      )}
      {...props}
    >
      {children}
    </button>
  );
});
