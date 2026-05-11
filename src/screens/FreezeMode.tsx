/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShieldAlert, X, DollarSign, Zap } from 'lucide-react';
import { MOTIVATIONAL_QUOTES, BRAIN_PHRASES } from '../data/quotes';
import { formatTime } from '../lib/utils';
import { useAppStore } from '../store/useAppStore';
import { useSound } from '../hooks/useSound';
import confetti from 'canvas-confetti';

interface FreezeModeProps {
  duration: number;
  onExit: () => void;
}

export const FreezeMode = ({ duration, onExit }: FreezeModeProps) => {
  const [phase, setPhase] = useState<'countdown' | 'running' | 'completed'>('countdown');
  const [timeLeft, setTimeLeft] = useState(10);
  const [sessionTimeLeft, setSessionTimeLeft] = useState(duration);
  const [quoteIdx, setQuoteIdx] = useState(0);
  const [phraseIdx, setPhraseIdx] = useState(0);
  const [showPenaltyDialog, setShowPenaltyDialog] = useState(false);
  const [paymentInitiated, setPaymentInitiated] = useState(false);
  const [whatsappClicked, setWhatsappClicked] = useState(false);
  const { addSession, freeExits, consumeFreeExit, currentPenalty, increasePenalty } = useAppStore();
  const { play } = useSound();
  const wakeLockRef = useRef<any>(null);

  // Interpretation: Perk is valid if the session length is <= 300 seconds (5 minutes)
  const isFreeExitEligible = duration <= 300;

  // Fullscreen and Wake Lock management
  useEffect(() => {
    const enterFullscreen = async () => {
      try {
        if (document.documentElement.requestFullscreen) {
          await document.documentElement.requestFullscreen();
        }

        // Lock orientation if supported
        if (screen.orientation && (screen.orientation as any).lock) {
          (screen.orientation as any).lock('portrait').catch(() => {});
        }
        
        // Attempt Wake Lock
        if ('wakeLock' in navigator) {
          wakeLockRef.current = await (navigator as any).wakeLock.request('screen');
        }
      } catch (err) {
        console.warn("Restriction application failed", err);
      }
    };
    enterFullscreen();
    
    const handlePopState = (e: any) => {
      e.preventDefault();
      play('warning');
      setShowPenaltyDialog(true);
      window.history.pushState(null, '', window.location.pathname);
    };

    const handleBeforeUnload = (e: BeforeUnloadEvent) => {
      if (phase === 'running') {
        e.preventDefault();
        e.returnValue = '';
      }
    };

    const handleVisibilityChange = () => {
      if (document.visibilityState === 'hidden' && phase === 'running') {
        // User tried to switch apps or minimize
        play('warning');
        setShowPenaltyDialog(true);
      }
    };

    window.history.pushState(null, '', window.location.pathname);
    window.addEventListener('popstate', handlePopState);
    window.addEventListener('visibilitychange', handleVisibilityChange);
    window.addEventListener('beforeunload', handleBeforeUnload);

    return () => {
      window.removeEventListener('popstate', handlePopState);
      window.removeEventListener('visibilitychange', handleVisibilityChange);
      window.removeEventListener('beforeunload', handleBeforeUnload);
      if (document.fullscreenElement) {
        document.exitFullscreen().catch(() => {});
      }
      if (wakeLockRef.current) {
        wakeLockRef.current.release().then(() => {
          wakeLockRef.current = null;
        });
      }
    };
  }, [phase, play]);

  // Timer logic
  useEffect(() => {
    let timer: number;
    if (phase === 'countdown') {
      if (timeLeft > 0) {
        timer = window.setInterval(() => {
          setTimeLeft(t => t - 1);
          play('tick');
        }, 1000);
      } else {
        setPhase('running');
        play('start');
      }
    } else if (phase === 'running') {
      if (sessionTimeLeft > 0) {
        timer = window.setInterval(() => {
          setSessionTimeLeft(t => t - 1);
          if (sessionTimeLeft % 10 === 0) {
            setQuoteIdx(Math.floor(Math.random() * MOTIVATIONAL_QUOTES.length));
            setPhraseIdx(Math.floor(Math.random() * BRAIN_PHRASES.length));
            play('transition');
          }
        }, 1000);
      } else {
        setPhase('completed');
        play('success');
        addSession(duration);
        confetti({
          particleCount: 150,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#00FFFF', '#FFFFFF', '#000000']
        });
      }
    }
    return () => clearInterval(timer);
  }, [phase, timeLeft, sessionTimeLeft, duration, addSession, play]);

  const handlePenaltyExit = () => {
    const upiLink = `upi://pay?pa=8446498213@fam&pn=Discipline%20Penalty&am=${currentPenalty}&cu=INR&tn=Discipline%20Break%20Penalty`;
    window.open(upiLink, '_blank');
    setPaymentInitiated(true);
    increasePenalty();
    play('warning');
  };

  const handleWhatsAppVerify = () => {
    const message = `I have paid the ₹${currentPenalty} penalty for breaking my discipline session. Here is the screenshot for verification. Please unlock me.`;
    const whatsappUrl = `https://wa.me/918446498213?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
    setWhatsappClicked(true);
  };

  if (phase === 'countdown') {
    return (
      <div className="fixed inset-0 z-[100] bg-black flex flex-col items-center justify-center overflow-hidden select-none touch-none">
        <motion.div
           key={timeLeft}
           initial={{ scale: 0.5, opacity: 0 }}
           animate={{ scale: 1, opacity: 1 }}
           exit={{ scale: 2, opacity: 0 }}
           className="text-[12rem] font-bold text-white tracking-tighter"
        >
          {timeLeft}
        </motion.div>
        <p className="text-zinc-500 uppercase tracking-[0.5em] mt-8 text-sm">Initializing Protocol</p>
      </div>
    );
  }

  if (phase === 'completed') {
    return (
      <div className="fixed inset-0 z-[100] bg-black flex flex-col items-center justify-center p-8 text-center overscroll-none select-none">
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
        >
          <h2 className="text-4xl font-bold text-white mb-4 uppercase tracking-tighter">You Controlled Your Mind</h2>
          <p className="text-cyan-400 font-mono mb-12 tracking-widest uppercase">Session Synchronized Successfully</p>
          
          <div className="bg-zinc-900 border border-zinc-800 p-8 rounded-3xl mb-12">
            <span className="text-zinc-500 text-xs uppercase tracking-widest block mb-2">Duration</span>
            <span className="text-5xl font-mono font-bold text-white">{formatTime(duration)}</span>
          </div>

          <button
            onClick={onExit}
            className="px-12 py-4 bg-white text-black rounded-full font-bold uppercase tracking-widest hover:scale-105 transition-transform"
          >
            Return to Reality
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-[100] bg-black flex flex-col items-center justify-center overflow-hidden select-none touch-none overscroll-none">
      {/* Background breathing effect */}
      <motion.div
        animate={{ scale: [1, 1.1, 1], opacity: [0.3, 0.5, 0.3] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute inset-0 bg-gradient-to-t from-cyan-950/20 to-black pointer-events-none"
      />

      <div className="relative z-10 w-full max-w-lg px-8 text-center">
        <motion.div
          key={sessionTimeLeft}
          className="mb-16"
        >
          <span className="text-zinc-600 font-mono text-sm tracking-[0.5em] uppercase block mb-4">Focus Timer</span>
          <span className="text-7xl font-mono font-bold text-white tracking-tighter">
            {formatTime(sessionTimeLeft)}
          </span>
        </motion.div>

        <AnimatePresence mode="wait">
          <motion.div
            key={quoteIdx}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 1 }}
            className="mb-8"
          >
            <p className="text-2xl font-serif italic text-zinc-100 leading-relaxed">
              "{MOTIVATIONAL_QUOTES[quoteIdx]}"
            </p>
          </motion.div>
        </AnimatePresence>

        <AnimatePresence mode="wait">
          <motion.div
            key={phraseIdx}
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.6 }}
            exit={{ opacity: 0 }}
            className="h-8"
          >
            <p className="text-[10px] uppercase font-mono tracking-[0.3em] text-cyan-400">
              {BRAIN_PHRASES[phraseIdx]}
            </p>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Penalty Dialog Overlay */}
      <AnimatePresence>
        {showPenaltyDialog && (
          <div className="fixed inset-0 z-[200] flex items-center justify-center p-6 bg-black/80 backdrop-blur-xl">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-zinc-900 border border-red-900/50 p-8 rounded-[2rem] w-full max-w-sm relative overflow-hidden shadow-2xl"
            >
              <div className="absolute top-0 left-0 w-full h-1 bg-red-600" />
              <ShieldAlert className="text-red-500 mb-4 mx-auto" size={48} />
              <h3 className="text-2xl font-bold text-white mb-2 text-center uppercase tracking-tighter">Break Your Discipline?</h3>
              <p className="text-zinc-400 text-center mb-6 text-sm leading-relaxed">
                {paymentInitiated 
                  ? "Almost free! Send the payment screenshot to WhatsApp to verify and unlock."
                  : `You are about to break your focus. Pay ₹${currentPenalty} and send a screenshot to verify and exit.`
                }
              </p>

              <div className="bg-white p-4 rounded-2xl mb-6 mx-auto w-48 h-48 flex items-center justify-center relative group">
                <img 
                  src="/qr_code.png" 
                  alt="UPI QR Code" 
                  className="w-full h-full object-contain"
                  onError={(e) => {
                    (e.target as any).style.display = 'none';
                    (e.target as any).nextSibling.style.display = 'flex';
                  }}
                />
                <div className="hidden absolute inset-0 flex-col items-center justify-center text-black text-center p-2">
                   <p className="text-[10px] font-bold uppercase mb-2">Scan to Pay</p>
                   <div className="w-24 h-24 bg-zinc-100 border-2 border-dashed border-zinc-300 flex items-center justify-center mb-2">
                     <span className="text-[8px] text-zinc-400">UPLOAD QR_CODE.PNG</span>
                   </div>
                   <p className="text-[8px] font-mono break-all text-zinc-500">8446498213@fam</p>
                </div>
              </div>

              <div className="flex flex-col gap-3">
                {freeExits > 0 && isFreeExitEligible && (
                  <button
                    onClick={() => {
                      consumeFreeExit();
                      onExit();
                    }}
                    className="w-full bg-cyan-600 text-white py-4 rounded-2xl font-bold hover:bg-cyan-700 transition-colors flex flex-col items-center justify-center gap-1 shadow-[0_0_20px_rgba(34,211,238,0.3)]"
                  >
                    <span className="flex items-center gap-2">
                       <Zap size={18} />
                       USE FREE EXIT
                    </span>
                    <span className="text-[10px] uppercase tracking-widest opacity-80">{freeExits} available</span>
                  </button>
                )}
                <button
                  onClick={() => {
                    setShowPenaltyDialog(false);
                    setPaymentInitiated(false);
                    setWhatsappClicked(false);
                  }}
                  className="w-full bg-zinc-800 text-white py-4 rounded-2xl font-bold hover:bg-zinc-700 transition-colors flex items-center justify-center gap-2"
                >
                  CONTINUE SESSION
                </button>
                
                {paymentInitiated ? (
                  whatsappClicked ? (
                    <button
                      onClick={onExit}
                      className="w-full bg-cyan-500 text-white py-4 rounded-2xl font-bold hover:bg-cyan-600 transition-colors flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(34,211,238,0.5)]"
                    >
                      I HAVE SENT THE SS (DONE)
                    </button>
                  ) : (
                    <button
                      onClick={handleWhatsAppVerify}
                      className="w-full bg-green-600 text-white py-4 rounded-2xl font-bold hover:bg-green-700 transition-colors flex items-center justify-center gap-2 animate-pulse"
                    >
                      SEND SS TO WHATSAPP
                    </button>
                  )
                ) : (
                  <button
                    onClick={handlePenaltyExit}
                    className="w-full bg-red-600 text-white py-4 rounded-2xl font-bold hover:bg-red-700 transition-colors flex items-center justify-center gap-2"
                  >
                    <DollarSign size={18} />
                    PAY ₹{currentPenalty} & EXIT
                  </button>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <button
        onClick={() => setShowPenaltyDialog(true)}
        className="absolute top-6 right-6 p-2 text-zinc-800 hover:text-zinc-600"
      >
        <X size={24} />
      </button>
    </div>
  );
};
