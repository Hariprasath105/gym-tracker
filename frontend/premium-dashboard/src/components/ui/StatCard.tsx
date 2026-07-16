import React from 'react';
import type { LucideIcon } from 'lucide-react';
import { GlassCard } from './GlassCard';
import { Counter } from './Counter';
import { cn } from '../../utils/cn';

interface StatCardProps {
  title: string;
  value: number;
  unit?: string;
  icon: LucideIcon;
  trend?: string;
  trendType?: 'up' | 'down' | 'neutral';
  color?: 'blue' | 'purple' | 'emerald' | 'rose' | 'amber';
  delay?: number;
  formatter?: (val: number) => string;
}

export const StatCard: React.FC<StatCardProps> = ({
  title,
  value,
  unit = '',
  icon: Icon,
  trend,
  trendType = 'neutral',
  color = 'blue',
  delay = 0,
  formatter
}) => {
  const colorMap = {
    blue: 'from-blue-500/20 to-blue-600/5 text-blue-400 border-blue-500/20',
    purple: 'from-purple-500/20 to-purple-600/5 text-purple-400 border-purple-500/20',
    emerald: 'from-emerald-500/20 to-emerald-600/5 text-emerald-400 border-emerald-500/20',
    rose: 'from-rose-500/20 to-rose-600/5 text-rose-400 border-rose-500/20',
    amber: 'from-amber-500/20 to-amber-600/5 text-amber-400 border-amber-500/20'
  };

  return (
    <GlassCard delay={delay} className="flex flex-col justify-between min-h-[140px]">
      <div className="flex justify-between items-start">
        <div>
          <p className="text-sm font-medium text-gray-400">{title}</p>
          <h3 className="text-3xl font-bold mt-2 text-white tracking-tight">
            <Counter value={value} formatter={formatter} />
            <span className="text-sm font-normal text-gray-400 ml-1">{unit}</span>
          </h3>
        </div>
        
        <div className={cn(
          "p-3 rounded-xl bg-gradient-to-b border",
          colorMap[color]
        )}>
          <Icon className="h-6 w-6" />
        </div>
      </div>

      {trend && (
        <div className="mt-4 flex items-center gap-2">
          <span className={cn(
            "text-xs font-semibold px-2 py-0.5 rounded-full",
            trendType === 'up' && "bg-emerald-500/10 text-emerald-400",
            trendType === 'down' && "bg-rose-500/10 text-rose-400",
            trendType === 'neutral' && "bg-gray-500/10 text-gray-400"
          )}>
            {trend}
          </span>
          <span className="text-xs text-gray-500">vs last week</span>
        </div>
      )}
    </GlassCard>
  );
};
