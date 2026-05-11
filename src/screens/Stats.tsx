/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { useAppStore } from '../store/useAppStore';
import { formatTime, cn } from '../lib/utils';
import { Activity, Clock, Timer, Trophy } from 'lucide-react';

export const Stats = () => {
  const { sessions, totalFocusTime, streak } = useAppStore();

  // Process last 7 days of data
  const last7Days = Array.from({ length: 7 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - i);
    return d.toISOString().split('T')[0];
  }).reverse();

  const chartData = last7Days.map(date => {
    const daySessions = sessions.filter(s => new Date(s.timestamp).toISOString().split('T')[0] === date);
    const totalSeconds = daySessions.reduce((acc, s) => acc + s.durationSeconds, 0);
    return {
      date: date.slice(5), // Just MM-DD
      minutes: Math.round(totalSeconds / 60),
    };
  });

  const stats = [
    { label: 'Total Time', value: formatTime(totalFocusTime), icon: Clock, color: 'text-cyan-400' },
    { label: 'Sessions', value: sessions.length, icon: Activity, color: 'text-indigo-400' },
    { label: 'Current Streak', value: `${streak}d`, icon: Trophy, color: 'text-orange-400' },
    { label: 'Avg Session', value: sessions.length ? formatTime(Math.round(totalFocusTime / sessions.length)) : '0:00', icon: Timer, color: 'text-emerald-400' },
  ];

  return (
    <div className="flex flex-col gap-6 sm:gap-8 py-8 sm:py-12 px-4 sm:px-6 pb-32">
      <div className="text-center">
        <h2 className="text-2xl sm:text-3xl font-bold text-slate-100 uppercase tracking-tighter">Bio Metrics</h2>
        <p className="text-slate-500 font-mono text-[9px] sm:text-[10px] uppercase tracking-widest mt-1">System Audit</p>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:gap-4">
        {stats.map((stat) => (
          <div key={stat.label} className="bg-slate-900 border border-slate-800 p-4 rounded-3xl">
            <stat.icon className={cn(stat.color, "sm:w-5 sm:h-5")} size={18} />
            <div className="mt-3 sm:mt-4">
              <p className="text-xl sm:text-2xl font-bold text-slate-100 font-mono leading-tight">{stat.value}</p>
              <p className="text-[9px] sm:text-[10px] uppercase tracking-wider text-slate-600 font-medium">{stat.label}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-slate-900/50 backdrop-blur-md border border-slate-800 p-6 rounded-[2.5rem] mt-4">
        <h3 className="text-xs font-mono uppercase tracking-[0.2em] text-slate-500 mb-8 px-2 flex justify-between">
          <span>Weekly Flux</span>
          <span>(Minutes)</span>
        </h3>
        <div className="h-[200px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData}>
              <XAxis 
                dataKey="date" 
                axisLine={false} 
                tickLine={false} 
                tick={{ fontSize: 10, fill: '#64748b' }}
              />
              <Tooltip 
                cursor={{ fill: 'rgba(255,255,255,0.05)' }}
                contentStyle={{ background: '#0f172a', border: '1px solid #1e293b', borderRadius: '12px' }}
                itemStyle={{ color: '#22d3ee', fontSize: '12px' }}
              />
              <Bar dataKey="minutes" radius={[4, 4, 0, 0]}>
                {chartData.map((entry, index) => (
                  <Cell 
                    key={`cell-${index}`} 
                    fill={entry.minutes > 0 ? '#22d3ee' : '#1e293b'} 
                    fillOpacity={0.8}
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};
