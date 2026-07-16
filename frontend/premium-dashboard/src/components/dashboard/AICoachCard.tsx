import React from 'react';
import { GlassCard } from '../ui/GlassCard';
import { Play, Sparkles, Clock, Flame, Dumbbell } from 'lucide-react';
import { motion } from 'framer-motion';

interface AICoachCardProps {
  workoutName: string;
  duration: number;
  calories: number;
  muscleGroup: string;
  recommendation: string;
  confidence: number;
  onStart: () => void;
}

export const AICoachCard: React.FC<AICoachCardProps> = ({
  workoutName,
  duration,
  calories,
  muscleGroup,
  recommendation,
  confidence,
  onStart,
}) => {
  return (
    <GlassCard className="border-purple-500/20 shadow-purple-500/5 overflow-hidden">
      {/* Background soft glow */}
      <div className="absolute -right-16 -top-16 w-36 h-36 bg-purple-500/10 rounded-full blur-2xl pointer-events-none" />
      
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 text-purple-400 border border-purple-500/20 text-xs font-semibold">
          <Sparkles className="h-3.5 w-3.5" />
          <span>AI Coach Recommendation</span>
        </div>
        <span className="text-xs text-gray-400">Match Confidence: <span className="text-purple-400 font-bold">{confidence}%</span></span>
      </div>

      <h3 className="text-2xl font-bold text-white mb-2">{workoutName}</h3>
      <p className="text-sm text-gray-300 mb-5 leading-relaxed">{recommendation}</p>

      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="bg-white/[0.02] border border-white/[0.04] p-3 rounded-xl flex flex-col items-center">
          <Flame className="h-5 w-5 text-orange-400 mb-1" />
          <span className="text-xs text-gray-400">Est. Burn</span>
          <span className="text-sm font-semibold text-white mt-0.5">{calories} kcal</span>
        </div>
        
        <div className="bg-white/[0.02] border border-white/[0.04] p-3 rounded-xl flex flex-col items-center">
          <Clock className="h-5 w-5 text-blue-400 mb-1" />
          <span className="text-xs text-gray-400">Duration</span>
          <span className="text-sm font-semibold text-white mt-0.5">{duration} mins</span>
        </div>

        <div className="bg-white/[0.02] border border-white/[0.04] p-3 rounded-xl flex flex-col items-center">
          <Dumbbell className="h-5 w-5 text-emerald-400 mb-1" />
          <span className="text-xs text-gray-400">Target</span>
          <span className="text-sm font-semibold text-white mt-0.5">{muscleGroup}</span>
        </div>
      </div>

      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={onStart}
        className="w-full py-3 bg-gradient-to-r from-purple-600 to-indigo-600 text-white rounded-xl font-semibold flex items-center justify-center gap-2 shadow-lg shadow-purple-900/30 hover:brightness-110 transition-all cursor-pointer"
      >
        <Play className="h-4.5 w-4.5 fill-current" />
        <span>Start AI Workout Session</span>
      </motion.button>
    </GlassCard>
  );
};
