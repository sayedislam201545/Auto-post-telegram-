import React, { useEffect, useState } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { dataService } from '../../services/dataService';
import { Post } from '../../types';
import { EmptyState } from '../../components/ui/EmptyState';
import { PenSquare, Clock, Trash2, Copy } from 'lucide-react';
import { Skeleton } from '../../components/ui/Loader';
import { useConfirm } from '../../contexts/ConfirmContext';
import { useToast } from '../../contexts/ToastContext';
import { Input } from '../../components/ui/Input';
import { Search } from 'lucide-react';

export const MyPostsTab: React.FC = () => {
  const { user } = useAuth();
  const { confirm } = useConfirm();
  const { success, error } = useToast();
  
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  useEffect(() => {
    if (!user) return;
    setLoading(true);
    const unsubscribe = dataService.subscribeToPosts(user.telegramId, (fetchedPosts) => {
      setPosts(fetchedPosts);
      setLoading(false);
    });
    return () => unsubscribe();
  }, [user]);

  const handleDelete = async (postId: string) => {
    const isConfirmed = await confirm({
      title: 'Delete Post',
      message: 'Are you sure you want to delete this post? This action cannot be undone.',
      isDestructive: true,
      confirmText: 'Delete'
    });

    if (isConfirmed) {
      try {
        await dataService.deletePost(postId);
        success('Post deleted');
      } catch (err: any) {
        error(err.message || 'Failed to delete');
      }
    }
  };

  const filteredPosts = posts.filter(p => 
    (p.title || '').toLowerCase().includes(search.toLowerCase()) ||
    p.message.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) {
    return (
      <div className="space-y-4">
        <Skeleton className="h-12 w-full" />
        {[1, 2, 3].map(i => <Skeleton key={i} className="h-32 w-full" />)}
      </div>
    );
  }

  if (posts.length === 0) {
    return (
      <EmptyState 
        icon={<PenSquare size={32} />}
        title="No Posts Yet"
        description="You haven't created any posts. Switch to the Create tab to start composing."
      />
    );
  }

  return (
    <div className="flex flex-col gap-4">
      <Input 
        leftIcon={<Search size={18} />}
        placeholder="Search posts..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="space-y-3">
        {filteredPosts.map(post => (
          <div key={post.id} className="bg-white/5 border border-white/10 rounded-[18px] p-4 flex flex-col gap-3">
            <div className="flex items-start justify-between">
              <div>
                <h3 className="font-semibold text-slate-100">{post.title || 'Untitled Post'}</h3>
                <div className="flex items-center gap-1.5 text-[10px] text-slate-500 mt-1">
                  <Clock size={12} />
                  <span>{new Date(post.createdAt).toLocaleString()}</span>
                </div>
              </div>
              <div className={`px-2 py-0.5 rounded-md text-[10px] font-medium uppercase tracking-wider
                ${post.status === 'pending' ? 'bg-amber-500/10 text-amber-500' : ''}
                ${post.status === 'publishing' ? 'bg-tg-blue/10 text-tg-blue' : ''}
                ${post.status === 'completed' ? 'bg-emerald-500/10 text-emerald-500' : ''}
                ${post.status === 'failed' ? 'bg-rose-500/10 text-rose-500' : ''}
              `}>
                {post.status}
              </div>
            </div>
            
            <p className="text-sm text-slate-400 line-clamp-2">
              {post.message}
            </p>

            <div className="flex items-center justify-end gap-2 pt-3 border-t border-white/5 mt-1">
              <button className="w-8 h-8 flex items-center justify-center rounded-xl bg-white/5 hover:bg-white/10 text-slate-400 hover:text-slate-200 transition-colors">
                <Copy size={16} />
              </button>
              <button 
                onClick={() => handleDelete(post.id)}
                className="w-8 h-8 flex items-center justify-center rounded-xl bg-rose-500/10 hover:bg-rose-500/20 text-rose-500 transition-colors"
              >
                <Trash2 size={16} />
              </button>
            </div>
          </div>
        ))}

        {filteredPosts.length === 0 && (
          <div className="text-center py-8 text-sm text-slate-500">No posts found matching your search.</div>
        )}
      </div>
    </div>
  );
};
