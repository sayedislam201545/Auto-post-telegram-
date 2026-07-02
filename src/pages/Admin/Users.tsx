import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { dataService } from '../../services/dataService';
import { TelegramUser } from '../../types';
import { Search, Shield, Ban, CheckCircle, MoreVertical } from 'lucide-react';
import { Input } from '../../components/ui/Input';
import { Skeleton } from '../../components/ui/Loader';

export const AdminUsers: React.FC = () => {
  const [users, setUsers] = useState<TelegramUser[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  useEffect(() => {
    const fetchUsers = async () => {
      setLoading(true);
      try {
        const data = await dataService.getAllUsers();
        setUsers(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchUsers();
  }, []);

  const filtered = users.filter(u => 
    (u.first_name + ' ' + (u.last_name || '')).toLowerCase().includes(search.toLowerCase()) ||
    (u.username || '').toLowerCase().includes(search.toLowerCase()) ||
    u.id.toString().includes(search)
  );

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="p-4 md:p-6 lg:p-8 max-w-7xl mx-auto h-full flex flex-col"
    >
      <header className="mb-6">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-100">Users</h1>
        <p className="text-slate-400 mt-1">Manage platform users and permissions.</p>
      </header>

      <div className="mb-6 max-w-md">
        <Input 
          leftIcon={<Search size={18} />}
          placeholder="Search by name, username or ID..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="flex-1 overflow-hidden bg-white/5 border border-white/5 rounded-[24px] backdrop-blur-md flex flex-col">
        <div className="overflow-x-auto custom-scrollbar flex-1">
          <table className="w-full text-left border-collapse">
            <thead className="bg-white/5 border-b border-white/5 text-xs uppercase font-semibold text-slate-400 sticky top-0 z-10">
              <tr>
                <th className="px-6 py-4">User</th>
                <th className="px-6 py-4">ID</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 text-sm">
              {loading ? (
                Array.from({ length: 5 }).map((_, i) => (
                  <tr key={i}>
                    <td className="px-6 py-4"><Skeleton className="h-10 w-32" /></td>
                    <td className="px-6 py-4"><Skeleton className="h-6 w-24" /></td>
                    <td className="px-6 py-4"><Skeleton className="h-6 w-16" /></td>
                    <td className="px-6 py-4 text-right"><Skeleton className="h-8 w-8 ml-auto" /></td>
                  </tr>
                ))
              ) : filtered.length === 0 ? (
                <tr>
                  <td colSpan={4} className="px-6 py-8 text-center text-slate-500">No users found.</td>
                </tr>
              ) : (
                filtered.map(user => (
                  <tr key={user.id} className="hover:bg-white/5 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-tg-blue to-purple-500 flex items-center justify-center font-bold text-white shadow-lg">
                          {user.first_name.charAt(0)}
                        </div>
                        <div>
                          <p className="font-semibold text-slate-200">{user.first_name} {user.last_name}</p>
                          {user.username && <p className="text-xs text-tg-blue">@{user.username}</p>}
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 font-mono text-slate-400">{user.id}</td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-1.5 text-emerald-400 bg-emerald-400/10 w-fit px-2.5 py-1 rounded-md text-xs font-medium">
                        <CheckCircle size={14} /> Active
                      </div>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <button className="w-8 h-8 rounded-xl bg-white/5 hover:bg-white/10 flex items-center justify-center ml-auto text-slate-400 transition-colors">
                        <MoreVertical size={16} />
                      </button>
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
