import React from 'react';
import { GlassCard } from '../ui/GlassCard';
import { Bell, Info, CalendarClock, Trophy, BadgeAlert } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface Notification {
  id: string;
  type: 'workout' | 'feedback' | 'expiry' | 'goal' | 'system';
  message: string;
  time: string;
}

export const Notifications: React.FC = () => {
  const notifications: Notification[] = [
    {
      id: 'n1',
      type: 'workout',
      message: 'Leg Day session scheduled with Coach Rajesh at 6:00 PM today.',
      time: '2 hours ago'
    },
    {
      id: 'n2',
      type: 'feedback',
      message: 'Coach Anita approved your weight update of 79.0 kg. Nice progress!',
      time: '4 hours ago'
    },
    {
      id: 'n3',
      type: 'expiry',
      message: 'Your Premium Gym Membership expires in 12 days. Renew now.',
      time: '1 day ago'
    }
  ];

  const iconMap = {
    workout: <CalendarClock className="h-4 w-4 text-blue-400" />,
    feedback: <Info className="h-4 w-4 text-purple-400" />,
    expiry: <BadgeAlert className="h-4 w-4 text-rose-400" />,
    goal: <Trophy className="h-4 w-4 text-emerald-400" />,
    system: <Bell className="h-4 w-4 text-gray-400" />
  };

  const bgMap = {
    workout: 'bg-blue-500/10 border-blue-500/15',
    feedback: 'bg-purple-500/10 border-purple-500/15',
    expiry: 'bg-rose-500/10 border-rose-500/15',
    goal: 'bg-emerald-500/10 border-emerald-500/15',
    system: 'bg-gray-500/10 border-gray-500/15'
  };

  return (
    <GlassCard className="h-full">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Bell className="h-5 w-5 text-indigo-400" />
          <h3 className="font-bold text-lg text-white">Notifications</h3>
        </div>
        <span className="h-2 w-2 rounded-full bg-blue-500 animate-pulse" />
      </div>

      <div className="space-y-3">
        <AnimatePresence>
          {notifications.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ x: 30, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="flex gap-3 p-3 rounded-xl bg-white/[0.01] border border-white/[0.04] hover:bg-white/[0.02] transition-colors"
            >
              <div className={`p-2.5 rounded-lg border flex-shrink-0 ${bgMap[item.type]}`}>
                {iconMap[item.type]}
              </div>
              <div className="flex flex-col min-w-0">
                <span className="text-xs text-gray-300 font-medium leading-normal line-clamp-2">{item.message}</span>
                <span className="text-[10px] text-gray-500 mt-1">{item.time}</span>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </GlassCard>
  );
};
