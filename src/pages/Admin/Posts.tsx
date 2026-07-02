import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { dataService } from '../../services/dataService';
import { Post } from '../../types';
import { Search, FileText, CheckCircle, XCircle, Clock } from 'lucide-react';
import { Input } from '../../components/ui/Input';
import { Skeleton } from '../../components/ui/Loader';

export const AdminPosts: React.FC = () => {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  useEffect(() => {
    const fetchPosts = async () => {
      setLoading(true);
      try {
        const data = await dataService.getAllPosts();
        setPosts(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchPosts();
  }, []);

  const filtered = posts.filter(p => 
    (p.title || '').toLowerCase().includes(search.toLowerCase()) ||
    p.message.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="p-4 md:p-6 lg:p-8 max-w-7xl mx-auto h-full flex flex-col"
    >
      <header className="mb-6">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-100">Posts</h1>
        <p className="text-slate-400 mt-1">Monitor post delivery queue and history.</p>
      </header>

      <div className="mb-6 max-w-md">
        <Input 
          leftIcon={<Search size={18} />}
          placeholder="Search post title or content..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="flex-1 overflow-hidden bg-white/5 border border-white/5 rounded-[24px] backdrop-blur-md flex flex-col">
        <div className="overflow-x-auto custom-scrollbar flex-1">
          <table className="w-full text-left border-collapse">
            <thead className="bg-white/5 border-b border-white/5 text-xs uppercase font-semibold text-slate-400 sticky top-0 z-10">
              <tr>
                <th className="px-6 py-4">Post</th>
                <th className="px-6 py-4">Owner ID</th>
                <th className="px-6 py-4">Created</th>
                <th className="px-6 py-4 text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 text-sm">
              {loading ? (
                Array.from({ length: 5 }).map((_, i) => (
                  <tr key={i}>
                    <td className="px-6 py-4"><Skeleton className="h-10 w-48" /></td>
                    <td className="px-6 py-4"><Skeleton className="h-6 w-24" /></td>
                    <td className="px-6 py-4"><Skeleton className="h-6 w-32" /></td>
                    <td className="px-6 py-4 text-right"><Skeleton className="h-6 w-24 ml-auto" /></td>
                  </tr>
                ))
              ) : filtered.length === 0 ? (
                <tr>
                  <td colSpan={4} className="px-6 py-8 text-center text-slate-500">No posts found.</td>
                </tr>
              ) : (
                filtered.map(post => (
                  <tr key={post.id} className="hover:bg-white/5 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3 max-w-xs">
                        <div className={`w-10 h-10 rounded-xl flex shrink-0 items-center justify-center font-bold text-white shadow-lg ${
                          post.status === 'completed' ? 'bg-gradient-to-br from-emerald-500 to-teal-600' :
                          post.status === 'failed' ? 'bg-gradient-to-br from-rose-500 to-red-600' :
                          'bg-gradient-to-br from-blue-500 to-indigo-600'
                        }`}>
                          <FileText size={18} />
                        </div>
                        <div className="min-w-0">
                          <p className="font-semibold text-slate-200 truncate">{post.title || 'Untitled Post'}</p>
                          <p className="text-xs text-slate-400 truncate">{post.message}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 font-mono text-slate-500">{post.userId}</td>
                    <td className="px-6 py-4 text-slate-400">
                      {new Date(post.createdAt).toLocaleString()}
                    </td>
                    <td className="px-6 py-4 text-right">
                      {post.status === 'completed' ? (
                        <div className="inline-flex items-center gap-1.5 text-emerald-400 bg-emerald-400/10 px-2.5 py-1 rounded-md text-xs font-medium">
                          <CheckCircle size={14} /> Completed
                        </div>
                      ) : post.status === 'failed' ? (
                        <div className="inline-flex items-center gap-1.5 text-rose-400 bg-rose-400/10 px-2.5 py-1 rounded-md text-xs font-medium">
                          <XCircle size={14} /> Failed
                        </div>
                      ) : (
                        <div className="inline-flex items-center gap-1.5 text-blue-400 bg-blue-400/10 px-2.5 py-1 rounded-md text-xs font-medium">
                          <Clock size={14} /> Pending
                        </div>
                      )}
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
