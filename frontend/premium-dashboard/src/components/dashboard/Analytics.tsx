import React, { useState } from 'react';
import { GlassCard } from '../ui/GlassCard';
import { 
  AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, 
  BarChart, Bar, LineChart, Line, RadarChart, PolarGrid, 
  PolarAngleAxis, PolarRadiusAxis, Radar, PieChart, Pie, Cell, Legend
} from 'recharts';
import { Activity, Dumbbell, Flame, Heart, Droplets, Target } from 'lucide-react';
import { cn } from '../../utils/cn';

// Mock Data
const weightData = [
  { name: 'Mon', weight: 80.2 },
  { name: 'Tue', weight: 79.9 },
  { name: 'Wed', weight: 79.8 },
  { name: 'Thu', weight: 79.5 },
  { name: 'Fri', weight: 79.4 },
  { name: 'Sat', weight: 79.1 },
  { name: 'Sun', weight: 79.0 }
];

const caloriesData = [
  { name: 'Mon', calories: 420 },
  { name: 'Tue', calories: 510 },
  { name: 'Wed', calories: 380 },
  { name: 'Thu', calories: 600 },
  { name: 'Fri', calories: 450 },
  { name: 'Sat', calories: 650 },
  { name: 'Sun', calories: 300 }
];

const timeData = [
  { name: 'Mon', mins: 45 },
  { name: 'Tue', mins: 60 },
  { name: 'Wed', mins: 0 },
  { name: 'Thu', mins: 75 },
  { name: 'Fri', mins: 50 },
  { name: 'Sat', mins: 90 },
  { name: 'Sun', mins: 30 }
];

const muscleData = [
  { subject: 'Chest', A: 120, fullMark: 150 },
  { subject: 'Back', A: 98, fullMark: 150 },
  { subject: 'Legs', A: 86, fullMark: 150 },
  { subject: 'Shoulders', A: 99, fullMark: 150 },
  { subject: 'Arms', A: 85, fullMark: 150 },
  { subject: 'Core', A: 65, fullMark: 150 }
];

const waterData = [
  { name: 'Mon', water: 2.2 },
  { name: 'Tue', water: 2.5 },
  { name: 'Wed', water: 2.0 },
  { name: 'Thu', water: 3.1 },
  { name: 'Fri', water: 2.8 },
  { name: 'Sat', water: 3.5 },
  { name: 'Sun', water: 2.2 }
];

const hrZones = [
  { name: 'Peak (85-100%)', value: 15, color: '#ef4444' },
  { name: 'Cardio (70-85%)', value: 45, color: '#8b5cf6' },
  { name: 'Fat Burn (50-70%)', value: 30, color: '#3b82f6' },
  { name: 'Warm Up (<50%)', value: 10, color: '#10b981' }
];

type ChartOption = 'weight' | 'calories' | 'time' | 'muscles' | 'water' | 'hr';

