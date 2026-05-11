/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useCallback } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Home } from './screens/Home';
import { FreezeMode } from './screens/FreezeMode';
import { Tasks } from './screens/Tasks';
import { Achievements } from './screens/Achievements';
import { Stats } from './screens/Stats';
import { Feedback } from './screens/Feedback';
import { Navigation } from './components/Navigation';
import { ParticleBackground } from './components/ParticleBackground';

type TabId = 'home' | 'tasks' | 'achievements' | 'stats' | 'feedback';

export default function App() {
  const [activeTab, setActiveTab] = useState<TabId>('home');
  const [sessionDuration, setSessionDuration] = useState<number | null>(null);

  const startSession = useCallback((seconds: number) => {
    setSessionDuration(seconds);
  }, []);

  const endSession = useCallback(() => {
    setSessionDuration(null);
  }, []);

  return (
    <div className="min-h-screen bg-black text-white font-sans selection:bg-cyan-500 selection:text-black">
      <ParticleBackground />
      
      <main className="relative z-10 w-full max-w-5xl mx-auto min-h-screen pb-32">
        <AnimatePresence mode="wait">
          {activeTab === 'home' && (
            <motion.div
              key="home"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <Home onStartSession={startSession} />
            </motion.div>
          )}
          {activeTab === 'tasks' && (
            <motion.div
              key="tasks"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <Tasks />
            </motion.div>
          )}
          {activeTab === 'achievements' && (
            <motion.div
              key="achievements"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <Achievements />
            </motion.div>
          )}
          {activeTab === 'stats' && (
            <motion.div
              key="stats"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <Stats />
            </motion.div>
          )}
          {activeTab === 'feedback' && (
            <motion.div
              key="feedback"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <Feedback />
            </motion.div>
          )}
        </AnimatePresence>

        <Navigation activeTab={activeTab} onTabChange={(tab) => setActiveTab(tab as TabId)} />
      </main>

      <AnimatePresence>
        {sessionDuration !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100]"
          >
            <FreezeMode duration={sessionDuration} onExit={endSession} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

