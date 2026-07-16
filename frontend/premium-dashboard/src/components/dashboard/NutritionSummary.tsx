import React from 'react';
import { GlassCard } from '../ui/GlassCard';
import { ProgressRing } from '../ui/ProgressRing';
import { Apple, Plus, Minus } from 'lucide-react';
import { motion } from 'framer-motion';

interface MacroBarProps {
  label: string;
  current: number;
  target: number;
  color: string;
}

const MacroBar: React.FC<MacroBarProps> = ({ label, current, target, color }) => {
  const percent = Math.min((current / target) * 100, 100);
  return (
    <div className="text-xs">
      <div className="flex justify-between text-gray-400 mb-1">
        <span>{label}</span>
        <span className="font-semibold text-white">{current}g / {target}g</span>
      </div>
      <div className="h-1.5 w-full bg-white/[0.03] rounded-full overflow-hidden border border-white/[0.04]">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${percent}%` }}
          transition={{ duration: 1.2 }}
          className="h-full rounded-full"
          style={{ backgroundColor: color }}
        />
      </div>
    </div>
  );
};

export const NutritionSummary: React.FC = () => {
  const consumed = 1750;
  const target = 2200;
  const remaining = target - consumed;
  const percent = (consumed / target) * 100;

  return (
    <GlassCard className="h-full flex flex-col justify-between">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Apple className="h-5 w-5 text-rose-400" />
          <h3 className="font-bold text-lg text-white">Nutrition Summary</h3>
        </div>
      </div>

      <div className="flex items-center justify-around gap-4 mb-6">
        {/* Circular Progress Ring */}
        <div className="relative">
          <ProgressRing percentage={percent} size={110} strokeWidth={8} color="#ef4444" />
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-xl font-bold text-white">{remaining}</span>
            <span className="text-[10px] text-gray-400 uppercase tracking-wider">kcal left</span>
          </div>
        </div>

        {/* Calories details */}
        <div className="space-y-2">
          <div>
            <span className="text-[10px] text-gray-500 block uppercase tracking-wider">Consumed</span>
            <span className="text-lg font-bold text-white">{consumed} kcal</span>
          </div>
          <div>
            <span className="text-[10px] text-gray-500 block uppercase tracking-wider">Daily Goal</span>
            <span className="text-lg font-bold text-gray-400">{target} kcal</span>
          </div>
        </div>
      </div>

      {/* Macros */}
      <div className="space-y-3 pt-4 border-t border-white/[0.06]">
        <MacroBar label="Protein" current={120} target={150} color="#f59e0b" />
        <MacroBar label="Carbohydrates" current={180} target={250} color="#3b82f6" />
        <MacroBar label="Fats" current={55} target={70} color="#10b981" />
      </div>
    </GlassCard>
  );
};
