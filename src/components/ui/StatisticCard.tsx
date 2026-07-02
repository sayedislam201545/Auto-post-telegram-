import React from 'react';
import { GlassCard } from './GlassCard';
import { cn } from '../../utils/cn';

interface StatisticCardProps {
  title: string;
  value: string | number;
  icon: React.ReactNode;
  trend?: {
    value: number;
    isPositive: boolean;
  };
  className?: string;
}

export const StatisticCard: React.FC<StatisticCardProps> = ({ title, value, icon, trend, className }) => {
  return (
    <div className={cn("bg-white/5 border border-white/10 p-4 rounded-[18px] backdrop-blur-md relative overflow-hidden group", className)}>
      <div className="flex flex-col">
        <span className={cn(
          "text-xs",
          title.toLowerCase().includes('success') ? "text-emerald-400" :
          title.toLowerCase().includes('fail') ? "text-rose-400" :
          "text-slate-400"
        )}>
          {title}
        </span>
        <div className="flex items-baseline gap-2 mt-1">
          <div className="text-2xl font-bold">{value}</div>
          {trend && (
            <span className={cn(
              "text-xs font-medium px-1.5 py-0.5 rounded-full backdrop-blur-sm",
              trend.isPositive ? "text-emerald-400 bg-emerald-400/10" : "text-rose-400 bg-rose-400/10"
            )}>
              {trend.isPositive ? '+' : ''}{trend.value}%
            </span>
          )}
        </div>
      </div>
    </div>
  );
};
