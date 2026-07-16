import React, { useState, useEffect } from 'react';
import { GlassCard } from '../ui/GlassCard';
import { Calendar, ChevronLeft, ChevronRight, RefreshCw } from 'lucide-react';
import { cn } from '../../utils/cn';
import { fetchAllAttendance, checkIn } from '../../utils/api';
import type { AttendanceRecord } from '../../utils/api';

interface CalendarDay {
  dayNum: number;
  status: 'present' | 'late' | 'absent' | 'completed' | 'none';
  records: AttendanceRecord[];
}

const MONTHS = [
  'January','February','March','April','May','June',
  'July','August','September','October','November','December'
];

export const AttendanceCalendar: React.FC = () => {
  const now = new Date();
  const [year, setYear] = useState(now.getFullYear());
  const [month, setMonth] = useState(now.getMonth()); // 0-indexed
  const [selectedDay, setSelectedDay] = useState<CalendarDay | null>(null);
  const [allRecords, setAllRecords] = useState<AttendanceRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [checkingIn, setCheckingIn] = useState(false);
  const [checkInMsg, setCheckInMsg] = useState('');

  const loadAttendance = async () => {
    setLoading(true);
    try {
      const data = await fetchAllAttendance();
      setAllRecords(data);
    } catch {
      setAllRecords([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAttendance();
  }, []);

  const daysInMonth = new Date(year, month + 1, 0).getDate();
  // 0=Sun ... 1=Mon for JS Date, offset to Mon=0
  const startDow = new Date(year, month, 1).getDay();
  const mondayOffset = (startDow + 6) % 7; // cells before day 1

  const days: CalendarDay[] = Array.from({ length: daysInMonth }, (_, i) => {
    const dayNum = i + 1;
    const dateStr = `${year}-${String(month + 1).padStart(2,'0')}-${String(dayNum).padStart(2,'0')}`;
    const dayRecords = allRecords.filter(r => r.date === dateStr);

    let status: CalendarDay['status'] = 'none';
    if (dayRecords.length > 0) {
      const statuses = dayRecords.map(r => r.status.toLowerCase());
      if (statuses.some(s => s === 'present')) status = 'completed';
      else if (statuses.some(s => s === 'late')) status = 'late';
      else if (statuses.some(s => s === 'absent')) status = 'absent';
      else status = 'present';
    }

    return { dayNum, status, records: dayRecords };
  });

  const prevMonth = () => {
    if (month === 0) { setMonth(11); setYear(y => y - 1); }
    else setMonth(m => m - 1);
    setSelectedDay(null);
  };
  const nextMonth = () => {
    if (month === 11) { setMonth(0); setYear(y => y + 1); }
    else setMonth(m => m + 1);
    setSelectedDay(null);
  };

  const handleCheckIn = async () => {
    setCheckingIn(true);
    setCheckInMsg('');
    try {
      const userStr = localStorage.getItem('gymTrackerUser');
      const userId = userStr ? JSON.parse(userStr).id : 1;
      const res = await checkIn(userId);
      setCheckInMsg(`✅ ${res.message} at ${new Date(res.time).toLocaleTimeString()}`);
      await loadAttendance();
    } catch {
      setCheckInMsg('❌ Check-in failed. Try again.');
    } finally {
      setCheckingIn(false);
    }
  };

  const todayStr = `${now.getFullYear()}-${String(now.getMonth()+1).padStart(2,'0')}-${String(now.getDate()).padStart(2,'0')}`;
  const alreadyCheckedIn = allRecords.some(r => r.date === todayStr && r.status === 'PRESENT');

  const presentCount = days.filter(d => d.status === 'completed' || d.status === 'present').length;
  const lateCount = days.filter(d => d.status === 'late').length;
  const absentCount = days.filter(d => d.status === 'absent').length;

  return (
    <GlassCard className="h-full flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <Calendar className="h-5 w-5 text-purple-400" />
          <h3 className="font-bold text-lg text-white">Attendance & Check-ins</h3>
        </div>
        <button
          onClick={loadAttendance}
          title="Refresh"
          className="p-1.5 hover:bg-white/5 rounded-lg text-gray-400 hover:text-white transition-colors cursor-pointer"
        >
          <RefreshCw className={cn("h-4 w-4", loading && "animate-spin")} />
        </button>
      </div>

      {/* Month Navigation */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex gap-2 text-xs text-gray-400">
          <span className="flex items-center gap-1"><span className="h-2 w-2 rounded-full bg-emerald-500 inline-block"/>Present</span>
          <span className="flex items-center gap-1"><span className="h-2 w-2 rounded-full bg-amber-500 inline-block"/>Late</span>
          <span className="flex items-center gap-1"><span className="h-2 w-2 rounded-full bg-rose-500 inline-block"/>Absent</span>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={prevMonth} className="p-1.5 hover:bg-white/5 rounded-lg text-gray-400 hover:text-white cursor-pointer">
            <ChevronLeft className="h-4 w-4" />
          </button>
          <span className="text-sm font-semibold text-white w-28 text-center">{MONTHS[month]} {year}</span>
          <button onClick={nextMonth} className="p-1.5 hover:bg-white/5 rounded-lg text-gray-400 hover:text-white cursor-pointer">
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Monthly Stats */}
      <div className="grid grid-cols-3 gap-2 mb-4">
        {[
          { label: 'Present', count: presentCount, color: 'text-emerald-400' },
          { label: 'Late', count: lateCount, color: 'text-amber-400' },
          { label: 'Absent', count: absentCount, color: 'text-rose-400' },
        ].map(({ label, count, color }) => (
          <div key={label} className="text-center p-2 rounded-lg bg-white/[0.02] border border-white/[0.04]">
            <div className={`text-xl font-bold ${color}`}>{count}</div>
            <div className="text-[10px] text-gray-500">{label}</div>
          </div>
        ))}
      </div>

      {/* Weekday labels */}
      <div className="grid grid-cols-7 gap-1.5 text-center text-[10px] text-gray-500 font-bold mb-1.5">
        {['M','T','W','T','F','S','S'].map((d, i) => <span key={i}>{d}</span>)}
      </div>

      {/* Grid */}
      <div className="grid grid-cols-7 gap-1.5 flex-1">
        {Array.from({ length: mondayOffset }).map((_, i) => (
          <div key={`empty-${i}`} className="h-8 w-full" />
        ))}
        {days.map((day) => {
          const isToday = day.dayNum === now.getDate() && month === now.getMonth() && year === now.getFullYear();
          return (
            <button
              key={day.dayNum}
              onClick={() => day.status !== 'none' || isToday ? setSelectedDay(day) : setSelectedDay(null)}
              className={cn(
                "h-8 w-full rounded-lg flex items-center justify-center text-xs font-semibold relative transition-all cursor-pointer",
                day.status === 'none' && !isToday && "hover:bg-white/5 text-gray-500",
                (day.status === 'completed' || day.status === 'present') && "bg-emerald-500/10 text-emerald-400 border border-emerald-500/25 hover:bg-emerald-500/20",
                day.status === 'late' && "bg-amber-500/10 text-amber-400 border border-amber-500/25 hover:bg-amber-500/20",
                day.status === 'absent' && "bg-rose-500/10 text-rose-400 border border-rose-500/25 hover:bg-rose-500/20",
                isToday && day.status === 'none' && "ring-1 ring-purple-500 text-purple-300",
                selectedDay?.dayNum === day.dayNum && "ring-2 ring-purple-500 ring-offset-1 ring-offset-[#09090b]"
              )}
            >
              {day.dayNum}
              {day.status !== 'none' && (
                <span className={cn(
                  "absolute bottom-0.5 h-1 w-1 rounded-full",
                  (day.status === 'completed' || day.status === 'present') && "bg-emerald-400",
                  day.status === 'late' && "bg-amber-400",
                  day.status === 'absent' && "bg-rose-400"
                )} />
              )}
            </button>
          );
        })}
      </div>

      {/* Check-In Button */}
      <div className="mt-4">
        {checkInMsg && (
          <p className="text-xs text-center mb-2 text-gray-300">{checkInMsg}</p>
        )}
        <button
          onClick={handleCheckIn}
          disabled={checkingIn || alreadyCheckedIn}
          className={cn(
            "w-full py-2.5 rounded-xl text-sm font-bold transition-all duration-300",
            alreadyCheckedIn
              ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 cursor-not-allowed"
              : "bg-gradient-to-r from-purple-600 to-blue-600 text-white hover:from-purple-500 hover:to-blue-500 shadow-lg shadow-purple-900/30 cursor-pointer",
            checkingIn && "opacity-70"
          )}
        >
          {checkingIn ? '⏳ Logging...' : alreadyCheckedIn ? '✅ Checked In Today' : '📍 Check In for Today'}
        </button>
      </div>

      {/* Selected Day Details */}
      {selectedDay && selectedDay.records.length > 0 && (
        <div className="mt-3 p-3 rounded-xl bg-white/[0.02] border border-white/[0.04] text-xs space-y-1">
          <div className="font-bold text-white mb-1">
            {MONTHS[month]} {selectedDay.dayNum}, {year}
          </div>
          {selectedDay.records.map((r, i) => (
            <div key={i} className="flex justify-between text-gray-400">
              <span>{r.userName}</span>
              <span>{r.time} — <span className={cn(
                r.status === 'PRESENT' && 'text-emerald-400',
                r.status === 'LATE' && 'text-amber-400',
                r.status === 'ABSENT' && 'text-rose-400',
              )}>{r.status}</span></span>
            </div>
          ))}
        </div>
      )}
    </GlassCard>
  );
};
