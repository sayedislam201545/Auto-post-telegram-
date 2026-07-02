import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { BarChart2, TrendingUp, Users, Send, FileText } from 'lucide-react';
import { StatisticCard } from '../../components/ui/StatisticCard';
import { Skeleton } from '../../components/ui/Loader';

// Simplified Analytics Dashboard without complex charts to keep bundle small,
// using Tailwind for visual representation
export const AdminAnalytics: React.FC = () => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // In a real app this would fetch analytics data from backend
    setTimeout(() => {
      setLoading(false);
    }, 800);
  }, []);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="p-4 md:p-6 lg:p-8 max-w-7xl mx-auto h-full overflow-y-auto custom-scrollbar"
    >
      <header className="mb-8">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-100 flex items-center gap-3">
          <BarChart2 className="text-emerald-400" />
          Platform Analytics
        </h1>
        <p className="text-slate-400 mt-1">Key performance metrics and growth trends.</p>
      </header>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        <StatisticCard title="Daily Active Users" value={loading ? '-' : 142} icon={<Users size={16} />} />
        <StatisticCard title="Posts Today" value={loading ? '-' : 892} icon={<FileText size={16} />} />
        <StatisticCard title="New Channels" value={loading ? '-' : 24} icon={<Send size={16} />} />
        <StatisticCard title="Success Rate" value={loading ? '-' : '98.5%'} icon={<TrendingUp size={16} className="text-emerald-400" />} />
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-white/5 border border-white/5 rounded-[24px] p-6 backdrop-blur-md">
          <h2 className="text-lg font-bold text-slate-100 mb-6">Posting Volume (Last 7 Days)</h2>
          {loading ? (
             <Skeleton className="h-48 w-full" />
          ) : (
            <div className="flex items-end gap-2 h-48 w-full">
              {/* Mock Bar Chart using HTML/CSS */}
              {[30, 45, 60, 40, 80, 55, 95].map((height, i) => (
                <div key={i} className="flex-1 flex flex-col justify-end items-center group relative h-full">
                  <div className="w-full bg-blue-500/20 hover:bg-blue-500 rounded-t-sm transition-all duration-300 relative group" style={{ height: `${height}%` }}>
                    <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-navy-800 text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none border border-white/10 whitespace-nowrap z-10">
                      {Math.floor(height * 2.5)} posts
                    </div>
                  </div>
                  <span className="text-[10px] text-slate-500 mt-2">
                    {new Date(Date.now() - (6 - i) * 86400000).toLocaleDateString(undefined, { weekday: 'short' })}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="bg-white/5 border border-white/5 rounded-[24px] p-6 backdrop-blur-md">
          <h2 className="text-lg font-bold text-slate-100 mb-6">User Growth</h2>
          {loading ? (
             <Skeleton className="h-48 w-full" />
          ) : (
            <div className="flex items-end gap-2 h-48 w-full">
              {/* Mock Bar Chart using HTML/CSS */}
              {[10, 15, 25, 45, 60, 75, 100].map((height, i) => (
                <div key={i} className="flex-1 flex flex-col justify-end items-center group relative h-full">
                  <div className="w-full bg-emerald-500/20 hover:bg-emerald-500 rounded-t-sm transition-all duration-300 relative group" style={{ height: `${height}%` }}>
                    <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-navy-800 text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none border border-white/10 whitespace-nowrap z-10">
                      {Math.floor(height * 1.5)} users
                    </div>
                  </div>
                  <span className="text-[10px] text-slate-500 mt-2">
                    {new Date(Date.now() - (6 - i) * 86400000).toLocaleDateString(undefined, { weekday: 'short' })}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
};
