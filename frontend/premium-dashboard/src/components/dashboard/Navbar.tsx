import React from 'react';
import { Search, Bell, Sun, Moon } from 'lucide-react';

interface NavbarProps {
  currentTab: string;
  userName: string;
}

export const Navbar: React.FC<NavbarProps> = ({ currentTab, userName }) => {
  const initials = userName ? userName.split(' ').map(n => n[0]).join('') : 'HP';
  const today = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  return (
    <header className="glass-panel border-b border-white/5 px-6 py-4 flex items-center justify-between z-30 sticky top-0 bg-[#07070a]/40 backdrop-blur-xl">
      {/* Tab Title */}
      <div>
        <h2 className="text-xl font-bold text-white tracking-wide uppercase">{currentTab}</h2>
        <p className="text-[11px] text-gray-500 font-semibold mt-0.5">{today}</p>
      </div>

      {/* Right controls */}
      <div className="flex items-center gap-6">
        {/* Search */}
        <div className="relative hidden md:block w-64">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-500" />
          <input
            type="text"
            placeholder="Search activities, plans..."
            className="w-full pl-10 pr-4 py-2 text-xs rounded-xl glass-input"
          />
        </div>

        {/* Action icons */}
        <div className="flex items-center gap-3">
          <button className="p-2 hover:bg-white/5 rounded-xl text-gray-400 hover:text-white cursor-pointer relative transition-colors">
            <Bell className="h-4.5 w-4.5" />
            <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-blue-500" />
          </button>
          
          <button className="p-2 hover:bg-white/5 rounded-xl text-gray-400 hover:text-white cursor-pointer transition-colors">
            <Sun className="h-4.5 w-4.5" />
          </button>
        </div>

        {/* Profile Card */}
        <div className="flex items-center gap-3 pl-4 border-l border-white/[0.08]">
          <div className="text-right hidden sm:block">
            <h4 className="text-xs font-bold text-white">{userName}</h4>
            <span className="text-[9px] font-black uppercase text-blue-500 tracking-wider">Premium Member</span>
          </div>
          <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center font-bold text-white text-xs border border-white/[0.08] shadow-md shadow-purple-900/20">
            {initials}
          </div>
        </div>
      </div>
    </header>
  );
};
