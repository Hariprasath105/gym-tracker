import React from 'react';
import { Sparkles, Flame, CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';

interface WelcomeBannerProps {
  userName: string;
}

export const WelcomeBanner: React.FC<WelcomeBannerProps> = ({ userName }) => {
  const getGreeting = () => {
    const hrs = new Date().getHours();
    if (hrs < 12) return 'Good Morning';
    if (hrs < 18) return 'Good Afternoon';
    return 'Good Evening';
  };

  const goals = [
    'Complete Chest Workout',
    'Burn 500 Calories',
    'Drink 3 Liters of Water'
  ];

  return (
    <div className="relative overflow-hidden rounded-3xl p-6 md:p-8 bg-gradient-to-r from-blue-700 via-indigo-700 to-purple-800 border border-white/[0.08] shadow-2xl shadow-indigo-900/10">
      {/* Background Animated Accents */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_var(--tw-gradient-stops))] from-white/[0.04] via-transparent to-transparent pointer-events-none" />
      <motion.div
        animate={{
          scale: [1, 1.1, 1],
          opacity: [0.3, 0.4, 0.3],
        }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -right-20 -bottom-20 w-80 h-80 bg-blue-500/20 rounded-full blur-3xl pointer-events-none"
      />

      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
        <div>
          <span className="text-sm font-bold uppercase tracking-wider text-blue-200">Welcome Back</span>
          <h1 className="text-3xl md:text-4xl font-extrabold text-white mt-1 mb-2 tracking-tight">
            {getGreeting()}, {userName.split(' ')[0]} 👋
          </h1>
          <p className="text-sm text-indigo-100/80 italic max-w-xl">
            "Your body can stand almost anything. It's your mind that you have to convince."
          </p>
        </div>

        {/* Goals & Streak Card */}
        <div className="flex flex-col sm:flex-row gap-4 flex-shrink-0">
          {/* Today's Goals */}
          <div className="p-4 rounded-2xl bg-black/20 border border-white/5 backdrop-blur-md min-w-[200px]">
            <h4 className="text-xs font-bold text-blue-200 uppercase tracking-wider mb-2.5 flex items-center gap-1.5">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Today's Target</span>
            </h4>
            <ul className="space-y-1.5 text-xs text-white">
              {goals.map((g, idx) => (
                <li key={idx} className="flex items-center gap-2">
                  <CheckCircle2 className="h-3.5 w-3.5 text-blue-400 flex-shrink-0" />
                  <span>{g}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Workout Streak */}
          <div className="p-4 rounded-2xl bg-black/20 border border-white/5 backdrop-blur-md flex flex-col justify-between items-center text-center min-w-[120px]">
            <span className="text-xs font-bold text-orange-300 uppercase tracking-wider mb-1">Streak</span>
            <div className="flex items-center gap-1">
              <Flame className="h-7 w-7 text-orange-400 fill-orange-400 animate-pulse" />
              <span className="text-3xl font-black text-white">18</span>
            </div>
            <span className="text-[10px] text-orange-200/80 mt-1 font-semibold">Active Days</span>
          </div>
        </div>
      </div>
    </div>
  );
};
