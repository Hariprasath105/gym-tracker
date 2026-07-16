import React from 'react';
import { GlassCard } from '../ui/GlassCard';
import { Dumbbell, ArrowRight, Flame, Clock } from 'lucide-react';
import { motion } from 'framer-motion';

interface WorkoutCardProps {
  title: string;
  muscleGroup: string;
  duration: number;
  calories: number;
  onSelect: () => void;
}

export const WorkoutCard: React.FC<WorkoutCardProps> = ({
  title,
  muscleGroup,
  duration,
  calories,
  onSelect,
}) => {
  return (
    <GlassCard className="h-full flex flex-col justify-between">
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-xl bg-blue-500/10 text-blue-400 border border-blue-500/20">
            <Dumbbell className="h-5 w-5" />
          </div>
          <div>
            <h4 className="font-bold text-base text-white">{title}</h4>
            <span className="text-xs text-gray-400">{muscleGroup}</span>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-4 mt-5 mb-5 text-xs text-gray-400">
        <div className="flex items-center gap-1">
          <Clock className="h-4 w-4 text-blue-400" />
          <span>{duration} mins</span>
        </div>
        <div className="flex items-center gap-1">
          <Flame className="h-4 w-4 text-orange-400" />
          <span>{calories} kcal</span>
        </div>
      </div>

      <motion.button
        whileHover={{ scale: 1.02, x: 2 }}
        whileTap={{ scale: 0.98 }}
        onClick={onSelect}
        className="w-full py-2 bg-white/[0.02] hover:bg-white/[0.04] border border-white/[0.06] text-xs font-semibold text-white rounded-lg flex items-center justify-center gap-1.5 cursor-pointer transition-all"
      >
        <span>View Exercises</span>
        <ArrowRight className="h-3.5 w-3.5" />
      </motion.button>
    </GlassCard>
  );
};
