import { motion } from 'framer-motion';

/**
 * SummaryBox — clean prose summary. No bullet list, no card wrapper.
 * Reads like something a knowledgeable friend wrote.
 */
export default function SummaryBox({ summary }) {
  if (!summary) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-slate-500 mb-3">
        Summary
      </p>
      <p
        className="text-[15px] text-slate-300 leading-[1.75]"
        style={{ maxWidth: '65ch' }}
      >
        {summary}
      </p>
    </motion.div>
  );
}
