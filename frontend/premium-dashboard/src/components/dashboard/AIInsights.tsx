import React from 'react';
import { GlassCard } from '../ui/GlassCard';
import { Brain, ArrowRight, Droplets, Sparkles, TrendingUp } from 'lucide-react';
import { motion } from 'framer-motion';
import { cn } from '../../utils/cn';

interface Insight {
  id: string;
  text: string;
  confidence: number;
  type: 'success' | 'warning' | 'info';
  icon: React.ReactNode;
}

export const AIInsights: React.FC = () => {
  const insights: Insight[] = [
    {
      id: 'i1',
      text: 'You are likely to reach your target weight in 28 days if you continue your current workout consistency.',
      confidence: 94,
      type: 'success',
      icon: <TrendingUp className="h-4 w-4" />
    },
    {
      id: 'i2',
      text: 'Your cardio intensity has increased. Increase your water intake by 500 ml today to support recovery.',
      confidence: 88,
      type: 'info',
      icon: <Droplets className="h-4 w-4" />
    },
    {
      id: 'i3',
      text: 'Strength training yields a 15% higher calorie-burn rate for you compared to standard cardio.',
      confidence: 91,
      type: 'success',
      icon: <Sparkles className="h-4 w-4" />
    }
  ];

  const colorMap = {
    success: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
    warning: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
    info: 'bg-blue-500/10 text-blue-400 border-blue-500/20'
  };

  return (
    <GlassCard className="h-full">
      <div className="flex items-center gap-2 mb-4">
        <Brain className="h-5 w-5 text-indigo-400" />
        <h3 className="font-bold text-lg text-white">AI Engine Insights</h3>
      </div>

      <div className="space-y-4">
        {insights.map((insight, idx) => (
          <motion.div
            key={insight.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: idx * 0.1 }}
            className={cn(
              "p-4 rounded-xl border flex flex-col sm:flex-row gap-3 items-start justify-between relative overflow-hidden bg-white/[0.01] border-white/[0.04]"
            )}
          >
            <div className="flex gap-3">
              <div className={cn("p-2.5 rounded-lg border flex-shrink-0 mt-0.5", colorMap[insight.type])}>
                {insight.icon}
              </div>
              <p className="text-xs text-gray-300 leading-relaxed max-w-[80%]">{insight.text}</p>
            </div>

            <div className="flex items-center gap-1.5 self-end sm:self-center mt-2 sm:mt-0 bg-white/[0.03] px-2.5 py-1 rounded-full border border-white/[0.05]">
              <span className="text-[10px] text-gray-500 uppercase font-bold tracking-wider">Confidence</span>
              <span className="text-xs font-bold text-white">{insight.confidence}%</span>
            </div>
          </motion.div>
        ))}
      </div>
    </GlassCard>
  );
};
