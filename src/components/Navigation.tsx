/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Home, ListTodo, Trophy, BarChart3, MessageSquare } from 'lucide-react';
import { cn } from '../lib/utils';
import { useSound } from '../hooks/useSound';

interface NavigationProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

export const Navigation = ({ activeTab, onTabChange }: NavigationProps) => {
  const { play } = useSound();
  const tabs = [
    { id: 'home', icon: Home, label: 'Home' },
    { id: 'tasks', icon: ListTodo, label: 'Tasks' },
    { id: 'achievements', icon: Trophy, label: 'Badges' },
    { id: 'stats', icon: BarChart3, label: 'Stats' },
    { id: 'feedback', icon: MessageSquare, label: 'Feedback' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 w-full h-24 bg-slate-950/80 backdrop-blur-2xl border-t border-slate-800 px-6 sm:px-12 flex items-center justify-between z-50">
      <ul className="flex items-center gap-6 sm:gap-12">
        {tabs.map(({ id, icon: Icon, label }) => (
          <li key={id}>
            <button
              onClick={() => {
                onTabChange(id);
                play('click');
              }}
              className={cn(
                "flex flex-col items-center gap-1 transition-all duration-300",
                activeTab === id ? "text-cyan-400" : "text-slate-500 opacity-40 hover:opacity-100"
              )}
            >
              <div className={cn(
                "w-10 h-10 flex items-center justify-center rounded-xl",
                activeTab === id ? "bg-cyan-400/10" : ""
              )}>
                <Icon size={24} />
              </div>
              <span className="text-[9px] uppercase tracking-widest font-black">{label}</span>
            </button>
          </li>
        ))}
      </ul>

      <div className="hidden sm:flex items-center gap-4">
         <div className="h-10 w-[1px] bg-slate-800"></div>
         <div className="flex flex-col text-right">
           <span className="text-[10px] text-slate-500 uppercase font-black leading-none">Dopamine Level</span>
           <span className="text-sm font-mono text-emerald-400 font-bold uppercase">Low / Optimal</span>
         </div>
      </div>
    </nav>
  );
};
