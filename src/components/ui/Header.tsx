import React from 'react';
import { Menu } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { cn } from '../../utils/cn';

interface HeaderProps {
  onMenuClick: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onMenuClick }) => {
  const { user } = useAuth();

  return (
    <header className="sticky top-0 z-30 h-16 w-full flex items-center justify-between px-5 bg-navy-800/80 backdrop-blur-xl border-b border-white/5 shrink-0">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-tg-blue to-tg-blue-hover p-[2px] shadow-lg shadow-tg-blue/20">
          <div className="w-full h-full rounded-full bg-slate-800 flex items-center justify-center overflow-hidden">
            {user?.photoUrl ? (
              <img src={user.photoUrl} alt={user.firstName} className="w-full h-full object-cover" />
            ) : (
              <span className="text-white font-bold uppercase">
                {user?.firstName?.charAt(0) || 'U'}
              </span>
            )}
          </div>
        </div>
        <div className="flex flex-col">
          <span className="text-[14px] font-bold leading-tight truncate max-w-[160px]">
            {user?.firstName} {user?.lastName || ''}
          </span>
          {user?.username && (
            <span className="text-[11px] text-tg-blue font-medium truncate max-w-[160px]">@{user.username}</span>
          )}
        </div>
      </div>

      <button 
        onClick={onMenuClick}
        className="w-10 h-10 flex items-center justify-center rounded-xl bg-white/5 hover:bg-white/10 active:scale-95 transition-all"
      >
        <Menu size={24} className="stroke-2 text-slate-100" />
      </button>
    </header>
  );
};
