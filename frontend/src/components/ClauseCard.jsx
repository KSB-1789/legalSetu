import { motion } from 'framer-motion';

const SEVERITY_COLORS = {
  high:   { bar: '#ef4444', pill: 'bg-red-500/10 text-red-400 border border-red-500/20' },
  medium: { bar: '#f59e0b', pill: 'bg-amber-500/10 text-amber-400 border border-amber-500/20' },
  low:    { bar: '#eab308', pill: 'bg-yellow-500/10 text-yellow-400 border border-yellow-500/20' },
};

const CATEGORY_LABELS = {
  'Financial Risk':   'Financial',
  'Legal Risk':       'Legal',
  'User Rights Risk': 'User Rights',
};

export default function ClauseCard({ clause, issue, severity, impact, category, index }) {
  const colors = SEVERITY_COLORS[severity] || SEVERITY_COLORS.medium;
  const categoryLabel = CATEGORY_LABELS[category] || category;

  return (
    <motion.div
      initial={{ opacity: 0, y: 5 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25, delay: 0.06 + index * 0.05 }}
      id={`risk-item-${index}`}
      className="flex items-stretch"
      style={{ borderLeft: `3px solid ${colors.bar}` }}
    >
      <div className="flex-1 px-4 py-3">
        {/* Title row */}
        <div className="flex items-start justify-between gap-3 mb-1">
          <p className="text-[13px] font-medium text-slate-200 leading-snug flex-1">
            {issue}
          </p>
          <span
            className={`flex-shrink-0 text-[10px] font-semibold px-2 py-0.5 rounded-full ${colors.pill}`}
          >
            {categoryLabel}
          </span>
        </div>

        {/* Plain-English explanation */}
        {impact && (
          <p className="text-[12px] text-slate-500 leading-relaxed">
            {impact}
          </p>
        )}
      </div>
    </motion.div>
  );
}
