/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { Play, Clock, Flame, Zap } from 'lucide-react';
import { useAppStore } from '../store/useAppStore';
import { formatTime, cn } from '../lib/utils';
import { useState } from 'react';
import { useSound } from '../hooks/useSound';

interface HomeProps {
  onStartSession: (seconds: number) => void;
}

export const Home = ({ onStartSession }: HomeProps) => {
  const { streak, sessions, totalFocusTime } = useAppStore();
  const [selectedTime, setSelectedTime] = useState(300); // Default 5 mins
  const { play } = useSound();

  const today = new Date().toISOString().split('T')[0];
  const todaySessions = sessions.filter(s => new Date(s.timestamp).toISOString().split('T')[0] === today);
  const todayFocusTime = todaySessions.reduce((acc, s) => acc + s.durationSeconds, 0);

  const timeOptions = [
    { label: '1m', seconds: 60 },
    { label: '5m', seconds: 300 },
    { label: '10m', seconds: 600 },
    { label: '25m', seconds: 1500 },
  ];

  return (
    <div className="flex flex-col gap-6 sm:gap-12 py-6 sm:py-10 px-4 sm:px-12">
      <header className="flex flex-col sm:flex-row justify-between items-start gap-4 w-full">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="text-left"
        >
          <h1 className="text-3xl sm:text-4xl font-black tracking-tighter uppercase italic text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-indigo-400 leading-tight">
            Freeze Your Dopamine
          </h1>
          <p className="text-slate-400 text-[10px] sm:text-sm mt-1 tracking-widest uppercase font-semibold">
            Neural Discipline System v2.4
          </p>
        </motion.div>

        <div className="flex gap-4 w-full sm:w-auto">
          <div className="flex-1 sm:flex-none bg-slate-900/50 backdrop-blur-md border border-slate-800 rounded-2xl px-4 sm:px-5 py-2 sm:py-3 text-right">
            <p className="text-[10px] text-slate-500 uppercase font-bold tracking-wider">Points</p>
            <p className="text-xl sm:text-2xl font-mono font-bold text-indigo-400 leading-tight">{useAppStore().rewardPoints}</p>
          </div>
          <div className="flex-1 sm:flex-none bg-slate-900/50 backdrop-blur-md border border-slate-800 rounded-2xl px-4 sm:px-5 py-2 sm:py-3 text-right">
            <p className="text-[10px] text-slate-500 uppercase font-bold tracking-wider">Streak</p>
            <p className="text-xl sm:text-2xl font-mono font-bold text-cyan-400 leading-tight">{streak} DAYS</p>
          </div>
        </div>
      </header>

      <div className="flex flex-col lg:flex-row gap-8 sm:gap-12 items-center justify-between">
        <div className="w-full lg:w-1/3 flex flex-col gap-6 sm:gap-8">
          <div className="space-y-4">
            <h3 className="text-slate-500 uppercase text-[10px] sm:text-xs font-black tracking-[0.2em] px-1">Select Intensity</h3>
            <div className="grid grid-cols-2 xs:grid-cols-3 sm:grid-cols-2 gap-2 sm:gap-3">
              {timeOptions.map((opt) => (
                <button
                  key={opt.seconds}
                  onClick={() => {
                setSelectedTime(opt.seconds);
                play('click');
              }}
                  className={cn(
                    "py-3 sm:py-4 px-4 sm:px-6 rounded-xl border transition-all text-center",
                    selectedTime === opt.seconds 
                      ? "border-cyan-500/30 bg-cyan-500/5 text-cyan-400 font-bold"
                      : "border-slate-800 bg-slate-900/50 hover:border-slate-700 text-slate-400"
                  )}
                >
                  <span className="block text-xl sm:text-2xl font-display">{opt.seconds / 60}</span>
                  <span className="text-[9px] sm:text-[10px] uppercase tracking-widest">Min{opt.seconds === 60 ? '' : 's'}</span>
                </button>
              ))}
              <button className="py-3 sm:py-4 px-4 sm:px-6 rounded-xl border border-slate-800 bg-slate-900/50 hover:border-slate-700 transition-all text-center group text-slate-400">
                <span className="block text-xl sm:text-2xl group-hover:scale-110 transition-transform">+</span>
                <span className="text-[9px] sm:text-[10px] uppercase tracking-widest">Custom</span>
              </button>
            </div>
          </div>

          <div className="p-5 sm:p-6 rounded-3xl bg-gradient-to-br from-indigo-900/10 to-transparent border border-indigo-500/20">
            <h4 className="text-[10px] sm:text-xs font-bold text-indigo-400 uppercase tracking-widest mb-3">Daily Syncs</h4>
            <div className="flex items-end gap-1 h-14 sm:h-20 mb-3">
              {[20, 45, 30, 75, 95, 10, 5].map((h, i) => (
                <div 
                  key={i} 
                  className={cn(
                    "w-full rounded-t-lg transition-all duration-500",
                    i === 4 ? "bg-cyan-400" : "bg-indigo-500/20"
                  )} 
                  style={{ height: `${h}%` }}
                ></div>
              ))}
            </div>
            <p className="text-xs sm:text-sm text-slate-400">
              <span className="text-white font-bold">{todaySessions.length} sessions</span> active. {todaySessions.length > 0 ? 'Protocol active.' : 'Sync required.'}
            </p>
          </div>
        </div>

        <div className="relative flex items-center justify-center flex-1 py-8 sm:py-12">
          {/* Animated rings - scaled down on smaller screens */}
          <div className="absolute w-[300px] h-[300px] sm:w-[450px] sm:h-[450px] border border-cyan-500/10 rounded-full animate-pulse"></div>
          <div className="absolute w-[260px] h-[260px] sm:w-[400px] sm:h-[400px] border border-indigo-500/20 rounded-full"></div>
          <div className="absolute w-[220px] h-[220px] sm:w-[350px] sm:h-[350px] border-2 border-dashed border-cyan-500/20 rounded-full opacity-50"></div>
          
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => {
            onStartSession(selectedTime);
            play('transition');
          }}
            className="group relative z-20 w-48 h-48 sm:w-64 sm:h-64 rounded-full bg-slate-950 border-4 border-cyan-400 flex flex-col items-center justify-center transition-all shadow-[0_0_50px_rgba(34,211,238,0.3)]"
          >
            <div className="absolute inset-0 rounded-full bg-cyan-400/10 blur-xl group-hover:bg-cyan-400/20 transition-all"></div>
            <span className="text-[8px] sm:text-[10px] font-black tracking-[0.4em] uppercase text-cyan-400 mb-1 sm:mb-2">Initiate</span>
            <span className="text-3xl sm:text-5xl font-black text-white italic font-display">FREEZE</span>
            <span className="mt-2 sm:mt-4 w-8 h-1 bg-cyan-400 rounded-full group-hover:w-16 transition-all duration-500"></span>
          </motion.button>
          
          <div className="absolute -bottom-8 sm:-bottom-10 lg:-bottom-20 text-center px-4">
            <p className="text-slate-500 text-[10px] sm:text-xs italic font-serif max-w-[200px] mx-auto">
              "He who conquers himself is the mightiest warrior."
            </p>
            <p className="text-cyan-400/50 text-[9px] mt-1 uppercase tracking-widest font-mono">Confucius</p>
          </div>
        </div>
      </div>
    </div>
  );
};
