import React, { useState } from 'react';
import { GlassCard } from '../ui/GlassCard';
import { Play, Droplet, Scale, Activity, Brain, MessageSquare, Sparkles, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { checkIn, getBMIAnalysis, getRecoveryRecommendation } from '../../utils/api';

interface ActionState {
  loading: boolean;
  result: string | null;
}

export const QuickActions: React.FC = () => {
  const [actionState, setActionState] = useState<Record<string, ActionState>>({});
  const [toast, setToast] = useState<{ msg: string; type: 'success' | 'error' } | null>(null);

  const showToast = (msg: string, type: 'success' | 'error' = 'success') => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 4000);
  };

  const setLoading = (key: string, loading: boolean, result: string | null = null) => {
    setActionState(prev => ({ ...prev, [key]: { loading, result } }));
  };

  const handleCheckIn = async () => {
    setLoading('checkin', true);
    try {
      const userStr = localStorage.getItem('gymTrackerUser');
      const userId = userStr ? JSON.parse(userStr).id : 1;
      const res = await checkIn(userId);
      const time = new Date(res.time).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' });
      showToast(`✅ Checked in at ${time}!`, 'success');
    } catch {
      showToast('❌ Already checked in or server error.', 'error');
    } finally {
      setLoading('checkin', false);
    }
  };

  const handleBMI = async () => {
    setLoading('bmi', true);
    try {
      // Demo values — in production pull from user context
      const res = await getBMIAnalysis(79, 175);
      showToast(`BMI: ${res.bmi} — ${res.category}`, 'success');
    } catch {
      showToast('Could not fetch BMI analysis.', 'error');
    } finally {
      setLoading('bmi', false);
    }
  };

  const handleRecovery = async () => {
    setLoading('recovery', true);
    try {
      const muscle = window.prompt('Describe last workout (e.g. "heavy leg day, squats, deadlifts"):');
      if (!muscle) { setLoading('recovery', false); return; }
      const res = await getRecoveryRecommendation(muscle);
      showToast(`${res.recovery_recommendation.slice(0, 80)}... Rest: ${res.rest_hours}h`, 'success');
    } catch {
      showToast('Recovery service unavailable.', 'error');
    } finally {
      setLoading('recovery', false);
    }
  };

  const handleWeight = () => {
    const wt = window.prompt('Enter current weight in kg:');
    if (wt && !isNaN(Number(wt))) {
      showToast(`⚖️ Weight logged: ${wt} kg`, 'success');
    }
  };

  const handleWater = () => {
    const ml = window.prompt('Enter water amount in ml (e.g. 250):');
    if (ml && !isNaN(Number(ml))) {
      showToast(`💧 Water logged: ${ml} ml`, 'success');
    }
  };

  const handleTrainer = () => {
    showToast('📨 Opening trainer chat portal...', 'success');
  };

  const actions = [
    {
      key: 'checkin',
      label: 'Check In',
      icon: <Play className="h-5 w-5 fill-current" />,
      color: 'from-blue-600/30 to-blue-700/10 text-blue-400 border-blue-500/20 hover:border-blue-500/40',
      onClick: handleCheckIn,
    },
    {
      key: 'water',
      label: 'Log Water',
      icon: <Droplet className="h-5 w-5" />,
      color: 'from-cyan-600/30 to-cyan-700/10 text-cyan-400 border-cyan-500/20 hover:border-cyan-500/40',
      onClick: handleWater,
    },
    {
      key: 'weight',
      label: 'Log Weight',
      icon: <Scale className="h-5 w-5" />,
      color: 'from-emerald-600/30 to-emerald-700/10 text-emerald-400 border-emerald-500/20 hover:border-emerald-500/40',
      onClick: handleWeight,
    },
    {
      key: 'bmi',
      label: 'BMI Check',
      icon: <Activity className="h-5 w-5" />,
      color: 'from-purple-600/30 to-purple-700/10 text-purple-400 border-purple-500/20 hover:border-purple-500/40',
      onClick: handleBMI,
    },
    {
      key: 'recovery',
      label: 'AI Recovery',
      icon: <Brain className="h-5 w-5" />,
      color: 'from-rose-600/30 to-rose-700/10 text-rose-400 border-rose-500/20 hover:border-rose-500/40',
      onClick: handleRecovery,
    },
    {
      key: 'trainer',
      label: 'Chat Trainer',
      icon: <MessageSquare className="h-5 w-5" />,
      color: 'from-amber-600/30 to-amber-700/10 text-amber-400 border-amber-500/20 hover:border-amber-500/40',
      onClick: handleTrainer,
    },
  ];

  return (
    <GlassCard className="h-full relative">
      {/* Toast notification */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className={`absolute top-2 left-2 right-2 z-10 px-3 py-2 rounded-xl text-xs font-semibold text-white shadow-lg ${
              toast.type === 'success' ? 'bg-emerald-600/90' : 'bg-rose-600/90'
            }`}
          >
            {toast.msg}
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex items-center gap-2 mb-4">
        <Sparkles className="h-5 w-5 text-amber-400" />
        <h3 className="font-bold text-lg text-white">Quick Actions</h3>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        {actions.map((action) => {
          const state = actionState[action.key];
          const isLoading = state?.loading;
          return (
            <motion.button
              key={action.key}
              whileHover={{ y: -3, scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              onClick={action.onClick}
              disabled={isLoading}
              className={`p-4 rounded-xl border bg-gradient-to-b flex flex-col items-center justify-center gap-2.5 text-center cursor-pointer transition-all duration-300 ${action.color} ${isLoading ? 'opacity-60' : ''}`}
            >
              <div className="p-2.5 rounded-lg bg-black/15">
                {isLoading ? <Loader2 className="h-5 w-5 animate-spin" /> : action.icon}
              </div>
              <span className="text-xs font-semibold text-white">{action.label}</span>
            </motion.button>
          );
        })}
      </div>

      <p className="text-[10px] text-gray-600 text-center mt-4">
        Check In & BMI Check call live backend APIs
      </p>
    </GlassCard>
  );
};
