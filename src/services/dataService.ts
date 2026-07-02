import { database } from '../firebase/config';
import { ref, push, get, set, remove, update, serverTimestamp, query, orderByChild, equalTo, onValue, off, DataSnapshot } from 'firebase/database';
import type { Post, Channel, PostHistory, ChannelHistory, TelegramUser, AppUser } from '../types';

export const dataService = {
  // Posts
  async createPost(userId: number, data: Partial<Post>): Promise<Post> {
    if (!database) throw new Error('Database not initialized');
    
    const postsRef = ref(database, 'posts');
    const newPostRef = push(postsRef);
    const postId = newPostRef.key!;

    const post: Post = {
      ...data,
      id: postId,
      userId,
      status: 'pending',
      createdAt: Date.now(),
      updatedAt: Date.now(),
    } as Post;

    await set(newPostRef, post);
    
    await update(newPostRef, {
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });

    return post;
  },

  async deletePost(postId: string): Promise<void> {
    if (!database) return;
    await remove(ref(database, `posts/${postId}`));
  },

  async getPosts(userId: number): Promise<Post[]> {
    if (!database) return [];
    try {
      const postsRef = ref(database, 'posts');
      const q = query(postsRef, orderByChild('userId'), equalTo(userId));
      const snapshot = await get(q);
      
      if (!snapshot.exists()) return [];
      
      const posts: Post[] = [];
      snapshot.forEach((child) => {
        posts.push({ ...child.val(), id: child.key } as Post);
      });
      
      return posts.sort((a, b) => b.createdAt - a.createdAt);
    } catch (e) {
      console.warn("getPosts error:", e);
      return [];
    }
  },

  subscribeToPosts(userId: number, callback: (posts: Post[]) => void) {
    if (!database) return () => {};
    const q = query(ref(database, 'posts'), orderByChild('userId'), equalTo(userId));
    const listener = onValue(q, (snapshot: DataSnapshot) => {
      const posts: Post[] = [];
      if (snapshot.exists()) {
        snapshot.forEach((child) => {
          posts.push({ ...child.val(), id: child.key } as Post);
        });
      }
      callback(posts.sort((a, b) => b.createdAt - a.createdAt));
    }, (error) => {
      console.warn("subscribeToPosts error (Permission Denied?):", error);
      callback([]);
    });
    return () => off(q, 'value', listener);
  },

  // Channels
  async createChannel(userId: number, data: Partial<Channel>): Promise<Channel> {
    if (!database) throw new Error('Database not initialized');
    
    const allChannelsRef = ref(database, 'channels');
    const q = query(allChannelsRef, orderByChild('chatId'), equalTo(data.chatId!));
    const snapshot = await get(q);
    
    if (snapshot.exists()) {
      throw new Error('This channel is already connected to an account.');
    }

    const newChannelRef = push(allChannelsRef);
    const channelId = newChannelRef.key!;

    const channel: Channel = {
      ...data,
      id: channelId,
      userId,
      status: 'active',
      verificationStatus: 'unverified',
      createdAt: Date.now(),
      updatedAt: Date.now(),
    } as Channel;

    await set(newChannelRef, channel);
    
    await update(newChannelRef, {
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });

    await this.addChannelHistory(userId, channelId, data.name || '', 'added', 'Channel added to platform');

    return channel;
  },

  async deleteChannel(userId: number, channelId: string, channelName: string): Promise<void> {
    if (!database) return;
    await remove(ref(database, `channels/${channelId}`));
    await this.addChannelHistory(userId, channelId, channelName, 'deleted', 'Channel removed from platform');
  },

  async getChannels(userId: number): Promise<Channel[]> {
    if (!database) return [];
    try {
      const channelsRef = ref(database, 'channels');
      const q = query(channelsRef, orderByChild('userId'), equalTo(userId));
      const snapshot = await get(q);
      
      if (!snapshot.exists()) return [];
      
      const channels: Channel[] = [];
      snapshot.forEach((child) => {
        channels.push({ ...child.val(), id: child.key } as Channel);
      });
      
      return channels.sort((a, b) => b.createdAt - a.createdAt);
    } catch (e) {
      console.warn("getChannels error:", e);
      return [];
    }
  },

  subscribeToChannels(userId: number, callback: (channels: Channel[]) => void) {
    if (!database) return () => {};
    const q = query(ref(database, 'channels'), orderByChild('userId'), equalTo(userId));
    const listener = onValue(q, (snapshot: DataSnapshot) => {
      const channels: Channel[] = [];
      if (snapshot.exists()) {
        snapshot.forEach((child) => {
          channels.push({ ...child.val(), id: child.key } as Channel);
        });
      }
      callback(channels.sort((a, b) => b.createdAt - a.createdAt));
    }, (error) => {
      console.warn("subscribeToChannels error:", error);
      callback([]);
    });
    return () => off(q, 'value', listener);
  },

  // History
  async getPostHistory(userId: number): Promise<PostHistory[]> {
    if (!database) return [];
    try {
      const historyRef = ref(database, 'postHistory');
      const q = query(historyRef, orderByChild('userId'), equalTo(userId));
      const snapshot = await get(q);
      
      if (!snapshot.exists()) return [];
      
      const history: PostHistory[] = [];
      snapshot.forEach((child) => {
        history.push({ ...child.val(), id: child.key } as PostHistory);
      });
      
      return history.sort((a, b) => b.createdAt - a.createdAt);
    } catch (e) {
      console.warn("getPostHistory error:", e);
      return [];
    }
  },

  subscribeToPostHistory(userId: number, callback: (history: PostHistory[]) => void) {
    if (!database) return () => {};
    const q = query(ref(database, 'postHistory'), orderByChild('userId'), equalTo(userId));
    const listener = onValue(q, (snapshot: DataSnapshot) => {
      const history: PostHistory[] = [];
      if (snapshot.exists()) {
        snapshot.forEach((child) => {
          history.push({ ...child.val(), id: child.key } as PostHistory);
        });
      }
      callback(history.sort((a, b) => b.createdAt - a.createdAt));
    }, (error) => {
      console.warn("subscribeToPostHistory error:", error);
      callback([]);
    });
    return () => off(q, 'value', listener);
  },

  async getChannelHistory(userId: number): Promise<ChannelHistory[]> {
    if (!database) return [];
    try {
      const historyRef = ref(database, 'channelHistory');
      const q = query(historyRef, orderByChild('userId'), equalTo(userId));
      const snapshot = await get(q);
      
      if (!snapshot.exists()) return [];
      
      const history: ChannelHistory[] = [];
      snapshot.forEach((child) => {
        history.push({ ...child.val(), id: child.key } as ChannelHistory);
      });
      
      return history.sort((a, b) => b.createdAt - a.createdAt);
    } catch (e) {
      console.warn("getChannelHistory error:", e);
      return [];
    }
  },

  subscribeToChannelHistory(userId: number, callback: (history: ChannelHistory[]) => void) {
    if (!database) return () => {};
    const q = query(ref(database, 'channelHistory'), orderByChild('userId'), equalTo(userId));
    const listener = onValue(q, (snapshot: DataSnapshot) => {
      const history: ChannelHistory[] = [];
      if (snapshot.exists()) {
        snapshot.forEach((child) => {
          history.push({ ...child.val(), id: child.key } as ChannelHistory);
        });
      }
      callback(history.sort((a, b) => b.createdAt - a.createdAt));
    }, (error) => {
      console.warn("subscribeToChannelHistory error:", error);
      callback([]);
    });
    return () => off(q, 'value', listener);
  },

  async addChannelHistory(userId: number, channelId: string, channelName: string, action: ChannelHistory['action'], details: string) {
    if (!database) return;
    const historyRef = push(ref(database, 'channelHistory'));
    await set(historyRef, {
      id: historyRef.key,
      userId,
      channelId,
      channelName,
      action,
      details,
      createdAt: serverTimestamp(),
    });
  },

  // Admin Methods (Require Admin Role in RTDB Rules)
  async setAdminStatus(userId: number, isAdmin: boolean): Promise<void> {
    if (!database) return;
    try {
      if (isAdmin) {
        await set(ref(database, `admins/${userId}`), true);
      } else {
        await remove(ref(database, `admins/${userId}`));
      }
      // Update user profile as well
      await update(ref(database, `users/${userId}`), { isAdmin });
    } catch (e) {
      console.warn("setAdminStatus error:", e);
      throw e;
    }
  },

  async getAllUsers(): Promise<AppUser[]> {
    if (!database) return [];
    try {
      const snapshot = await get(ref(database, 'users'));
      if (!snapshot.exists()) return [];
      const users: AppUser[] = [];
      snapshot.forEach(child => {
        users.push(child.val() as AppUser);
      });
      return users;
    } catch (e) {
      console.warn("getAllUsers error:", e);
      return [];
    }
  },

  async getAllPosts(): Promise<Post[]> {
    if (!database) return [];
    try {
      const snapshot = await get(ref(database, 'posts'));
      if (!snapshot.exists()) return [];
      const posts: Post[] = [];
      snapshot.forEach(child => {
        posts.push({ ...child.val(), id: child.key } as Post);
      });
      return posts.sort((a, b) => b.createdAt - a.createdAt);
    } catch (e) {
      console.warn("getAllPosts error:", e);
      return [];
    }
  },

  async getAllChannels(): Promise<Channel[]> {
    if (!database) return [];
    try {
      const snapshot = await get(ref(database, 'channels'));
      if (!snapshot.exists()) return [];
      const channels: Channel[] = [];
      snapshot.forEach(child => {
        channels.push({ ...child.val(), id: child.key } as Channel);
      });
      return channels.sort((a, b) => b.createdAt - a.createdAt);
    } catch (e) {
      console.warn("getAllChannels error:", e);
      return [];
    }
  },
  
  async getSystemSettings(): Promise<any> {
    if (!database) return null;
    try {
      const snapshot = await get(ref(database, 'system/settings'));
      return snapshot.exists() ? snapshot.val() : null;
    } catch (e) {
      console.warn("getSystemSettings error:", e);
      return null;
    }
  },

  async updateSystemSettings(settings: any): Promise<void> {
    if (!database) return;
    await set(ref(database, 'system/settings'), settings);
  }
};
