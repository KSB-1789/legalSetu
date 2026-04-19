import { motion } from 'framer-motion';
import { ShieldCheck } from 'lucide-react';

const STEPS = [
  'Reading document structure',
  'Identifying contractual clauses',
  'Evaluating risk exposure',
  'Generating recommendations',
];

export default function LoadingState({ compact = false }) {
  if (compact) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="flex flex-col items-center justify-center min-h-[480px] gap-8"
      >
        {/* Icon with pulse */}
        <div className="relative flex items-center justify-center">
          <div className="absolute w-24 h-24 rounded-full border border-blue-500/10 pulse-ring" />
          <div className="absolute w-16 h-16 rounded-full border border-blue-500/10 pulse-ring" style={{ animationDelay: '0.5s' }} />
          <motion.div
            animate={{ scale: [1, 1.04, 1] }}
            transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
            className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-600/20 to-teal-500/15 flex items-center justify-center border border-blue-500/18 relative z-10"
          >
            <ShieldCheck className="text-blue-400/80" style={{ width: 24, height: 24 }} />
          </motion.div>
        </div>

        {/* Text */}
        <div className="text-center">
          <motion.p
            animate={{ opacity: [1, 0.5, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="text-[15px] font-semibold text-white mb-1"
            style={{ fontFamily: 'Outfit, Inter, sans-serif' }}
          >
            Analyzing document...
          </motion.p>
          <p className="text-[12px] text-slate-600">This usually takes a few seconds</p>
        </div>

        {/* Step dots */}
        <div className="space-y-2 w-52">
          {STEPS.map((step, i) => (
            <motion.div
              key={step}
              initial={{ opacity: 0, x: -6 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 + i * 0.25 }}
              className="flex items-center gap-2.5"
            >
              <motion.div
                animate={{ opacity: [0.25, 1, 0.25] }}
                transition={{ duration: 1.8, repeat: Infinity, delay: i * 0.45 }}
                className="w-1.5 h-1.5 rounded-full bg-blue-400 flex-shrink-0"
              />
              <span className="text-[12px] text-slate-500">{step}</span>
            </motion.div>
          ))}
        </div>

        {/* Skeleton */}
        <div className="w-full space-y-2.5">
          {[0.8, 0.55, 0.7].map((w, i) => (
            <div key={i} className="glass-card p-4 shimmer">
              <div className="h-2 rounded-full bg-setu-card mb-2.5" style={{ width: `${w * 100}%` }} />
              <div className="h-2 rounded-full bg-setu-card w-1/2" />
            </div>
          ))}
        </div>
      </motion.div>
    );
  }

  // Full-page loading (legacy, kept for compatibility)
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="flex flex-col items-center justify-center min-h-[80vh] gap-8"
    >
      <div className="relative flex items-center justify-center">
        <div className="absolute w-32 h-32 rounded-full border border-blue-500/10 pulse-ring" />
        <div className="absolute w-24 h-24 rounded-full border border-blue-500/12 pulse-ring" style={{ animationDelay: '0.5s' }} />
        <motion.div
          animate={{ scale: [1, 1.04, 1] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
          className="w-[72px] h-[72px] rounded-2xl bg-gradient-to-br from-blue-600/20 to-teal-500/15 flex items-center justify-center border border-blue-500/18 relative z-10"
        >
          <ShieldCheck className="text-blue-400/80" style={{ width: 32, height: 32 }} />
        </motion.div>
      </div>
      <div className="text-center">
        <motion.h3
          animate={{ opacity: [1, 0.55, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="text-lg font-semibold text-white mb-1.5"
          style={{ fontFamily: 'Outfit, Inter, sans-serif' }}
        >
          Analyzing document...
        </motion.h3>
        <p className="text-sm text-slate-500">This usually takes a few seconds</p>
      </div>
    </motion.div>
  );
}
