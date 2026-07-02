import React, { createContext, useContext, useEffect, useState } from 'react';
import WebApp from '@twa-dev/sdk';
import { firebaseService } from '../services/firebaseService';
import type { AppUser, TelegramUser } from '../types';

interface AuthContextType {
  user: AppUser | null;
  loading: boolean;
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  loading: true,
});

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<AppUser | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const initApp = async () => {
      try {
        WebApp.ready();
        WebApp.expand();
        WebApp.enableClosingConfirmation();

        // Get user from Telegram WebApp
        const initDataUnsafe = WebApp.initDataUnsafe;
        
        let tgUser: TelegramUser | undefined = initDataUnsafe.user;

        // Fallback for local development outside Telegram
        if (!tgUser) {
          console.warn('Running outside Telegram. Using mock user.');
          tgUser = {
            id: 123456789,
            first_name: 'Demo',
            last_name: 'User',
            username: 'demouser',
            language_code: 'en',
          };
        }

        if (tgUser) {
          const appUser = await firebaseService.syncUser(tgUser);
          setUser(appUser);
        }
      } catch (error) {
        console.error('Failed to initialize app', error);
      } finally {
        setLoading(false);
      }
    };

    initApp();
  }, []);

  return (
    <AuthContext.Provider value={{ user, loading }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
