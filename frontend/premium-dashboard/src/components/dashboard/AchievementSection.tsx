import React from 'react';
import { GlassCard } from '../ui/GlassCard';
import { Trophy, Award, Flame, FlameKindling, Zap } from 'lucide-react';
import { motion } from 'framer-motion';
import { cn } from '../../utils/cn';

interface Badge {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  unlocked: boolean;
  color: string;
}

export const AchievementSection: React.FC = () => {
  const badges: Badge[] = [
    {
      id: 'first',
      title: 'First Workout',
      description: 'Completed your first gym session.',
      icon: <Trophy className="h-6 w-6" />,
      unlocked: true,
      color: 'from-amber-500/20 to-yellow-600/10 text-amber-400 border-amber-500/30'
    },
    {
      id: 'streak',
      title: '30-Day Streak',
      description: 'Maintained 30 days of active checking.',
      icon: <Flame className="h-6 w-6" />,
      unlocked: false,
      color: 'from-orange-500/20 to-red-600/10 text-orange-400 border-orange-500/30'
    },
    {
      id: 'weight',
      title: 'Lost 5kg',
      description: 'Hit your weight loss milestone.',
      icon: <Award className="h-6 w-6" />,
      unlocked: true,
      color: 'from-emerald-500/20 to-teal-600/10 text-emerald-400 border-emerald-500/30'
    },
    {
      id: 'workouts',
      title: '100 Gym Days',
      description: 'Successfully finished 100 sessions.',
      icon: <Zap className="h-6 w-6" />,
      unlocked: false,
      color: 'from-blue-500/20 to-indigo-600/10 text-blue-400 border-blue-500/30'
    }
  ];

  return (
    <GlassCard className="h-full">
      <div className="flex items-center gap-2 mb-4">
        <Trophy className="h-5 w-5 text-amber-400" />
        <h3 className="font-bold text-lg text-white">Milestones & Badges</h3>
      </div>

      <div className="grid grid-cols-2 gap-4">
        {badges.map((badge, idx) => (
          <motion.div
            key={badge.id}
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: idx * 0.1 }}
            whileHover={{ scale: 1.03 }}
            className={cn(
              "p-4 rounded-xl border flex flex-col items-center text-center relative overflow-hidden",
              badge.unlocked 
                ? `bg-gradient-to-b ${badge.color}` 
                : "bg-white/[0.01] border-white/[0.04] text-gray-500 cursor-not-allowed"
            )}
          >
            {/* Locked overlay lock icon or lock cover */}
            {!badge.unlocked && (
              <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px] flex items-center justify-center pointer-events-none">
                <span className="text-[10px] font-bold uppercase tracking-widest bg-zinc-800 text-zinc-400 px-2.5 py-1 rounded-full border border-white/[0.05]">Locked</span>
              </div>
            )}
            
            <div className={cn(
              "p-3 rounded-full mb-2 bg-black/15",
              badge.unlocked ? "text-inherit" : "text-zinc-600"
            )}>
              {badge.icon}
            </div>
            
            <h4 className={cn("text-xs font-bold", badge.unlocked ? "text-white" : "text-zinc-500")}>
              {badge.title}
            </h4>
            <p className="text-[10px] text-gray-400 mt-1 leading-tight">
              {badge.description}
            </p>
          </motion.div>
        ))}
      </div>
    </GlassCard>
  );
};
