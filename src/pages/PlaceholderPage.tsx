import React from 'react';
import { GlassCard } from '../components/ui/GlassCard';

export const PlaceholderPage: React.FC<{ title: string }> = ({ title }) => {
  return (
    <div className="p-4 flex flex-col h-full">
      <h1 className="text-2xl font-bold tracking-tight mb-4">{title}</h1>
      <GlassCard className="flex-1 flex flex-col items-center justify-center text-center p-8 gap-4">
        <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center text-white/30 mb-2">
          {/* Placeholder icon space */}
          <span className="text-2xl">🚧</span>
        </div>
        <h2 className="text-lg font-medium text-white/90">{title} Module</h2>
        <p className="text-sm text-white/50 max-w-xs">
          This section is part of the application foundation. The detailed functionality will be implemented in future phases.
        </p>
      </GlassCard>
    </div>
  );
};
