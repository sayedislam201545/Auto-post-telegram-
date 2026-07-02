import React from 'react';
import { cn } from '../../utils/cn';
import { Loader2 } from 'lucide-react';
import { motion, HTMLMotionProps } from 'motion/react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'glass' | 'danger';
  size?: 'sm' | 'md' | 'lg' | 'icon';
  isLoading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', isLoading, leftIcon, rightIcon, children, disabled, ...props }, ref) => {
    
    const variants = {
      primary: "bg-tg-blue hover:bg-tg-blue-hover text-white shadow-lg shadow-tg-blue/25 border border-tg-blue-hover/50",
      secondary: "bg-navy-700 hover:bg-navy-600 text-white border border-glass-border",
      glass: "bg-glass hover:bg-glass-hover text-white border border-glass-border backdrop-blur-md",
      danger: "bg-rose-500/20 hover:bg-rose-500/30 text-rose-400 border border-rose-500/30",
    };

    const sizes = {
      sm: "h-9 px-3 text-xs rounded-xl",
      md: "h-11 px-5 text-sm rounded-2xl",
      lg: "h-14 px-8 text-base rounded-[18px]",
      icon: "h-11 w-11 flex items-center justify-center rounded-2xl p-0",
    };

    return (
      <button
        ref={ref}
        disabled={isLoading || disabled}
        className={cn(
          "inline-flex items-center justify-center gap-2 font-medium transition-all duration-200 active:scale-[0.98]",
          "disabled:opacity-50 disabled:pointer-events-none",
          variants[variant],
          sizes[size],
          className
        )}
        {...props}
      >
        {isLoading && <Loader2 className="w-4 h-4 animate-spin" />}
        {!isLoading && leftIcon}
        {children}
        {!isLoading && rightIcon}
      </button>
    );
  }
);
Button.displayName = 'Button';
