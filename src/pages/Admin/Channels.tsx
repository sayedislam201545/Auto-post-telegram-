import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { dataService } from '../../services/dataService';
import { Channel } from '../../types';
import { Search, Send, CheckCircle, Clock, Globe } from 'lucide-react';
import { Input } from '../../components/ui/Input';
import { Skeleton } from '../../components/ui/Loader';

export const AdminChannels: React.FC = () => {
  const [channels, setChannels] = useState<Channel[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  useEffect(() => {
    const fetchChannels = async () => {
      setLoading(true);
      try {
        const data = await dataService.getAllChannels();
        setChannels(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchChannels();
  }, []);

  const filtered = channels.filter(c => 
    c.name.toLowerCase().includes(search.toLowerCase()) ||
    (c.username || '').toLowerCase().includes(search.toLowerCase()) ||
    c.chatId.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="p-4 md:p-6 lg:p-8 max-w-7xl mx-auto h-full flex flex-col"
    >
      <header className="mb-6">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-100">Channels</h1>
        <p className="text-slate-400 mt-1">Manage platform-connected Telegram channels.</p>
      </header>

      <div className="mb-6 max-w-md">
        <Input 
          leftIcon={<Search size={18} />}
          placeholder="Search by name, username or Chat ID..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="flex-1 overflow-hidden bg-white/5 border border-white/5 rounded-[24px] backdrop-blur-md flex flex-col">
        <div className="overflow-x-auto custom-scrollbar flex-1">
          <table className="w-full text-left border-collapse">
            <thead className="bg-white/5 border-b border-white/5 text-xs uppercase font-semibold text-slate-400 sticky top-0 z-10">
              <tr>
                <th className="px-6 py-4">Channel</th>
                <th className="px-6 py-4">Chat ID</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-right">Owner ID</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 text-sm">
              {loading ? (
                Array.from({ length: 5 }).map((_, i) => (
                  <tr key={i}>
                    <td className="px-6 py-4"><Skeleton className="h-10 w-32" /></td>
                    <td className="px-6 py-4"><Skeleton className="h-6 w-24" /></td>
                    <td className="px-6 py-4"><Skeleton className="h-6 w-16" /></td>
                    <td className="px-6 py-4 text-right"><Skeleton className="h-6 w-24 ml-auto" /></td>
                  </tr>
                ))
              ) : filtered.length === 0 ? (
                <tr>
                  <td colSpan={4} className="px-6 py-8 text-center text-slate-500">No channels found.</td>
                </tr>
              ) : (
                filtered.map(channel => (
                  <tr key={channel.id} className="hover:bg-white/5 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center font-bold text-white shadow-lg">
                          <Send size={18} />
                        </div>
                        <div>
                          <p className="font-semibold text-slate-200">{channel.name}</p>
                          {channel.username && <p className="text-xs text-indigo-400">@{channel.username}</p>}
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 font-mono text-slate-400">{channel.chatId}</td>
                    <td className="px-6 py-4">
                      {channel.isVerified ? (
                        <div className="flex items-center gap-1.5 text-emerald-400 bg-emerald-400/10 w-fit px-2.5 py-1 rounded-md text-xs font-medium">
                          <CheckCircle size={14} /> Verified
                        </div>
                      ) : (
                        <div className="flex items-center gap-1.5 text-amber-400 bg-amber-400/10 w-fit px-2.5 py-1 rounded-md text-xs font-medium">
                          <Clock size={14} /> Pending
                        </div>
                      )}
                    </td>
                    <td className="px-6 py-4 text-right font-mono text-slate-500">
                      {channel.userId}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </motion.div>
  );
};
