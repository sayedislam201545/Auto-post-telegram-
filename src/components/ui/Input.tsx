import React from 'react';
import { cn } from '../../utils/cn';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  leftIcon?: React.ReactNode;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, label, error, leftIcon, ...props }, ref) => {
    return (
      <div className="flex flex-col gap-1.5 w-full">
        {label && (
          <label className="text-xs font-semibold text-slate-400 ml-1">
            {label}
          </label>
        )}
        <div className="relative">
          {leftIcon && (
            <div className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">
              {leftIcon}
            </div>
          )}
          <input
            ref={ref}
            className={cn(
              "w-full bg-white/5 border rounded-[16px] px-4 py-3.5 text-sm text-slate-100 placeholder:text-slate-500",
              "focus:outline-none focus:ring-2 transition-all duration-200",
              leftIcon && "pl-10",
              error 
                ? "border-rose-500/50 focus:border-rose-500 focus:ring-rose-500/20 bg-rose-500/5" 
                : "border-white/10 focus:border-tg-blue focus:ring-tg-blue/20 hover:bg-white/10",
              className
            )}
            {...props}
          />
        </div>
        {error && (
          <span className="text-[11px] text-rose-400 ml-1 font-medium">{error}</span>
        )}
      </div>
    );
  }
);
Input.displayName = 'Input';
