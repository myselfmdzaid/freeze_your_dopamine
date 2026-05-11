/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Task {
  id: string;
  title: string;
  isCompleted: boolean;
  type: 'daily' | 'one-time';
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  threshold: number;
  unlockedAt?: number;
  icon: string;
  reward?: {
    type: 'free_exit' | 'points';
    value: number;
    description: string;
  };
}

export interface SessionRecord {
  id: string;
  timestamp: number;
  durationSeconds: number;
}

export interface AppState {
  streak: number;
  lastSessionDate: string | null;
  totalFocusTime: number;
  rewardPoints: number;
  freeExits: number;
  currentPenalty: number;
  tasks: Task[];
  sessions: SessionRecord[];
  achievements: Achievement[];
}
