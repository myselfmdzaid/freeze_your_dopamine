/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Plus, Trash2, CheckCircle2, Circle } from 'lucide-react';
import { useAppStore } from '../store/useAppStore';
import { useSound } from '../hooks/useSound';

export const Tasks = () => {
  const { tasks, addTask, toggleTask, deleteTask } = useAppStore();
  const [newTitle, setNewTitle] = useState('');
  const [taskType, setTaskType] = useState<'daily' | 'one-time'>('daily');
  const { play } = useSound();

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    addTask(newTitle, taskType);
    setNewTitle('');
    play('click');
  };

  return (
    <div className="flex flex-col gap-6 sm:gap-8 py-8 sm:py-12 px-4 sm:px-6 pb-32">
      <div className="text-center">
        <h2 className="text-2xl sm:text-3xl font-bold text-slate-100 uppercase tracking-tighter">Disciplines</h2>
        <p className="text-slate-500 font-mono text-[9px] sm:text-[10px] uppercase tracking-widest mt-1">Daily Protocols</p>
      </div>

      <form onSubmit={handleAdd} className="flex flex-col gap-3 sm:gap-4 bg-slate-900/50 backdrop-blur-md p-5 sm:p-6 rounded-3xl border border-slate-800">
        <input
          type="text"
          value={newTitle}
          onChange={(e) => setNewTitle(e.target.value)}
          placeholder="New core directive..."
          className="bg-slate-950 border border-slate-700 rounded-xl px-4 py-2.5 sm:py-3 text-sm sm:text-base text-white focus:outline-none focus:border-cyan-500 transition-colors"
        />
        <div className="flex gap-2">
          {(['daily', 'one-time'] as const).map((type) => (
            <button
              key={type}
              type="button"
              onClick={() => setTaskType(type)}
              className={`flex-1 py-2 px-3 rounded-lg text-[10px] uppercase font-bold tracking-widest border transition-all ${
                taskType === type
                  ? "bg-cyan-500/20 border-cyan-500 text-cyan-400"
                  : "bg-slate-950 border-slate-800 text-slate-500"
              }`}
            >
              {type}
            </button>
          ))}
        </div>
        <button
          type="submit"
          className="bg-slate-100 text-slate-900 py-3 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-white transition-colors"
        >
          <Plus size={18} />
          INITIATE
        </button>
      </form>

      <div className="flex flex-col gap-3">
        <AnimatePresence mode="popLayout">
          {tasks.map((task) => (
            <motion.div
              key={task.id}
              layout
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className={`flex items-center justify-between p-4 rounded-2xl border transition-all ${
                task.isCompleted
                  ? "bg-slate-950/50 border-slate-900 opacity-60"
                  : "bg-slate-900 border-slate-800"
              }`}
            >
              <div className="flex items-center gap-4 flex-1">
                <button
                  onClick={() => {
                    toggleTask(task.id);
                    play('tick');
                  }}
                  className="text-cyan-400 hover:scale-110 transition-transform"
                >
                  {task.isCompleted ? <CheckCircle2 size={24} /> : <Circle size={24} />}
                </button>
                <div className="flex flex-col">
                  <span className={`text-sm font-medium ${task.isCompleted ? 'line-through text-slate-600' : 'text-slate-100'}`}>
                    {task.title}
                  </span>
                  <span className="text-[9px] uppercase tracking-widest text-slate-500 font-mono">
                    {task.type}
                  </span>
                </div>
              </div>
              <button
                onClick={() => {
                  deleteTask(task.id);
                  play('transition');
                }}
                className="text-zinc-600 hover:text-red-500 p-2 transition-colors"
              >
                <Trash2 size={18} />
              </button>
            </motion.div>
          ))}
        </AnimatePresence>

        {tasks.length === 0 && (
          <div className="text-center py-12">
            <p className="text-zinc-700 font-mono text-xs uppercase tracking-widest">No Active Directives</p>
          </div>
        )}
      </div>
    </div>
  );
};
