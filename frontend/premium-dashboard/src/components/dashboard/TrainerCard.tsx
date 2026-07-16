import React from 'react';
import { GlassCard } from '../ui/GlassCard';
import { User, Star, Calendar, MessageSquare } from 'lucide-react';
import { motion } from 'framer-motion';

interface TrainerCardProps {
  name: string;
  specialization: string;
  rating: number;
  nextSession: string;
  onMessage: () => void;
}

export const TrainerCard: React.FC<TrainerCardProps> = ({
  name,
  specialization,
  rating,
  nextSession,
  onMessage,
}) => {
  const init = name ? name.substring(0, 1) + (name.split(' ')[1]?.substring(0, 1) || '') : 'TR';
  
  return (
    <GlassCard className="h-full flex flex-col justify-between">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-bold text-lg text-white">Your Trainer</h3>
        <div className="flex items-center gap-1 text-amber-400 bg-amber-500/10 border border-amber-500/20 px-2.5 py-0.5 rounded-full text-xs font-semibold">
          <Star className="h-3.5 w-3.5 fill-current" />
          <span>{rating}</span>
        </div>
      </div>

      <div className="flex items-center gap-4 mb-5">
        <div className="h-14 w-14 rounded-full bg-gradient-to-br from-blue-600 to-indigo-600 border border-white/[0.08] flex items-center justify-center text-white font-bold text-lg shadow-md shadow-indigo-900/30">
          {init.toUpperCase()}
        </div>
        <div>
          <h4 className="font-bold text-base text-white">{name}</h4>
          <p className="text-xs text-gray-400 mt-0.5">{specialization}</p>
        </div>
      </div>

      <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/[0.04] mb-5 flex items-center gap-3">
        <Calendar className="h-5 w-5 text-indigo-400 flex-shrink-0" />
        <div>
          <span className="text-[10px] text-gray-500 block uppercase tracking-wider">Next Session</span>
          <span className="text-xs font-semibold text-white">{nextSession}</span>
        </div>
      </div>

      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={onMessage}
        className="w-full py-2.5 bg-white/5 border border-white/[0.08] text-white hover:bg-white/10 rounded-xl font-semibold flex items-center justify-center gap-2 cursor-pointer transition-all"
      >
        <MessageSquare className="h-4 w-4" />
        <span>Message Trainer</span>
      </motion.button>
    </GlassCard>
  );
};
