import React, { useEffect, useState } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { dataService } from '../../services/dataService';
import { PostHistory } from '../../types';
import { EmptyState } from '../../components/ui/EmptyState';
import { History, CheckCircle2, XCircle, Search, Clock } from 'lucide-react';
import { Skeleton } from '../../components/ui/Loader';
import { Input } from '../../components/ui/Input';

export const HistoryTab: React.FC = () => {
  const { user } = useAuth();
  const [history, setHistory] = useState<PostHistory[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  useEffect(() => {
    if (!user) return;
    setLoading(true);
    const unsubscribe = dataService.subscribeToPostHistory(user.telegramId, (data) => {
      setHistory(data);
      setLoading(false);
    });
    return () => unsubscribe();
  }, [user]);

  const filtered = history.filter(h => 
    (h.postTitle || '').toLowerCase().includes(search.toLowerCase()) ||
    (h.errorDetails || '').toLowerCase().includes(search.toLowerCase())
  );

  if (loading) {
    return (
      <div className="space-y-4">
        <Skeleton className="h-12 w-full" />
        {[1, 2, 3].map(i => <Skeleton key={i} className="h-24 w-full" />)}
      </div>
    );
  }

  if (history.length === 0) {
    return (
      <EmptyState 
        icon={<History size={32} />}
        title="No History"
        description="Your published post history will appear here once the system starts processing."
      />
    );
  }

  return (
    <div className="flex flex-col gap-4">
      <Input 
        leftIcon={<Search size={18} />}
        placeholder="Search history..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="space-y-3">
        {filtered.map(item => (
          <div key={item.id} className="bg-white/5 border border-white/10 rounded-[18px] p-4 flex flex-col gap-3">
            <div className="flex items-start justify-between">
              <div>
                <h3 className="font-semibold text-slate-100">{item.postTitle || 'Untitled Post'}</h3>
                <div className="flex items-center gap-1.5 text-[10px] text-slate-500 mt-1">
                  <Clock size={12} />
                  <span>{new Date(item.createdAt).toLocaleString()}</span>
                </div>
              </div>
              <div className="flex items-center gap-2">
                {item.status === 'completed' ? (
                  <div className="flex items-center gap-1 text-emerald-500 bg-emerald-500/10 px-2 py-1 rounded-md text-[10px] font-medium">
                    <CheckCircle2 size={14} /> Completed
                  </div>
                ) : item.status === 'failed' ? (
                  <div className="flex items-center gap-1 text-rose-500 bg-rose-500/10 px-2 py-1 rounded-md text-[10px] font-medium">
                    <XCircle size={14} /> Failed
                  </div>
                ) : (
                  <div className="flex items-center gap-1 text-amber-500 bg-amber-500/10 px-2 py-1 rounded-md text-[10px] font-medium">
                    <Clock size={14} /> Processing
                  </div>
                )}
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-2 mt-2">
              <div className="bg-white/5 rounded-xl p-2 text-center border border-white/5">
                <div className="text-lg font-bold text-emerald-400">{item.successChannels?.length || 0}</div>
                <div className="text-[10px] text-slate-500">Success</div>
              </div>
              <div className="bg-white/5 rounded-xl p-2 text-center border border-white/5">
                <div className="text-lg font-bold text-rose-400">{item.failedChannels?.length || 0}</div>
                <div className="text-[10px] text-slate-500">Failed</div>
              </div>
            </div>
            
            {item.errorDetails && (
              <div className="mt-1 p-2 rounded-xl bg-rose-500/10 border border-rose-500/20 text-xs text-rose-400">
                {item.errorDetails}
              </div>
            )}
          </div>
        ))}
        
        {filtered.length === 0 && (
          <div className="text-center py-8 text-sm text-slate-500">No history found.</div>
        )}
      </div>
    </div>
  );
};
