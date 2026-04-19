import { motion } from 'framer-motion';

/**
 * SuggestionsList — clean numbered list, no card wrapper, generous spacing.
 */
export default function SuggestionsList({ suggestions }) {
  if (!suggestions || suggestions.length === 0) return null;

  const visible = suggestions.slice(0, 4);

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.3 }}
    >
      <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-slate-500 mb-4">
        Recommended Actions
      </p>
      <ol className="space-y-3">
        {visible.map((suggestion, i) => (
          <motion.li
            key={i}
            initial={{ opacity: 0, x: -5 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.35 + i * 0.07 }}
            className="flex items-start gap-3"
          >
            <span className="flex-shrink-0 text-[11px] font-bold text-slate-600 w-5 mt-0.5 tabular-nums">
              {i + 1}.
            </span>
            <p className="text-[13px] text-slate-300 leading-relaxed">
              {suggestion}
            </p>
          </motion.li>
        ))}
      </ol>
    </motion.div>
  );
}
