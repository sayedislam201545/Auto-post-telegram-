import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Bell, Plus, Trash2, Edit2, AlertCircle } from 'lucide-react';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { useToast } from '../../contexts/ToastContext';
import { Notice } from '../../types';
import { Skeleton } from '../../components/ui/Loader';

// Mocking data service for notices since it's not fully implemented in dataService.ts yet
const mockNotices: Notice[] = [
  { id: '1', title: 'System Maintenance', message: 'Platform will be down for 10 minutes at midnight UTC.', type: 'maintenance', isActive: true, createdAt: Date.now() - 100000 },
  { id: '2', title: 'New Feature: Post Scheduling', message: 'You can now schedule posts for future delivery!', type: 'update', isActive: true, createdAt: Date.now() - 500000 },
];

export const AdminNotices: React.FC = () => {
  const { success, error } = useToast();
  const [notices, setNotices] = useState<Notice[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // In a real app this would fetch from Firebase
    setLoading(true);
    setTimeout(() => {
      setNotices(mockNotices);
      setLoading(false);
    }, 600);
  }, []);

  const handleDelete = (id: string) => {
    setNotices(notices.filter(n => n.id !== id));
    success('Notice deleted successfully');
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="p-4 md:p-6 lg:p-8 max-w-5xl mx-auto h-full overflow-y-auto custom-scrollbar"
    >
      <header className="mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-slate-100 flex items-center gap-3">
            <Bell className="text-amber-400" />
            System Notices
          </h1>
          <p className="text-slate-400 mt-1">Manage global announcements and maintenance alerts.</p>
        </div>
        <Button leftIcon={<Plus size={18} />}>Create Notice</Button>
      </header>

      <div className="space-y-4">
        {loading ? (
          Array.from({ length: 2 }).map((_, i) => (
            <div key={i} className="bg-white/5 border border-white/5 rounded-2xl p-6">
               <Skeleton className="h-6 w-1/3 mb-2" />
               <Skeleton className="h-4 w-2/3" />
            </div>
          ))
        ) : notices.length === 0 ? (
          <div className="text-center py-12 text-slate-500 bg-white/5 border border-white/5 rounded-2xl">
            No active notices.
          </div>
        ) : (
          notices.map(notice => (
            <div key={notice.id} className="bg-white/5 border border-white/5 rounded-2xl p-5 flex flex-col sm:flex-row gap-4 justify-between transition-colors hover:bg-white/10">
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <h3 className="text-lg font-bold text-slate-200">{notice.title}</h3>
                  <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${
                    notice.type === 'maintenance' ? 'bg-amber-500/20 text-amber-400' :
                    notice.type === 'update' ? 'bg-emerald-500/20 text-emerald-400' :
                    'bg-blue-500/20 text-blue-400'
                  }`}>
                    {notice.type}
                  </span>
                </div>
                <p className="text-slate-400 text-sm leading-relaxed">{notice.message}</p>
                <p className="text-slate-500 text-xs mt-3">Created: {new Date(notice.createdAt).toLocaleString()}</p>
              </div>
              <div className="flex sm:flex-col gap-2 shrink-0">
                <button className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-3 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-slate-300 transition-colors text-sm">
                  <Edit2 size={16} /> Edit
                </button>
                <button 
                  onClick={() => handleDelete(notice.id)}
                  className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-3 py-2 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 transition-colors text-sm"
                >
                  <Trash2 size={16} /> Delete
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </motion.div>
  );
};
