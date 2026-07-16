import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Dumbbell, LayoutDashboard, Users, Calendar, 
  TrendingUp, Award, Settings, Bell, LogOut, Menu
} from 'lucide-react';
import { cn } from '../../utils/cn';

interface SidebarProps {
  currentTab: string;
  setTab: (tab: string) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ currentTab, setTab }) => {
  const [isOpen, setIsOpen] = useState(true);

  const menuItems = [
    { name: 'Dashboard', icon: <LayoutDashboard className="h-5 w-5" /> },
    { name: 'Workouts', icon: <Dumbbell className="h-5 w-5" /> },
    { name: 'Attendance', icon: <Calendar className="h-5 w-5" /> },
    { name: 'Progress', icon: <TrendingUp className="h-5 w-5" /> },
    { name: 'Achievements', icon: <Award className="h-5 w-5" /> },
  ];

  return (
    <motion.div
      animate={{ width: isOpen ? 240 : 80 }}
      transition={{ duration: 0.4, ease: 'easeInOut' }}
      className="glass-panel border-r border-white/5 h-screen sticky top-0 flex flex-col justify-between p-4 flex-shrink-0 z-40 bg-zinc-950/80 backdrop-blur-xl"
    >
      <div className="flex flex-col gap-6">
        {/* Brand / Logo */}
        <div className="flex items-center justify-between h-12 px-2">
          <div className="flex items-center gap-3 overflow-hidden">
            <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center flex-shrink-0 shadow-lg shadow-indigo-900/30">
              <Dumbbell className="h-5 w-5 text-white" />
            </div>
            {isOpen && (
              <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="font-black text-base text-white tracking-wider uppercase bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-300"
              >
                GYM TRACKER
              </motion.span>
            )}
          </div>
          
          <button 
            onClick={() => setIsOpen(!isOpen)}
            className="p-2 hover:bg-white/5 rounded-lg text-gray-400 hover:text-white cursor-pointer transition-colors"
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>

        {/* Navigation Items */}
        <nav className="flex flex-col gap-1.5">
          {menuItems.map((item) => {
            const isActive = currentTab === item.name;
            return (
              <button
                key={item.name}
                onClick={() => setTab(item.name)}
                className={cn(
                  "flex items-center gap-3.5 px-3 py-3 rounded-xl text-sm font-semibold transition-all duration-300 relative cursor-pointer",
                  isActive 
                    ? "text-blue-400 bg-blue-500/10 border border-blue-500/20" 
                    : "text-gray-400 hover:text-white hover:bg-white/5 border border-transparent"
                )}
              >
                {item.icon}
                {isOpen && <span>{item.name}</span>}
                {isActive && (
                  <motion.div 
                    layoutId="activeIndicator"
                    className="absolute right-2 h-1.5 w-1.5 rounded-full bg-blue-500"
                  />
                )}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Footer Log out */}
      <button
        onClick={() => alert('Logging out...')}
        className={cn(
          "flex items-center gap-3.5 px-3 py-3 rounded-xl text-sm font-semibold text-rose-400 hover:bg-rose-500/10 border border-transparent hover:border-rose-500/20 transition-all cursor-pointer"
        )}
      >
        <LogOut className="h-5 w-5" />
        {isOpen && <span>Log Out</span>}
      </button>
    </motion.div>
  );
};
