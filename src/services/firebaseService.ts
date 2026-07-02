import { database } from '../firebase/config';
import { ref, get, set, update, serverTimestamp } from 'firebase/database';
import type { AppUser, TelegramUser } from '../types';

export const firebaseService = {
  /**
   * Syncs Telegram user to Firebase Realtime Database
   */
  async syncUser(tgUser: TelegramUser): Promise<AppUser> {
    if (!database) {
      console.warn('Firebase DB not initialized, returning mock user');
      return this.getMockUser(tgUser);
    }

    try {
      const userRef = ref(database, `users/${tgUser.id}`);
      const snapshot = await get(userRef);
      
      // Check if user is an admin
      const isAdmin = await this.checkAdminStatus(tgUser.id);

      if (snapshot.exists()) {
        // Update last login
        await update(userRef, {
          lastLogin: serverTimestamp(),
          firstName: tgUser.first_name,
          lastName: tgUser.last_name || null,
          username: tgUser.username || null,
          photoUrl: tgUser.photo_url || null,
          isAdmin, // Sync admin status based on admins node
        });
        
        const data = snapshot.val();
        return {
          ...data,
          isAdmin,
        } as AppUser;
      } else {
        // Create new user
        const newUser: AppUser = {
          telegramId: tgUser.id,
          firstName: tgUser.first_name,
          lastName: tgUser.last_name,
          username: tgUser.username,
          photoUrl: tgUser.photo_url,
          languageCode: tgUser.language_code,
          isAdmin,
          createdAt: Date.now(), // Fallback for client side
          lastLogin: Date.now(),
        };
        
        await set(userRef, {
          ...newUser,
          createdAt: serverTimestamp(),
          lastLogin: serverTimestamp(),
        });
        
        return newUser;
      }
    } catch (error) {
      console.error('Failed to sync user to Firebase (Permission Denied?)', error);
      return this.getMockUser(tgUser);
    }
  },

  async checkAdminStatus(telegramId: number): Promise<boolean> {
    if (!database) return false;
    try {
      const adminRef = ref(database, `admins/${telegramId}`);
      const snapshot = await get(adminRef);
      return snapshot.exists() && snapshot.val() === true;
    } catch (error) {
      console.warn('Failed to check admin status (Firebase Rules issue?):', error);
      // Fallback for local testing if rules deny access
      return telegramId === 123456789; 
    }
  },

  getMockUser(tgUser: TelegramUser): AppUser {
    return {
      telegramId: tgUser.id,
      firstName: tgUser.first_name,
      lastName: tgUser.last_name,
      username: tgUser.username,
      photoUrl: tgUser.photo_url,
      languageCode: tgUser.language_code,
      isAdmin: true, // Make admin for testing outside Telegram
      createdAt: Date.now(),
      lastLogin: Date.now(),
    };
  }
};
