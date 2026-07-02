import React from 'react';
import { cn } from '../../utils/cn';

interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
}

export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, label, error, ...props }, ref) => {
    return (
      <div className="flex flex-col gap-1.5 w-full">
        {label && (
          <label className="text-xs font-semibold text-slate-400 ml-1">
            {label}
          </label>
        )}
        <textarea
          ref={ref}
          className={cn(
            "w-full bg-white/5 border rounded-[16px] px-4 py-3.5 text-sm text-slate-100 placeholder:text-slate-500",
            "focus:outline-none focus:ring-2 transition-all duration-200 resize-none min-h-[100px]",
            error 
              ? "border-rose-500/50 focus:border-rose-500 focus:ring-rose-500/20 bg-rose-500/5" 
              : "border-white/10 focus:border-tg-blue focus:ring-tg-blue/20 hover:bg-white/10",
            className
          )}
          {...props}
        />
        {error && (
          <span className="text-[11px] text-rose-400 ml-1 font-medium">{error}</span>
        )}
      </div>
    );
  }
);
Textarea.displayName = 'Textarea';
