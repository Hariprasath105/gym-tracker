import React from 'react';
import { WelcomeBanner } from './WelcomeBanner';
import { AICoachCard } from './AICoachCard';
import { FitnessScore } from './FitnessScore';
import { GoalProgress } from './GoalProgress';
import { Analytics } from './Analytics';
import { AttendanceCalendar } from './AttendanceCalendar';
import { NutritionSummary } from './NutritionSummary';
import { TrainerCard } from './TrainerCard';
import { AchievementSection } from './AchievementSection';
import { Notifications } from './Notifications';
import { AIInsights } from './AIInsights';
import { QuickActions } from './QuickActions';
import { WorkoutCard } from './WorkoutCard';
import { Flame, Droplet, Dumbbell, ShieldCheck, Heart, UserCheck, Trophy, Sparkles } from 'lucide-react';
import { StatCard } from '../ui/StatCard';
import { GlassCard } from '../ui/GlassCard';

export const DashboardView: React.FC = () => {
  const upcomingWorkouts = [
    { title: 'Hypertrophy Pull Session', muscle: 'Back & Biceps', duration: 50, calories: 420 },
    { title: 'Lower Body Quad Focus', muscle: 'Quads & Calves', duration: 60, calories: 580 },
    { title: 'Core & Conditioning', muscle: 'Abdominals & Cardio', duration: 30, calories: 350 },
  ];

  const recentActivities = [
    { name: 'Bench Press', stats: '4 sets x 8 reps @ 80kg', time: 'Yesterday' },
    { name: 'Incline Dumbbell Press', stats: '3 sets x 10 reps @ 28kg', time: 'Yesterday' },
    { name: 'Cable Flyes', stats: '3 sets x 15 reps @ 15kg', time: 'Yesterday' },
    { name: 'Tricep Pushdowns', stats: '4 sets x 12 reps @ 25kg', time: 'Yesterday' },
  ];

  return (
    <div className="flex flex-col gap-6">
      {/* Welcome Banner */}
      <WelcomeBanner userName="Hari Prasath" />

      {/* Statistics Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Calories Burned"
          value={3250}
          unit="kcal"
          icon={Flame}
          trend="+12%"
          trendType="up"
          color="rose"
          delay={0.1}
        />
        <StatCard
          title="Workout Streak"
          value={18}
          unit="Days"
          icon={Flame}
          trend="+2 days"
          trendType="up"
          color="amber"
          delay={0.15}
        />
        <StatCard
          title="Water Intake"
          value={2200}
          unit="ml"
          icon={Droplet}
          trend="+400 ml"
          trendType="up"
          color="blue"
          delay={0.2}
        />
        <StatCard
          title="Active Membership"
          value={182}
          unit="Days left"
          icon={ShieldCheck}
          trend="Valid"
          trendType="neutral"
          color="emerald"
          delay={0.25}
        />
        <StatCard
          title="Heart Rate"
          value={72}
          unit="bpm"
          icon={Heart}
          trend="Normal"
          trendType="neutral"
          color="rose"
          delay={0.3}
        />
        <StatCard
          title="BMI Score"
          value={24.2}
          unit="Healthy"
          icon={UserCheck}
          trend="-0.4 pts"
          trendType="up"
          color="emerald"
          delay={0.35}
          formatter={(v) => v.toFixed(1)}
        />
        <StatCard
          title="Completed Workouts"
          value={42}
          unit="Sessions"
          icon={Dumbbell}
          trend="+4 this week"
          trendType="up"
          color="purple"
          delay={0.4}
        />
        <StatCard
          title="Gym Ranking"
          value={4}
          unit="Leaderboard"
          icon={Trophy}
          trend="Top 5%"
          trendType="up"
          color="amber"
          delay={0.45}
          formatter={(v) => `#${v}`}
        />
      </div>

      {/* Main Grid: AI Coach, Fitness Score, Goal Progress */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-6">
          <AICoachCard
            workoutName="High-Intensity Chest & Arms"
            duration={45}
            calories={520}
            muscleGroup="Chest/Triceps"
            recommendation="Your recovery rate has peaked. It is the optimal time to target progressive overload on chest presses."
            confidence={96}
            onStart={() => alert('Launching AI training session...')}
          />
        </div>
        <div className="lg:col-span-3">
          <FitnessScore />
        </div>
        <div className="lg:col-span-3">
          <GoalProgress
            currentWeight={79.0}
            targetWeight={72.0}
            startWeight={85.0}
            remainingDays={28}
            targetDate="Aug 11, 2026"
          />
        </div>
      </div>

      {/* Row 2: Upcoming Workouts & Recent Activity Tracker */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Upcoming Workouts */}
        <div className="lg:col-span-8">
          <div className="flex items-center gap-2 mb-4">
            <Dumbbell className="h-5 w-5 text-blue-400" />
            <h3 className="font-bold text-lg text-white">Upcoming Workouts Plan</h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {upcomingWorkouts.map((w, idx) => (
              <WorkoutCard
                key={idx}
                title={w.title}
                muscleGroup={w.muscle}
                duration={w.duration}
                calories={w.calories}
                onSelect={() => alert(`Starting ${w.title}...`)}
              />
            ))}
          </div>
        </div>

        {/* Recent Lift Logs */}
        <div className="lg:col-span-4">
          <GlassCard className="h-full">
            <div className="flex items-center gap-2 mb-4">
              <Sparkles className="h-5 w-5 text-emerald-400" />
              <h3 className="font-bold text-lg text-white">Recent Lift Logs</h3>
            </div>
            <div className="space-y-3.5">
              {recentActivities.map((act, idx) => (
                <div key={idx} className="flex justify-between items-center text-xs p-2 rounded-lg bg-white/[0.01] border border-white/[0.04]">
                  <div>
                    <h5 className="font-semibold text-white">{act.name}</h5>
                    <p className="text-[10px] text-gray-400 mt-0.5">{act.stats}</p>
                  </div>
                  <span className="text-[10px] text-gray-500">{act.time}</span>
                </div>
              ))}
            </div>
          </GlassCard>
        </div>
      </div>

      {/* Row 3: Analytics & Calendar */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-8">
          <Analytics />
        </div>
        <div className="lg:col-span-4">
          <AttendanceCalendar />
        </div>
      </div>

      {/* Row 4: Nutrition, Trainer, Achievements */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <NutritionSummary />
        <TrainerCard
          name="Rajesh Kumar"
          specialization="Strength & Conditioning"
          rating={4.9}
          nextSession="Today, 6:00 PM"
          onMessage={() => alert('Opening private trainer chat...')}
        />
        <AchievementSection />
      </div>

      {/* Row 5: Notifications, AI Insights, Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-4">
          <Notifications />
        </div>
        <div className="lg:col-span-4">
          <AIInsights />
        </div>
        <div className="lg:col-span-4">
          <QuickActions />
        </div>
      </div>
    </div>
  );
};
