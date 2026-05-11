/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { AppState, Task, Achievement, SessionRecord } from '../types';

interface AppStore extends AppState {
  addSession: (duration: number) => void;
  addTask: (title: string, type: 'daily' | 'one-time') => void;
  toggleTask: (id: string) => void;
  deleteTask: (id: string) => void;
  updateStreak: (date: string) => void;
  checkAchievements: () => void;
  consumeFreeExit: () => void;
  increasePenalty: () => void;
}

const INITIAL_ACHIEVEMENTS: Achievement[] = [
  { 
    id: '0', 
    title: 'First Contact', 
    description: 'Complete your first freeze session', 
    threshold: 1, 
    icon: 'Zap',
    reward: { type: 'free_exit', value: 1, description: '1 Free Exit (Session < 5m)' }
  },
  { 
    id: '1', 
    title: 'Novice', 
    description: 'Complete 10 sessions', 
    threshold: 10, 
    icon: 'Users',
    reward: { type: 'points', value: 100, description: '100 Reward Points' }
  },
  { 
    id: '2', 
    title: 'Disciplined', 
    description: 'Complete 50 sessions', 
    threshold: 50, 
    icon: 'ShieldCheck',
    reward: { type: 'free_exit', value: 2, description: '2 Free Exits' }
  },
  { 
    id: '3', 
    title: 'Monk Mode', 
    description: 'Complete 100 sessions', 
    threshold: 100, 
    icon: 'Flame',
    reward: { type: 'points', value: 1000, description: '1000 Reward Points' }
  },
];

export const useAppStore = create<AppStore>()(
  persist(
    (set, get) => ({
      streak: 0,
      lastSessionDate: null,
      totalFocusTime: 0,
      rewardPoints: 0,
      freeExits: 0,
      currentPenalty: 10,
      tasks: [],
      sessions: [],
      achievements: INITIAL_ACHIEVEMENTS,

      addSession: (duration) => {
        const now = new Date();
        const dateString = now.toISOString().split('T')[0];
        
        const newSession: SessionRecord = {
          id: crypto.randomUUID(),
          timestamp: now.getTime(),
          durationSeconds: duration,
        };

        set((state) => ({
          sessions: [...state.sessions, newSession],
          totalFocusTime: state.totalFocusTime + duration,
          // Give 5 points for every session
          rewardPoints: state.rewardPoints + 5,
        }));

        get().updateStreak(dateString);
        get().checkAchievements();
      },

      consumeFreeExit: () => set((state) => ({
        freeExits: Math.max(0, state.freeExits - 1)
      })),

      increasePenalty: () => set((state) => ({
        currentPenalty: state.currentPenalty + 5
      })),

      addTask: (title, type) => set((state) => ({
        tasks: [...state.tasks, { id: crypto.randomUUID(), title, isCompleted: false, type }],
      })),

      toggleTask: (id) => set((state) => ({
        tasks: state.tasks.map(t => t.id === id ? { ...t, isCompleted: !t.isCompleted } : t),
      })),

      deleteTask: (id) => set((state) => ({
        tasks: state.tasks.filter(t => t.id !== id),
      })),

      updateStreak: (dateString) => {
        const { lastSessionDate, streak } = get();
        if (lastSessionDate === dateString) return;

        if (!lastSessionDate) {
          set({ streak: 1, lastSessionDate: dateString });
          return;
        }

        const last = new Date(lastSessionDate);
        const current = new Date(dateString);
        const diffDays = Math.floor((current.getTime() - last.getTime()) / (1000 * 60 * 60 * 24));

        if (diffDays === 1) {
          set({ streak: streak + 1, lastSessionDate: dateString });
        } else if (diffDays > 1) {
          set({ streak: 1, lastSessionDate: dateString });
        }
      },

      checkAchievements: () => {
        const sessionCount = get().sessions.length;
        set((state) => {
          let newRewardPoints = state.rewardPoints;
          let newFreeExits = state.freeExits;

          const updatedAchievements = state.achievements.map(ach => {
            if (!ach.unlockedAt && sessionCount >= ach.threshold) {
              // Apply reward
              if (ach.reward) {
                if (ach.reward.type === 'points') newRewardPoints += ach.reward.value;
                if (ach.reward.type === 'free_exit') newFreeExits += ach.reward.value;
              }
              return { ...ach, unlockedAt: Date.now() };
            }
            return ach;
          });

          return {
            achievements: updatedAchievements,
            rewardPoints: newRewardPoints,
            freeExits: newFreeExits,
          };
        });
      },
    }),
    {
      name: 'freeze-dopamine-storage',
    }
  )
);
