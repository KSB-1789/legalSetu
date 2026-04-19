import { motion } from 'framer-motion';
import { FileSearch, CheckCircle } from 'lucide-react';

const FEATURES = [
  'Plain-language summary in seconds',
  'Risk score with visual indicator',
  'Actionable recommendations',
];

export default function EmptyState() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="flex items-center justify-center min-h-[80vh]"
    >
      <div className="text-center max-w-sm px-4">
        {/* Floating icon */}
        <motion.div
          animate={{ y: [0, -6, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
          className="mb-8 inline-flex"
        >
          <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-blue-600/12 to-teal-500/10 flex items-center justify-center border border-blue-500/12">
            <FileSearch className="w-9 h-9 text-blue-400/60" />
          </div>
        </motion.div>

        <h2 className="font-display text-[22px] font-bold text-white mb-2 tracking-tight" style={{ fontFamily: 'Outfit, Inter, sans-serif' }}>
          Understand Any Contract
        </h2>
        <p className="text-slate-500 text-sm leading-relaxed mb-8">
          Paste a legal document on the left to get a structured risk breakdown and plain-language insights.
        </p>

        {/* Feature checks */}
        <div className="flex flex-col items-center gap-2.5 text-left">
          {FEATURES.map((feature, i) => (
            <motion.div
              key={feature}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 + i * 0.1 }}
              className="flex items-center gap-2.5 text-sm text-slate-500"
            >
              <CheckCircle className="w-4 h-4 text-blue-500/50 flex-shrink-0" />
              <span>{feature}</span>
            </motion.div>
          ))}
        </div>

        {/* Arrow hint */}
        <motion.div
          animate={{ x: [-2, 2, -2] }}
          transition={{ duration: 2.5, repeat: Infinity }}
          className="mt-10 text-slate-600 text-xs"
        >
          ← Paste a document or click "Try Sample Document"
        </motion.div>
      </div>
    </motion.div>
  );
}