export const Analytics: React.FC = () => {
  const [chartOption, setChartOption] = useState<ChartOption>('weight');

  const options = [
    { id: 'weight', label: 'Weight Progress', icon: <Target className="h-3.5 w-3.5" /> },
    { id: 'calories', label: 'Calories Burned', icon: <Flame className="h-3.5 w-3.5" /> },
    { id: 'time', label: 'Workout Duration', icon: <Dumbbell className="h-3.5 w-3.5" /> },
    { id: 'muscles', label: 'Muscle Balance', icon: <Activity className="h-3.5 w-3.5" /> },
    { id: 'water', label: 'Water Intake', icon: <Droplets className="h-3.5 w-3.5" /> },
    { id: 'hr', label: 'HR Zones', icon: <Heart className="h-3.5 w-3.5" /> }
  ];

  const renderChart = () => {
    switch (chartOption) {
      case 'weight':
        return (
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={weightData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="weightGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.2} />
                  <stop offset="95%" stopColor="#3b82f6" stopOpacity={0.0} />
                </linearGradient>
              </defs>
              <XAxis dataKey="name" stroke="#6b7280" fontSize={11} tickLine={false} axisLine={false} />
              <YAxis stroke="#6b7280" fontSize={11} tickLine={false} axisLine={false} domain={['dataMin - 1', 'dataMax + 1']} />
              <Tooltip />
              <Area type="monotone" dataKey="weight" name="Weight (kg)" stroke="#3b82f6" strokeWidth={2.5} fillOpacity={1} fill="url(#weightGrad)" />
            </AreaChart>
          </ResponsiveContainer>
        );
      case 'calories':
        return (
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={caloriesData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <XAxis dataKey="name" stroke="#6b7280" fontSize={11} tickLine={false} axisLine={false} />
              <YAxis stroke="#6b7280" fontSize={11} tickLine={false} axisLine={false} />
              <Tooltip />
              <Bar dataKey="calories" name="Calories (kcal)" fill="#8b5cf6" radius={[4, 4, 0, 0]} maxBarSize={32} />
            </BarChart>
          </ResponsiveContainer>
        );
      case 'time':
        return (
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={timeData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <XAxis dataKey="name" stroke="#6b7280" fontSize={11} tickLine={false} axisLine={false} />
              <YAxis stroke="#6b7280" fontSize={11} tickLine={false} axisLine={false} />
              <Tooltip />
              <Line type="monotone" dataKey="mins" name="Workout (mins)" stroke="#10b981" strokeWidth={3} dot={{ fill: '#10b981', r: 4 }} activeDot={{ r: 6 }} />
            </LineChart>
          </ResponsiveContainer>
        );
      case 'muscles':
        return (
          <ResponsiveContainer width="100%" height="100%">
            <RadarChart cx="50%" cy="50%" outerRadius="70%" data={muscleData}>
              <PolarGrid stroke="rgba(255, 255, 255, 0.08)" />
              <PolarAngleAxis dataKey="subject" stroke="#9ca3af" fontSize={11} />
              <PolarRadiusAxis angle={30} domain={[0, 150]} stroke="#6b7280" fontSize={9} />
              <Radar name="Volume Score" dataKey="A" stroke="#8b5cf6" fill="#8b5cf6" fillOpacity={0.3} />
              <Tooltip />
            </RadarChart>
          </ResponsiveContainer>
        );
      case 'water':
        return (
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={waterData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <XAxis dataKey="name" stroke="#6b7280" fontSize={11} tickLine={false} axisLine={false} />
              <YAxis stroke="#6b7280" fontSize={11} tickLine={false} axisLine={false} />
              <Tooltip />
              <Bar dataKey="water" name="Water (Liters)" fill="#3b82f6" radius={[4, 4, 0, 0]} maxBarSize={32} />
            </BarChart>
          </ResponsiveContainer>
        );
      case 'hr':
        return (
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={hrZones}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={90}
                paddingAngle={4}
                dataKey="value"
              >
                {hrZones.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip formatter={(value) => `${value}%`} />
              <Legend verticalAlign="bottom" height={36} iconType="circle" wrapperStyle={{ fontSize: 10, color: '#9ca3af' }} />
            </PieChart>
          </ResponsiveContainer>
        );
    }
  };

  return (
    <GlassCard className="h-full flex flex-col justify-between">
      <div className="flex flex-col xl:flex-row xl:items-center xl:justify-between gap-4 mb-6">
        <div className="flex items-center gap-2">
          <Activity className="h-5 w-5 text-blue-400" />
          <h3 className="font-bold text-lg text-white">Performance Analytics & Graphical Insights</h3>
        </div>

        {/* Tab Selection List */}
        <div className="flex flex-wrap gap-1.5 bg-white/[0.02] border border-white/[0.05] p-1 rounded-xl">
          {options.map((opt) => (
            <button
              key={opt.id}
              onClick={() => setChartOption(opt.id as ChartOption)}
              className={cn(
                "flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-all",
                chartOption === opt.id 
                  ? "bg-blue-600 text-white shadow-md shadow-blue-900/20" 
                  : "text-gray-400 hover:text-white hover:bg-white/5"
              )}
            >
              {opt.icon}
              <span>{opt.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Main Chart Rendering Panel */}
      <div className="h-[300px] w-full mt-2 relative">
        <div className="absolute top-2 right-2 flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-white/[0.03] border border-white/[0.05] text-[10px] text-gray-400 font-bold uppercase tracking-wider">
          <span>Live Sync</span>
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
        </div>
        {renderChart()}
      </div>
    </GlassCard>
  );
};
