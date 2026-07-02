import React, { useEffect, useState } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { dataService } from '../../services/dataService';
import { Channel } from '../../types';
import { EmptyState } from '../../components/ui/EmptyState';
import { Send, Trash2, ShieldCheck, ShieldAlert, Search } from 'lucide-react';
import { Skeleton } from '../../components/ui/Loader';
import { useConfirm } from '../../contexts/ConfirmContext';
import { useToast } from '../../contexts/ToastContext';
import { Input } from '../../components/ui/Input';

export const MyChannelsTab: React.FC = () => {
  const { user } = useAuth();
  const { confirm } = useConfirm();
  const { success, error } = useToast();
  
  const [channels, setChannels] = useState<Channel[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  useEffect(() => {
    if (!user) return;
    setLoading(true);
    const unsubscribe = dataService.subscribeToChannels(user.telegramId, (data) => {
      setChannels(data);
      setLoading(false);
    });
    return () => unsubscribe();
  }, [user]);

  const handleDelete = async (channelId: string, channelName: string) => {
    if (!user) return;
    const isConfirmed = await confirm({
      title: 'Remove Channel',
      message: `Are you sure you want to remove ${channelName}? Auto-posting to this channel will stop.`,
      isDestructive: true,
      confirmText: 'Remove'
    });

    if (isConfirmed) {
      try {
        await dataService.deleteChannel(user.telegramId, channelId, channelName);
        success('Channel removed');
      } catch (err: any) {
        error(err.message || 'Failed to remove');
      }
    }
  };

  const filtered = channels.filter(c => 
    c.name.toLowerCase().includes(search.toLowerCase()) ||
    c.username.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) {
    return (
      <div className="space-y-4">
        <Skeleton className="h-12 w-full" />
        {[1, 2].map(i => <Skeleton key={i} className="h-32 w-full" />)}
      </div>
    );
  }

  if (channels.length === 0) {
    return (
      <EmptyState 
        icon={<Send size={32} />}
        title="No Channels"
        description="You haven't connected any channels. Switch to the Add Channel tab to get started."
      />
    );
  }

  return (
    <div className="flex flex-col gap-4">
      <Input 
        leftIcon={<Search size={18} />}
        placeholder="Search channels..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="space-y-3">
        {filtered.map(channel => (
          <div key={channel.id} className="bg-white/5 border border-white/10 rounded-[18px] p-4 flex flex-col gap-3">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-tg-blue to-tg-blue-hover p-[1.5px]">
                  <div className="w-full h-full rounded-full bg-navy-800 flex items-center justify-center text-white font-bold text-sm uppercase">
                    {channel.name.charAt(0)}
                  </div>
                </div>
                <div>
                  <h3 className="font-semibold text-slate-100">{channel.name}</h3>
                  <p className="text-xs text-tg-blue font-medium mt-0.5">{channel.username}</p>
                </div>
              </div>
              <button 
                onClick={() => handleDelete(channel.id, channel.name)}
                className="w-8 h-8 flex items-center justify-center rounded-xl bg-rose-500/10 hover:bg-rose-500/20 text-rose-500 transition-colors"
              >
                <Trash2 size={16} />
              </button>
            </div>
            
            <div className="flex items-center gap-4 mt-1 bg-navy-900/50 p-2 rounded-xl border border-white/5">
              <div className="flex-1">
                <span className="text-[10px] text-slate-500 block mb-0.5">Chat ID</span>
                <span className="text-xs font-mono text-slate-300">{channel.chatId}</span>
              </div>
              <div className="w-px h-6 bg-white/10"></div>
              <div className="flex-1">
                <span className="text-[10px] text-slate-500 block mb-0.5">Status</span>
                <div className="flex items-center gap-1">
                  {channel.verificationStatus === 'verified' ? (
                    <><ShieldCheck size={14} className="text-emerald-500" /> <span className="text-xs text-emerald-500 font-medium">Verified</span></>
                  ) : (
                    <><ShieldAlert size={14} className="text-amber-500" /> <span className="text-xs text-amber-500 font-medium">Unverified</span></>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
        
        {filtered.length === 0 && (
          <div className="text-center py-8 text-sm text-slate-500">No channels found.</div>
        )}
      </div>
    </div>
  );
};
