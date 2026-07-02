import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { dataService } from '../../services/dataService';
import { SystemLog } from '../../types';
import { FileTerminal, AlertCircle, Info, AlertTriangle, Search } from 'lucide-react';
import { Input } from '../../components/ui/Input';
import { Skeleton } from '../../components/ui/Loader';

export const AdminLogs: React.FC = () => {
  const [logs, setLogs] = useState<SystemLog[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  useEffect(() => {
    // In a real app this would fetch from Firebase
    // Mocking logs for the UI presentation
    setLoading(true);
    setTimeout(() => {
      setLogs([
        { id: '1', level: 'error', message: 'Failed to send post to channel -100123456', details: 'Bot is not an admin', createdAt: Date.now() - 1000 * 60 * 5 },
        { id: '2', level: 'info', message: 'User 123456 logged in', createdAt: Date.now() - 1000 * 60 * 30 },
        { id: '3', level: 'warning', message: 'Rate limit approaching for bot API', createdAt: Date.now() - 1000 * 60 * 60 },
        { id: '4', level: 'info', message: 'Post #99 published successfully to 3 channels', createdAt: Date.now() - 1000 * 60 * 120 },
      ]);
      setLoading(false);
    }, 1000);
  }, []);

  const filtered = logs.filter(l => 
    l.message.toLowerCase().includes(search.toLowerCase()) || 
    (l.details || '').toLowerCase().includes(search.toLowerCase())
  );

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="p-4 md:p-6 lg:p-8 max-w-7xl mx-auto h-full flex flex-col"
    >
      <header className="mb-6">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-100 flex items-center gap-3">
          <FileTerminal className="text-rose-400" />
          System Logs
        </h1>
        <p className="text-slate-400 mt-1">Real-time system events, errors, and security logs.</p>
      </header>

      <div className="mb-6 max-w-md">
        <Input 
          leftIcon={<Search size={18} />}
          placeholder="Search logs..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="flex-1 overflow-hidden bg-white/5 border border-white/5 rounded-[24px] backdrop-blur-md flex flex-col p-4 font-mono text-sm">
        <div className="overflow-y-auto custom-scrollbar flex-1 space-y-2">
          {loading ? (
             Array.from({ length: 5 }).map((_, i) => (
              <div key={i} className="flex gap-4 p-2 rounded-lg bg-white/5">
                 <Skeleton className="h-4 w-32 shrink-0" />
                 <Skeleton className="h-4 flex-1" />
              </div>
            ))
          ) : filtered.length === 0 ? (
            <div className="text-slate-500 text-center py-8">No logs match your search.</div>
          ) : (
            filtered.map(log => (
              <div key={log.id} className="flex flex-col sm:flex-row sm:items-start gap-2 sm:gap-4 p-3 rounded-lg hover:bg-white/5 transition-colors border border-transparent hover:border-white/5">
                <div className="flex items-center gap-2 shrink-0 w-48 text-slate-500">
                  {log.level === 'error' && <AlertCircle size={14} className="text-rose-400" />}
                  {log.level === 'warning' && <AlertTriangle size={14} className="text-amber-400" />}
                  {log.level === 'info' && <Info size={14} className="text-blue-400" />}
                  <span>{new Date(log.createdAt).toLocaleString()}</span>
                </div>
                
                <div className="flex-1 min-w-0">
                  <p className={
                    log.level === 'error' ? 'text-rose-300' :
                    log.level === 'warning' ? 'text-amber-300' : 'text-slate-300'
                  }>{log.message}</p>
                  
                  {log.details && (
                    <p className="text-xs text-slate-500 mt-1 pl-4 border-l-2 border-white/10">{log.details}</p>
                  )}
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </motion.div>
  );
};
