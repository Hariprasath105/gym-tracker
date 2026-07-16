import React, { useEffect, useState } from 'react';
import { GlassCard } from '../ui/GlassCard';
import { ProgressRing } from '../ui/ProgressRing';
import { Sparkles, CheckCircle2, Loader2 } from 'lucide-react';
import { fetchAllAttendance, getBMIAnalysis } from '../../utils/api';

export const FitnessScore: React.FC = () => {
  const [score, setScore] = useState<number | null>(null);
  const [bmi, setBmi] = useState<{ bmi: number; category: string } | null>(null);
  const [attendanceThisMonth, setAttendanceThisMonth] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const [attendanceData, bmiData] = await Promise.all([
          fetchAllAttendance(),
          getBMIAnalysis(79, 175), // demo values
        ]);

        const now = new Date();
        const monthStr = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
        const thisMonthPresent = attendanceData.filter(
          r => r.date.startsWith(monthStr) && r.status === 'PRESENT'
        );
        const uniqueDays = new Set(thisMonthPresent.map(r => r.date)).size;

        setBmi(bmiData);
        setAttendanceThisMonth(uniqueDays);

        // Composite score: attendance (40pts) + BMI (30pts) + streak bonus (30pts)
        const attendanceScore = Math.min(uniqueDays * 2.5, 40);
        const bmiScore = bmiData.category === 'Healthy' ? 30 : bmiData.category === 'Overweight' ? 20 : 10;
        const streakBonus = uniqueDays >= 10 ? 30 : uniqueDays >= 5 ? 20 : 10;
        const computedScore = Math.round(attendanceScore + bmiScore + streakBonus);
        setScore(Math.min(computedScore, 100));
      } catch {
        setScore(87); // fallback
        setBmi({ bmi: 25.8, category: 'Healthy' });
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const getLabel = (s: number) => {
    if (s >= 85) return { text: 'Excellent', color: 'bg-blue-500/10 text-blue-400 border-blue-500/25' };
    if (s >= 70) return { text: 'Good', color: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/25' };
    if (s >= 50) return { text: 'Average', color: 'bg-amber-500/10 text-amber-400 border-amber-500/25' };
    return { text: 'Needs Work', color: 'bg-rose-500/10 text-rose-400 border-rose-500/25' };
  };

  const label = score !== null ? getLabel(score) : null;

  const metrics = [
    { label: 'Monthly Check-ins', value: loading ? '...' : `${attendanceThisMonth} days` },
    { label: 'BMI Category', value: loading ? '...' : bmi?.category ?? 'N/A' },
    { label: 'BMI Value', value: loading ? '...' : bmi ? `${bmi.bmi.toFixed(1)}` : 'N/A' },
  ];

  return (
    <GlassCard className="h-full flex flex-col justify-between">
      <div className="flex items-center gap-2 mb-4">
        <Sparkles className="h-5 w-5 text-blue-400" />
        <h3 className="font-bold text-lg text-white">Fitness Score</h3>
      </div>

      <div className="flex flex-col items-center justify-center my-4">
        <div className="relative">
          {loading ? (
            <div className="w-[130px] h-[130px] flex items-center justify-center">
              <Loader2 className="h-10 w-10 text-blue-400 animate-spin" />
            </div>
          ) : (
            <>
              <ProgressRing percentage={score ?? 0} size={130} strokeWidth={9} color="#3b82f6" />
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-3xl font-black text-white">{score}</span>
                <span className="text-[10px] text-gray-500 uppercase tracking-widest mt-0.5">out of 100</span>
              </div>
            </>
          )}
        </div>

        {label && (
          <span className={`mt-4 px-3.5 py-1 rounded-full border text-xs font-bold uppercase tracking-wider ${label.color}`}>
            {label.text}
          </span>
        )}
      </div>

      <div className="space-y-2.5 pt-4 border-t border-white/[0.06]">
        {metrics.map((m, idx) => (
          <div key={idx} className="flex justify-between items-center text-xs">
            <span className="text-gray-400">{m.label}</span>
            <span className="font-bold text-white flex items-center gap-1">
              <CheckCircle2 className="h-3.5 w-3.5 text-blue-500" />
              {m.value}
            </span>
          </div>
        ))}
      </div>
    </GlassCard>
  );
};
