import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { useAuth } from '../contexts/AuthContext';
import { StatisticCard } from '../components/ui/StatisticCard';
import { Send, CheckCircle, XCircle, PenSquare, Settings, Activity } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { cn } from '../utils/cn';
import { dataService } from '../services/dataService';
import { Post, Channel } from '../types';

export const Dashboard: React.FC = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [posts, setPosts] = useState<Post[]>([]);
  const [channels, setChannels] = useState<Channel[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;
    
    setLoading(true);
    let initialPostsLoaded = false;
    let initialChannelsLoaded = false;

    const unsubscribePosts = dataService.subscribeToPosts(user.telegramId, (fetchedPosts) => {
      setPosts(fetchedPosts);
      initialPostsLoaded = true;
      if (initialChannelsLoaded) setLoading(false);
    });

    const unsubscribeChannels = dataService.subscribeToChannels(user.telegramId, (fetchedChannels) => {
      setChannels(fetchedChannels);
      initialChannelsLoaded = true;
      if (initialPostsLoaded) setLoading(false);
    });

    return () => {
      unsubscribePosts();
      unsubscribeChannels();
    };
  }, [user]);

  const successfulPosts = posts.filter(p => p.status === 'completed').length;
  const failedPosts = posts.filter(p => p.status === 'failed').length;

  const stats = [
    { title: 'Total Channels', value: channels.length, icon: <Send size={16} /> },
    { title: 'Total Posts', value: posts.length, icon: <Activity size={16} /> },
    { title: 'Successful', value: successfulPosts, icon: <CheckCircle size={16} className="text-emerald-400" /> },
    { title: 'Failed', value: failedPosts, icon: <XCircle size={16} className="text-rose-400" /> },
  ];

  // Combine latest 3 posts (pending or processing) and channels for recent activity
  const recentActivity = [
    ...posts.slice(0, 3).map(p => ({
      id: `p_${p.id}`,
      title: p.title || 'Untitled Post',
      subtitle: p.status,
      type: 'post' as const,
      status: p.status === 'completed' ? 'success' as const : (p.status === 'failed' ? 'failed' as const : 'pending' as const),
      time: new Date(p.createdAt).toLocaleDateString()
    })),
    ...channels.slice(0, 2).map(c => ({
      id: `c_${c.id}`,
      title: c.name,
      subtitle: c.username,
      type: 'channel' as const,
      status: c.verificationStatus === 'verified' ? 'success' as const : 'pending' as const,
      time: new Date(c.createdAt).toLocaleDateString()
    }))
  ].sort((a, b) => new Date(b.time).getTime() - new Date(a.time).getTime()).slice(0, 4);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="p-5 flex flex-col gap-5"
    >
      {/* Welcome Section */}
      <section className="bg-gradient-to-br from-tg-blue/20 to-transparent border border-tg-blue/30 p-5 rounded-[18px] relative overflow-hidden group">
        <div className="relative z-10">
          <h2 className="text-xs font-bold text-tg-blue uppercase tracking-wider mb-1">Overview</h2>
          <p className="text-xl font-semibold">Dashboard</p>
          <p className="text-xs text-slate-400 mt-1">Premium Auto Post Platform Active</p>
        </div>
        <Activity className="absolute right-[-10px] bottom-[-10px] w-24 h-24 text-tg-blue/10 group-hover:scale-110 transition-transform" />
      </section>

      {/* Stats Grid */}
      <section className="grid grid-cols-2 gap-3">
        {stats.map((stat, idx) => (
          <StatisticCard
            key={idx}
            title={stat.title}
            value={loading ? '-' : stat.value}
            icon={stat.icon}
          />
        ))}
      </section>

      {/* Quick Actions */}
      <section className="space-y-3">
        <button 
          onClick={() => navigate('/create')}
          className="w-full bg-tg-blue text-white py-4 px-6 rounded-[18px] flex items-center justify-between font-bold shadow-lg shadow-tg-blue/20 active:scale-[0.98] transition-transform"
        >
          <span className="flex items-center gap-3">
            <PenSquare size={20} className="stroke-[2.5px]" />
            Create New Post
          </span>
          <Send size={20} />
        </button>
        <div className="grid grid-cols-2 gap-3">
          <button 
            onClick={() => navigate('/channels')}
            className="bg-white/5 border border-white/10 py-4 px-4 rounded-[18px] flex flex-col items-center gap-2 hover:bg-white/10 transition-colors"
          >
            <Send size={20} className="text-tg-blue stroke-2" />
            <span className="text-xs font-semibold">Channels</span>
          </button>
          <button 
            onClick={() => navigate('/settings')}
            className="bg-white/5 border border-white/10 py-4 px-4 rounded-[18px] flex flex-col items-center gap-2 hover:bg-white/10 transition-colors"
          >
            <Settings size={20} className="text-tg-blue stroke-2" />
            <span className="text-xs font-semibold">Settings</span>
          </button>
        </div>
      </section>

      {/* Recent Activity */}
      <section className="flex-1 space-y-3">
        <div className="flex items-center justify-between">
           <h3 className="text-xs font-bold uppercase tracking-widest text-slate-500">Latest Activity</h3>
           <span className="text-[10px] text-tg-blue font-semibold cursor-pointer">See All</span>
        </div>
        <div className="space-y-2">
          {!loading && recentActivity.length === 0 ? (
            <div className="text-center py-6 text-sm text-slate-500 bg-white/5 rounded-[18px] border border-white/5">No recent activity.</div>
          ) : (
            recentActivity.map((activity) => (
              <div 
                key={activity.id}
                className="bg-white/5 border border-white/5 p-3 rounded-[18px] flex items-center gap-3"
              >
                <div className={cn(
                  "w-10 h-10 rounded-xl flex items-center justify-center shrink-0",
                  activity.status === 'success' ? "bg-emerald-500/10 text-emerald-500" : (activity.status === 'failed' ? "bg-rose-500/10 text-rose-500" : "bg-blue-500/10 text-tg-blue")
                )}>
                  {activity.type === 'channel' ? <Send size={18} /> : (activity.status === 'success' ? <CheckCircle size={18} /> : (activity.status === 'failed' ? <XCircle size={18} /> : <Activity size={18} />))}
                </div>
                <div className="flex-1">
                  <p className="text-sm font-semibold">{activity.title}</p>
                  <p className="text-[10px] text-slate-500 capitalize">{activity.type} • {activity.subtitle} • {activity.time}</p>
                </div>
                <div className={cn(
                  "text-[10px] px-2 py-1 rounded-md capitalize",
                  activity.status === 'success' ? "bg-emerald-500/10 text-emerald-500" : (activity.status === 'failed' ? "bg-rose-500/10 text-rose-500" : "bg-slate-800 text-slate-400")
                )}>
                  {activity.status}
                </div>
              </div>
            ))
          )}
        </div>
      </section>
    </motion.div>
  );
};
