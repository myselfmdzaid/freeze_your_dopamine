
import { motion } from 'motion/react';
import { Send, MessageSquare, User, Mail, Star, Lightbulb, ShieldAlert, CheckCircle2 } from 'lucide-react';
import { useState } from 'react';

export const Feedback = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [rating, setRating] = useState(5);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);

    const formData = new FormData(e.currentTarget);
    formData.append("access_key", "18ba1402-b2b2-4808-b514-14be33186b3f");
    formData.append("rating", rating.toString());

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData
      });

      const data = await response.json();

      if (data.success) {
        setSubmitted(true);
      } else {
        alert("Something went wrong. Please try again.");
      }
    } catch (error) {
      alert("Error submitting form.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <motion.div
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="w-20 h-20 bg-green-500/20 text-green-500 rounded-full flex items-center justify-center mb-6"
        >
          <CheckCircle2 size={40} />
        </motion.div>
        <h2 className="text-2xl font-bold text-white mb-2 uppercase tracking-tighter">Transmission Received</h2>
        <p className="text-slate-500 max-w-xs">Your intel has been added to our records. Thank you for strengthening the protocol.</p>
        <button 
          onClick={() => setSubmitted(false)}
          className="mt-8 px-6 py-3 bg-slate-900 border border-slate-800 rounded-2xl text-cyan-400 font-mono text-[10px] uppercase tracking-widest hover:bg-slate-800 transition-colors"
        >
          Send Another Update
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-8 pb-24">
      <div className="pt-4">
        <h2 className="text-4xl font-black text-white uppercase tracking-tighter flex items-center gap-3">
          <MessageSquare className="text-cyan-500" size={32} />
          Suggestions
        </h2>
        <p className="text-slate-500 font-mono text-[10px] uppercase tracking-widest mt-1">Help us upgrade the protocol</p>
      </div>

      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="bg-[#0f172a]/80 backdrop-blur-xl border border-slate-800/50 rounded-[40px] p-6 sm:p-10 shadow-2xl"
      >
        <form onSubmit={handleSubmit} className="space-y-8">
          {/* User Info Section */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="space-y-3">
              <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest flex items-center gap-2 px-1">
                <User size={12} className="text-indigo-400" /> Name
              </label>
              <input
                type="text"
                name="name"
                required
                placeholder="Your handle"
                className="w-full bg-[#020617] border border-slate-800/50 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-cyan-500/50 transition-all placeholder:text-slate-700 font-medium"
              />
            </div>

            <div className="space-y-3">
              <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest flex items-center gap-2 px-1">
                <Mail size={12} className="text-indigo-400" /> Email
              </label>
              <input
                type="email"
                name="email"
                required
                placeholder="your@email.com"
                className="w-full bg-[#020617] border border-slate-800/50 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-cyan-500/50 transition-all placeholder:text-slate-700 font-medium"
              />
            </div>
          </div>

          {/* Rating Section */}
          <div className="space-y-4">
            <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest flex items-center gap-2 px-1">
              <Star size={12} className="text-yellow-500" /> System Rating
            </label>
            <div className="flex gap-4">
              {[1, 2, 3, 4, 5].map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setRating(s)}
                  className={`transition-all ${s <= rating ? 'text-yellow-500 scale-110' : 'text-slate-800 hover:text-slate-700'}`}
                >
                  <Star fill={s <= rating ? 'currentColor' : 'transparent'} size={28} />
                </button>
              ))}
            </div>
          </div>

          {/* New Fields */}
          <div className="space-y-3">
            <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest flex items-center gap-2 px-1">
              <ShieldAlert size={12} className="text-red-400" /> Biggest Challenge
            </label>
            <input
              type="text"
              name="challenge"
              placeholder="What makes you want to quit focus?"
              className="w-full bg-[#020617] border border-slate-800/50 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-cyan-500/50 transition-all placeholder:text-slate-700 font-medium"
            />
          </div>

          <div className="space-y-3">
            <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest flex items-center gap-2 px-1">
              <Lightbulb size={12} className="text-green-400" /> Suggest Me Box
            </label>
            <textarea
              name="suggestion"
              placeholder="Suggest a feature or improvement..."
              rows={3}
              className="w-full bg-[#020617] border border-slate-800/50 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-cyan-500/50 transition-all placeholder:text-slate-700 font-medium resize-none"
            />
          </div>

          <div className="space-y-3">
            <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest flex items-center gap-2 px-1">
              <MessageSquare size={12} className="text-cyan-400" /> Extra Intel
            </label>
            <textarea
              name="message"
              required
              placeholder="Any other thoughts?"
              rows={4}
              className="w-full bg-[#020617] border border-slate-800/50 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-cyan-500/50 transition-all placeholder:text-slate-700 font-medium resize-none"
            />
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-white text-black font-black py-6 rounded-[28px] hover:bg-slate-100 transition-all active:scale-95 shadow-xl flex items-center justify-center gap-3 disabled:opacity-50"
          >
            {isSubmitting ? (
              <div className="w-6 h-6 border-3 border-black border-t-transparent rounded-full animate-spin" />
            ) : (
              <>
                <Send size={22} />
                <span className="tracking-tighter text-lg uppercase">Submit Feedback</span>
              </>
            )}
          </button>
        </form>
      </motion.div>
      
      <div className="bg-slate-900/40 border border-slate-800/50 p-6 rounded-[32px] flex items-start gap-4">
        <div className="p-3 bg-cyan-500/10 rounded-2xl text-cyan-500 flex-shrink-0">
          <Lightbulb size={24} />
        </div>
        <div>
          <p className="text-[10px] text-cyan-400 font-bold uppercase tracking-widest mb-1">Developer Note</p>
          <p className="text-xs text-slate-400 leading-relaxed">
            The Freeze Protocol is constantly evolving based on user feedback. Your suggests directly impact future patches and reinforcements.
          </p>
        </div>
      </div>
    </div>
  );
};

