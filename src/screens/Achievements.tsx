/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { Trophy, ShieldCheck, Flame, Lock, CheckCircle2, Medal, Zap, Star } from 'lucide-react';
import { useAppStore } from '../store/useAppStore';
import { useSound } from '../hooks/useSound';

const ICON_MAP = {
  Users: Medal,
  ShieldCheck: ShieldCheck,
  Flame: Flame,
  Zap: Zap,
};

export const Achievements = () => {
  const { achievements, sessions, rewardPoints, freeExits } = useAppStore();
  const { play } = useSound();
  const sessionCount = sessions.length;

  return (
    <div className="flex flex-col gap-6 sm:gap-8 py-8 sm:py-12 px-4 sm:px-6 pb-32">
      <div className="text-center">
        <h2 className="text-2xl sm:text-3xl font-bold text-slate-100 uppercase tracking-tighter">Badges</h2>
        <p className="text-slate-500 font-mono text-[9px] sm:text-[10px] uppercase tracking-widest mt-1">Proof of Discipline</p>
      </div>

      <div className="flex gap-3">
        <div className="flex-1 bg-slate-900 border border-slate-800 p-4 rounded-3xl flex items-center gap-4">
           <div className="p-2 bg-indigo-500/20 text-indigo-400 rounded-xl">
             <Star size={20} />
           </div>
           <div>
             <p className="text-xs text-slate-500 font-bold uppercase tracking-wider">Points</p>
             <p className="text-xl font-mono font-bold text-white leading-none">{rewardPoints}</p>
           </div>
        </div>
        <div className="flex-1 bg-slate-900 border border-slate-800 p-4 rounded-3xl flex items-center gap-4">
           <div className="p-2 bg-cyan-500/20 text-cyan-400 rounded-xl">
             <Zap size={20} />
           </div>
           <div>
             <p className="text-xs text-slate-500 font-bold uppercase tracking-wider">Free Exits</p>
             <p className="text-xl font-mono font-bold text-white leading-none">{freeExits}</p>
           </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {achievements.map((ach) => {
          const Icon = ICON_MAP[ach.icon as keyof typeof ICON_MAP] || Trophy;
          const isUnlocked = !!ach.unlockedAt;
          const progress = Math.min(100, (sessionCount / ach.threshold) * 100);

          return (
            <motion.div
              key={ach.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={`relative overflow-hidden p-5 sm:p-6 rounded-3xl border transition-all ${
                isUnlocked
                  ? "bg-slate-900 border-cyan-500/30 shadow-[0_0_30px_rgba(34,211,238,0.1)]"
                  : "bg-slate-900/50 border-slate-800 opacity-80"
              }`}
            >
              <div className="flex items-center sm:items-start gap-4 sm:gap-6">
                <div className={`p-3 sm:p-4 rounded-2xl ${isUnlocked ? 'bg-cyan-500/20 text-cyan-400' : 'bg-slate-800 text-slate-600'}`}>
                  {isUnlocked ? <Icon size={24} className="sm:w-8 sm:h-8" /> : <Lock size={24} className="sm:w-8 sm:h-8" />}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-0.5 sm:mb-1">
                    <h3 className={`font-bold uppercase tracking-tight text-lg sm:text-xl ${isUnlocked ? 'text-slate-100' : 'text-slate-500'}`}>
                      {ach.title}
                    </h3>
                    {isUnlocked && <CheckCircle2 size={16} className="text-cyan-400" />}
                  </div>
                  <p className="text-slate-500 text-xs mb-2">{ach.description}</p>
                  
                  {ach.reward && (
                    <div className="flex items-center gap-2 mb-4">
                      <span className="text-[9px] font-bold text-indigo-400 bg-indigo-400/10 px-2 py-0.5 rounded-full uppercase tracking-widest border border-indigo-400/20">
                        Reward: {ach.reward.description}
                      </span>
                    </div>
                  )}
                  
                  <div className="w-full h-1 bg-slate-800 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${progress}%` }}
                      className={`h-full ${isUnlocked ? 'bg-cyan-400' : 'bg-slate-600'}`}
                    />
                  </div>
                  <div className="flex justify-between mt-2">
                    <span className="text-[10px] font-mono text-slate-600 uppercase">Progress</span>
                    <span className="text-[10px] font-mono text-slate-400">
                      {sessionCount} / {ach.threshold}
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      <div className="mt-8 bg-slate-900/30 border border-dotted border-slate-800 p-8 rounded-3xl text-center">
         <p className="text-slate-600 text-[10px] uppercase tracking-[0.2em] font-mono">More Milestones Coming Soon</p>
      </div>
    </div>
  );
};
