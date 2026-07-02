import React, { useState } from 'react';
import { Outlet, NavLink, useNavigate } from 'react-router-dom';
import { Header } from '../components/ui/Header';
import { Sidebar } from '../components/ui/Sidebar';
import { useAuth } from '../contexts/AuthContext';
import { Loader } from '../components/ui/Loader';
import { 
  LayoutDashboard, 
  PenSquare, 
  Send, 
  Crown, 
  HelpCircle, 
  Settings, 
  LogOut,
  ShieldAlert
} from 'lucide-react';
import { cn } from '../utils/cn';
import WebApp from '@twa-dev/sdk';

export const AppLayout: React.FC = () => {
  const { user, loading } = useAuth();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const navigate = useNavigate();

  if (loading) {
    return <Loader fullScreen />;
  }

  const closeSidebar = () => setIsSidebarOpen(false);

  const handleLogout = () => {
    // In Telegram Mini App, we usually just close the app
    WebApp.close();
  };

  const navItems = [
    { name: 'Dashboard', path: '/', icon: <LayoutDashboard size={20} /> },
    { name: 'Create Post', path: '/create', icon: <PenSquare size={20} /> },
    { name: 'Channels', path: '/channels', icon: <Send size={20} /> },
    { name: 'Premium', path: '/premium', icon: <Crown size={20} /> },
    { name: 'Help', path: '/help', icon: <HelpCircle size={20} /> },
    { name: 'Settings', path: '/settings', icon: <Settings size={20} /> },
  ];

  return (
    <div className="flex flex-col min-h-[100dvh] bg-navy-800 w-full max-w-md mx-auto relative overflow-hidden shadow-[0_32px_64px_-12px_rgba(0,0,0,0.6)]">
      <Header onMenuClick={() => setIsSidebarOpen(true)} />
      
      <main className="flex-1 overflow-y-auto pb-6 custom-scrollbar relative z-10">
        <Outlet />
      </main>

      <Sidebar isOpen={isSidebarOpen} onClose={closeSidebar}>
        <div className="flex flex-col h-full py-6 px-4">
          <div className="mb-8 px-2">
            <h2 className="text-xl font-bold text-white tracking-tight">Auto Post</h2>
            <p className="text-xs text-white/50">Telegram Automation Platform</p>
          </div>

          <nav className="flex-1 flex flex-col gap-2">
            {navItems.map((item) => (
              <NavLink
                key={item.name}
                to={item.path}
                onClick={closeSidebar}
                className={({ isActive }) => cn(
                  "flex items-center gap-3 px-4 py-3 rounded-2xl transition-all duration-200 text-sm font-medium",
                  isActive 
                    ? "bg-tg-blue text-white shadow-lg shadow-tg-blue/20 border border-tg-blue-hover/30" 
                    : "text-white/70 hover:bg-glass hover:text-white border border-transparent"
                )}
              >
                {item.icon}
                {item.name}
              </NavLink>
            ))}

            {user?.isAdmin && (
              <NavLink
                to="/admin"
                onClick={closeSidebar}
                className={({ isActive }) => cn(
                  "flex items-center gap-3 px-4 py-3 rounded-2xl transition-all duration-200 text-sm font-medium mt-4",
                  isActive 
                    ? "bg-rose-500/20 text-rose-400 border border-rose-500/30" 
                    : "text-rose-400/70 hover:bg-rose-500/10 hover:text-rose-400 border border-transparent"
                )}
              >
                <ShieldAlert size={20} />
                Admin Panel
              </NavLink>
            )}
          </nav>

          <div className="mt-auto pt-4 border-t border-glass-border">
            <button 
              onClick={handleLogout}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-2xl transition-all duration-200 text-sm font-medium text-white/70 hover:bg-glass hover:text-white"
            >
              <LogOut size={20} />
              Close App
            </button>
          </div>
        </div>
      </Sidebar>
    </div>
  );
};
