import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { StatisticCard } from '../../components/ui/StatisticCard';
import { Users, Send, FileText, CheckCircle, XCircle, Activity, Globe } from 'lucide-react';
import { dataService } from '../../services/dataService';
import { Post, Channel, AppUser } from '../../types';

export const AdminDashboard: React.FC = () => {
  const [users, setUsers] = useState<AppUser[]>([]);
  const [posts, setPosts] = useState<Post[]>([]);
  const [channels, setChannels] = useState<Channel[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // In a real app we'd fetch all users, posts, channels using admin privileges.
    // Since this is a demo, we'll mock the fetching or use an admin method if implemented.
    const fetchAdminData = async () => {
      setLoading(true);
      try {
        // Mocking admin data fetch
        const fetchedUsers = await dataService.getAllUsers();
        const fetchedPosts = await dataService.getAllPosts();
        const fetchedChannels = await dataService.getAllChannels();
        
        setUsers(fetchedUsers);
        setPosts(fetchedPosts);
        setChannels(fetchedChannels);
      } catch (err) {
        console.error("Failed to fetch admin data", err);
      } finally {
        setLoading(false);
      }
    };
    
    fetchAdminData();
  }, []);

  const successfulPosts = posts.filter(p => p.status === 'completed').length;
  const failedPosts = posts.filter(p => p.status === 'failed').length;
  const postsToday = posts.filter(p => new Date(p.createdAt).toDateString() === new Date().toDateString()).length;

  const stats = [
    { title: 'Total Users', value: users.length, icon: <Users size={16} /> },
    { title: 'Total Channels', value: channels.length, icon: <Send size={16} /> },
    { title: 'Total Posts', value: posts.length, icon: <FileText size={16} /> },
    { title: 'Posts Today', value: postsToday, icon: <Activity size={16} className="text-blue-400" /> },
    { title: 'Success', value: successfulPosts, icon: <CheckCircle size={16} className="text-emerald-400" /> },
    { title: 'Failed', value: failedPosts, icon: <XCircle size={16} className="text-rose-400" /> },
  ];

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="p-4 md:p-6 lg:p-8 max-w-7xl mx-auto h-full overflow-y-auto custom-scrollbar"
    >
      <header className="mb-8">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-100">Overview</h1>
        <p className="text-slate-400 mt-1">Platform live statistics and activity.</p>
      </header>

      <section className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-8">
        {stats.map((stat, idx) => (
          <StatisticCard
            key={idx}
            title={stat.title}
            value={loading ? '-' : stat.value}
            icon={stat.icon}
          />
        ))}
      </section>

      <section className="grid md:grid-cols-2 gap-6">
        <div className="bg-white/5 border border-white/5 rounded-[24px] p-6 backdrop-blur-md">
          <h2 className="text-lg font-bold text-slate-100 mb-4 flex items-center gap-2">
            <Globe size={18} className="text-rose-400" /> Recent Users
          </h2>
          {loading ? (
            <div className="text-slate-500 text-sm">Loading users...</div>
          ) : users.length === 0 ? (
            <div className="text-slate-500 text-sm">No users found.</div>
          ) : (
            <div className="space-y-3">
              {users.slice(0, 5).map(u => (
                <div key={u.telegramId} className="flex items-center gap-3 bg-white/5 p-3 rounded-xl border border-white/5">
                  <div className="w-8 h-8 rounded-full bg-rose-500/10 text-rose-500 flex items-center justify-center font-bold">
                    {(u.firstName || (u as any).first_name || '?').charAt(0)}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-slate-200">{(u.firstName || (u as any).first_name || 'Unknown')} {(u.lastName || (u as any).last_name || '')}</p>
                    <p className="text-xs text-slate-500">ID: {u.telegramId || (u as any).id}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="bg-white/5 border border-white/5 rounded-[24px] p-6 backdrop-blur-md">
          <h2 className="text-lg font-bold text-slate-100 mb-4 flex items-center gap-2">
            <Activity size={18} className="text-rose-400" /> Platform Activity
          </h2>
          {loading ? (
            <div className="text-slate-500 text-sm">Loading activity...</div>
          ) : posts.length === 0 ? (
            <div className="text-slate-500 text-sm">No recent posts.</div>
          ) : (
            <div className="space-y-3">
              {posts.slice(0, 5).map(p => (
                <div key={p.id} className="flex items-center gap-3 bg-white/5 p-3 rounded-xl border border-white/5">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold ${
                    p.status === 'completed' ? 'bg-emerald-500/10 text-emerald-500' :
                    p.status === 'failed' ? 'bg-rose-500/10 text-rose-500' : 'bg-blue-500/10 text-blue-500'
                  }`}>
                    <FileText size={14} />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-semibold text-slate-200 truncate">{p.title || 'Untitled Post'}</p>
                    <p className="text-xs text-slate-500">{new Date(p.createdAt).toLocaleString()}</p>
                  </div>
                  <div className={`text-xs px-2 py-1 rounded-md ${
                    p.status === 'completed' ? 'bg-emerald-500/10 text-emerald-500' :
                    p.status === 'failed' ? 'bg-rose-500/10 text-rose-500' : 'bg-blue-500/10 text-blue-500'
                  }`}>
                    {p.status}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </motion.div>
  );
};
