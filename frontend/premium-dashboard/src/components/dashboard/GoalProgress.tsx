import React from 'react';
import { GlassCard } from '../ui/GlassCard';
import { motion } from 'framer-motion';
import { Target, Calendar, TrendingDown } from 'lucide-react';

interface GoalProgressProps {
  currentWeight: number;
  targetWeight: number;
  startWeight: number;
  remainingDays: number;
  targetDate: string;
}

export const GoalProgress: React.FC<GoalProgressProps> = ({
  currentWeight,
  targetWeight,
  startWeight,
  remainingDays,
  targetDate,
}) => {
  const totalChangeNeeded = Math.abs(startWeight - targetWeight);
  const currentChange = Math.abs(startWeight - currentWeight);
  const percentComplete = totalChangeNeeded > 0 
    ? Math.min(Math.round((currentChange / totalChangeNeeded) * 100), 100) 
    : 100;

  return (
    <GlassCard className="flex flex-col h-full">
      <div className="flex items-center gap-2 mb-4">
        <Target className="h-5 w-5 text-emerald-400" />
        <h3 className="font-bold text-lg text-white">Weight Goal Progress</h3>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-6">
        <div>
          <span className="text-xs text-gray-400">Current Weight</span>
          <p className="text-2xl font-bold text-white mt-0.5">{currentWeight} kg</p>
        </div>
        <div>
          <span className="text-xs text-gray-400">Target Weight</span>
          <p className="text-2xl font-bold text-emerald-400 mt-0.5">{targetWeight} kg</p>
        </div>
      </div>

      {/* Progress Bar Container */}
      <div className="mb-6">
        <div className="flex justify-between items-center mb-2">
          <span className="text-xs text-gray-400">Completion</span>
          <span className="text-sm font-bold text-emerald-400">{percentComplete}%</span>
        </div>
        <div className="h-2.5 w-full bg-white/[0.03] rounded-full overflow-hidden border border-white/[0.05]">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${percentComplete}%` }}
            transition={{ duration: 1.5, ease: 'easeOut' }}
            className="h-full bg-gradient-to-r from-emerald-500 to-teal-500 rounded-full"
          />
        </div>
      </div>

      <div className="mt-auto grid grid-cols-2 gap-4 pt-4 border-t border-white/[0.06]">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-400">
            <Calendar className="h-4 w-4" />
          </div>
          <div>
            <span className="text-[10px] text-gray-400 block uppercase tracking-wider">Est. Completion</span>
            <span className="text-xs font-semibold text-white">{targetDate}</span>
          </div>
        </div>
        
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-lg bg-blue-500/10 text-blue-400">
            <TrendingDown className="h-4 w-4" />
          </div>
          <div>
            <span className="text-[10px] text-gray-400 block uppercase tracking-wider">Time Remaining</span>
            <span className="text-xs font-semibold text-white">{remainingDays} Days</span>
          </div>
        </div>
      </div>
    </GlassCard>
  );
};
