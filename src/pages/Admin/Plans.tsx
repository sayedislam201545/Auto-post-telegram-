import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Crown, Plus, Trash2, Edit2, CheckCircle, XCircle } from 'lucide-react';
import { Button } from '../../components/ui/Button';
import { useToast } from '../../contexts/ToastContext';
import { PremiumPlan } from '../../types';
import { Skeleton } from '../../components/ui/Loader';

const mockPlans: PremiumPlan[] = [
  { 
    id: '1', name: 'Starter', price: 9.99, maxChannels: 5, maxDailyPosts: 50, maxMonthlyPosts: 1000,
    priorityQueue: false, verificationBadge: false, features: ['Basic Analytics', 'Standard Support'],
    isActive: true, createdAt: Date.now()
  },
  { 
    id: '2', name: 'Pro', price: 29.99, maxChannels: 20, maxDailyPosts: 200, maxMonthlyPosts: 5000,
    priorityQueue: true, verificationBadge: true, features: ['Advanced Analytics', 'Priority Support', 'Custom Branding'],
    isActive: true, createdAt: Date.now()
  },
];

export const AdminPlans: React.FC = () => {
  const { success } = useToast();
  const [plans, setPlans] = useState<PremiumPlan[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // In a real app this would fetch from Firebase
    setLoading(true);
    setTimeout(() => {
      setPlans(mockPlans);
      setLoading(false);
    }, 600);
  }, []);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="p-4 md:p-6 lg:p-8 max-w-7xl mx-auto h-full overflow-y-auto custom-scrollbar"
    >
      <header className="mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-slate-100 flex items-center gap-3">
            <Crown className="text-amber-400" />
            Premium Plans
          </h1>
          <p className="text-slate-400 mt-1">Manage subscription tiers and limits.</p>
        </div>
        <Button leftIcon={<Plus size={18} />}>Create Plan</Button>
      </header>

      <div className="grid md:grid-cols-2 gap-6">
        {loading ? (
          Array.from({ length: 2 }).map((_, i) => (
            <div key={i} className="bg-white/5 border border-white/5 rounded-[24px] p-6 h-80">
               <Skeleton className="h-8 w-1/2 mb-4" />
               <Skeleton className="h-12 w-1/3 mb-6" />
               <div className="space-y-3">
                 <Skeleton className="h-4 w-full" />
                 <Skeleton className="h-4 w-full" />
                 <Skeleton className="h-4 w-4/5" />
               </div>
            </div>
          ))
        ) : plans.length === 0 ? (
          <div className="col-span-2 text-center py-12 text-slate-500 bg-white/5 border border-white/5 rounded-2xl">
            No plans configured.
          </div>
        ) : (
          plans.map(plan => (
            <div key={plan.id} className="bg-white/5 border border-white/10 rounded-[24px] p-6 flex flex-col relative overflow-hidden group hover:border-amber-500/30 transition-all">
              {/* Glow effect */}
              <div className="absolute -inset-1 bg-gradient-to-r from-amber-500/0 via-amber-500/5 to-amber-500/0 opacity-0 group-hover:opacity-100 transition-opacity blur-xl pointer-events-none" />
              
              <div className="flex justify-between items-start mb-4 relative z-10">
                <h3 className="text-2xl font-bold text-slate-100">{plan.name}</h3>
                <div className="flex gap-2">
                  <button className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-slate-300 transition-colors">
                    <Edit2 size={16} />
                  </button>
                  <button className="p-2 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 transition-colors">
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
              
              <div className="mb-6 relative z-10">
                <span className="text-4xl font-extrabold text-white">${plan.price}</span>
                <span className="text-slate-400">/month</span>
              </div>

              <div className="space-y-3 mb-8 flex-1 relative z-10 text-sm">
                <div className="flex items-center justify-between text-slate-300">
                  <span>Max Channels</span>
                  <span className="font-bold text-slate-100">{plan.maxChannels}</span>
                </div>
                <div className="flex items-center justify-between text-slate-300">
                  <span>Daily Posts Limit</span>
                  <span className="font-bold text-slate-100">{plan.maxDailyPosts}</span>
                </div>
                <div className="flex items-center justify-between text-slate-300">
                  <span>Monthly Posts Limit</span>
                  <span className="font-bold text-slate-100">{plan.maxMonthlyPosts}</span>
                </div>
                
                <div className="pt-4 border-t border-white/5 space-y-2 mt-4">
                  <div className="flex items-center gap-2 text-slate-300">
                    {plan.priorityQueue ? <CheckCircle size={16} className="text-emerald-400" /> : <XCircle size={16} className="text-slate-600" />}
                    Priority Post Queue
                  </div>
                  <div className="flex items-center gap-2 text-slate-300">
                    {plan.verificationBadge ? <CheckCircle size={16} className="text-emerald-400" /> : <XCircle size={16} className="text-slate-600" />}
                    Verification Badge
                  </div>
                  {plan.features.map((feature, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-slate-300">
                      <CheckCircle size={16} className="text-emerald-400" />
                      {feature}
                    </div>
                  ))}
                </div>
              </div>

              <Button className="w-full relative z-10" variant="secondary">Manage Plan</Button>
            </div>
          ))
        )}
      </div>
    </motion.div>
  );
};
