import React, { useState } from 'react';
import { Outlet, NavLink, useNavigate } from 'react-router-dom';
import { Header } from '../components/ui/Header';
import { useAuth } from '../contexts/AuthContext';
import { 
  LayoutDashboard, Users, FileText, Send, 
  Bell, Crown, BarChart2, Settings, FileTerminal, ArrowLeft, LogOut
} from 'lucide-react';
import { cn } from '../utils/cn';
import { motion, AnimatePresence } from 'motion/react';

export const AdminLayout: React.FC = () => {
  const { user } = useAuth();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const navigate = useNavigate();

  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);

  const navItems = [
    { icon: <LayoutDashboard size={20} />, label: 'Dashboard', path: '/admin' },
    { icon: <Users size={20} />, label: 'Users', path: '/admin/users' },
    { icon: <FileText size={20} />, label: 'Posts', path: '/admin/posts' },
    { icon: <Send size={20} />, label: 'Channels', path: '/admin/channels' },
    { icon: <Bell size={20} />, label: 'Notices', path: '/admin/notices' },
    { icon: <Crown size={20} />, label: 'Premium Plans', path: '/admin/plans' },
    { icon: <BarChart2 size={20} />, label: 'Analytics', path: '/admin/analytics' },
    { icon: <Settings size={20} />, label: 'Settings', path: '/admin/settings' },
    { icon: <FileTerminal size={20} />, label: 'System Logs', path: '/admin/logs' },
  ];

  return (
    <div className="flex h-screen bg-navy-900 text-slate-200 overflow-hidden font-sans">
      {/* Sidebar Overlay */}
      <AnimatePresence>
        {isSidebarOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 lg:hidden"
            onClick={toggleSidebar}
          />
        )}
      </AnimatePresence>

      {/* Admin Sidebar */}
      <div className={cn(
        "fixed lg:static inset-y-0 left-0 z-50 w-64 bg-navy-800/80 backdrop-blur-xl border-r border-white/10 transition-transform duration-300 ease-in-out flex flex-col",
        isSidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
      )}>
        <div className="h-16 flex items-center px-6 border-b border-white/5">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-rose-500 to-rose-600 flex items-center justify-center text-white shadow-lg shadow-rose-500/20">
              <Crown size={18} />
            </div>
            <span className="font-bold text-lg text-slate-100 tracking-tight">Admin Panel</span>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto py-6 px-4 custom-scrollbar space-y-1">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === '/admin'}
              onClick={() => setIsSidebarOpen(false)}
              className={({ isActive }) => cn(
                "flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group relative overflow-hidden text-sm font-medium",
                isActive 
                  ? "text-white bg-white/10 shadow-inner border border-white/5" 
                  : "text-slate-400 hover:text-slate-200 hover:bg-white/5"
              )}
            >
              {({ isActive }) => (
                <>
                  {isActive && (
                    <motion.div 
                      layoutId="admin-active-nav"
                      className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-8 bg-rose-500 rounded-r-full shadow-[0_0_10px_rgba(244,63,94,0.5)]" 
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 0.2 }}
                    />
                  )}
                  <span className={cn(
                    "relative z-10 transition-colors", 
                    isActive ? "text-rose-400" : "group-hover:text-slate-300"
                  )}>
                    {item.icon}
                  </span>
                  <span className="relative z-10">{item.label}</span>
                </>
              )}
            </NavLink>
          ))}
        </div>

        <div className="p-4 border-t border-white/5 space-y-2">
          <button 
            onClick={() => navigate('/')}
            className="flex items-center gap-3 px-4 py-3 w-full rounded-xl text-slate-400 hover:text-slate-200 hover:bg-white/5 transition-all text-sm font-medium"
          >
            <ArrowLeft size={20} />
            Back to User App
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0 bg-navy-900 relative">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-[0.03] pointer-events-none"></div>
        <div className="absolute top-0 inset-x-0 h-64 bg-gradient-to-b from-rose-500/5 to-transparent pointer-events-none"></div>
        
        <Header onMenuClick={toggleSidebar} />
        
        <main className="flex-1 overflow-hidden relative z-10">
          <div className="h-full">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
};
