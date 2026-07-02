import React, { useEffect, useState } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { dataService } from '../../services/dataService';
import { ChannelHistory } from '../../types';
import { EmptyState } from '../../components/ui/EmptyState';
import { History, Search, PlusCircle, Trash2, Edit2, ShieldAlert } from 'lucide-react';
import { Skeleton } from '../../components/ui/Loader';
import { Input } from '../../components/ui/Input';

export const ChannelHistoryTab: React.FC = () => {
  const { user } = useAuth();
  const [history, setHistory] = useState<ChannelHistory[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  useEffect(() => {
    if (!user) return;
    setLoading(true);
    const unsubscribe = dataService.subscribeToChannelHistory(user.telegramId, (data) => {
      setHistory(data);
      setLoading(false);
    });
    return () => unsubscribe();
  }, [user]);

  const filtered = history.filter(h => 
    (h.channelName || '').toLowerCase().includes(search.toLowerCase()) ||
    (h.details || '').toLowerCase().includes(search.toLowerCase())
  );

  if (loading) {
    return (
      <div className="space-y-4">
        <Skeleton className="h-12 w-full" />
        {[1, 2, 3].map(i => <Skeleton key={i} className="h-20 w-full" />)}
      </div>
    );
  }

  if (history.length === 0) {
    return (
      <EmptyState 
        icon={<History size={32} />}
        title="No History"
        description="Your channel management history will appear here."
      />
    );
  }

  const getActionIcon = (action: string) => {
    switch (action) {
      case 'added': return <div className="w-8 h-8 rounded-full bg-emerald-500/10 text-emerald-500 flex items-center justify-center shrink-0"><PlusCircle size={16} /></div>;
      case 'deleted': return <div className="w-8 h-8 rounded-full bg-rose-500/10 text-rose-500 flex items-center justify-center shrink-0"><Trash2 size={16} /></div>;
      case 'updated': return <div className="w-8 h-8 rounded-full bg-blue-500/10 text-blue-500 flex items-center justify-center shrink-0"><Edit2 size={16} /></div>;
      case 'verification_changed': return <div className="w-8 h-8 rounded-full bg-amber-500/10 text-amber-500 flex items-center justify-center shrink-0"><ShieldAlert size={16} /></div>;
      default: return <div className="w-8 h-8 rounded-full bg-slate-500/10 text-slate-500 flex items-center justify-center shrink-0"><History size={16} /></div>;
    }
  };

  return (
    <div className="flex flex-col gap-4">
      <Input 
        leftIcon={<Search size={18} />}
        placeholder="Search history..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="space-y-2">
        {filtered.map(item => (
          <div key={item.id} className="bg-white/5 border border-white/5 rounded-[18px] p-3 flex items-center gap-3">
            {getActionIcon(item.action)}
            <div className="flex-1 overflow-hidden">
              <div className="flex justify-between items-start">
                <h3 className="text-sm font-semibold text-slate-100 truncate pr-2">{item.channelName}</h3>
                <span className="text-[10px] text-slate-500 whitespace-nowrap">{new Date(item.createdAt).toLocaleDateString()}</span>
              </div>
              <p className="text-xs text-slate-400 mt-0.5 truncate">{item.details}</p>
            </div>
          </div>
        ))}
        
        {filtered.length === 0 && (
          <div className="text-center py-8 text-sm text-slate-500">No history found.</div>
        )}
      </div>
    </div>
  );
};
