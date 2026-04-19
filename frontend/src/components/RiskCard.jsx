import { motion } from 'framer-motion';
import { DollarSign, Scale, ShieldAlert, AlertTriangle, CheckCircle, AlertCircle } from 'lucide-react';

const CATEGORY_CONFIG = {
  'Financial Risk': {
    icon: DollarSign,
    gradient: 'from-amber-500/20 to-orange-500/20',
    iconColor: 'text-amber-400',
    borderHover: 'hover:border-amber-500/30',
  },
  'Legal Risk': {
    icon: Scale,
    gradient: 'from-rose-500/20 to-red-500/20',
    iconColor: 'text-rose-400',
    borderHover: 'hover:border-rose-500/30',
  },
  'User Rights Risk': {
    icon: ShieldAlert,
    gradient: 'from-violet-500/20 to-purple-500/20',
    iconColor: 'text-violet-400',
    borderHover: 'hover:border-violet-500/30',
  },
};

const SEVERITY_ICONS = {
  low: CheckCircle,
  medium: AlertCircle,
  high: AlertTriangle,
};

export default function RiskCard({ category, issues, index }) {
  const config = CATEGORY_CONFIG[category] || CATEGORY_CONFIG['Legal Risk'];
  const Icon = config.icon;

  // Count severities
  const highCount = issues.filter((i) => i.severity === 'high').length;
  const mediumCount = issues.filter((i) => i.severity === 'medium').length;
  const lowCount = issues.filter((i) => i.severity === 'low').length;

  // Overall severity for the category
  const overallSeverity = highCount > 0 ? 'high' : mediumCount > 0 ? 'medium' : 'low';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.3 + index * 0.1 }}
      className={`glass-card-hover p-5 ${config.borderHover} flex flex-col`}
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div
            className={`w-10 h-10 rounded-xl bg-gradient-to-br ${config.gradient} flex items-center justify-center border border-setu-border`}
          >
            <Icon className={`w-5 h-5 ${config.iconColor}`} />
          </div>
          <div>
            <h4 className="text-sm font-semibold text-white">{category}</h4>
            <p className="text-[11px] text-slate-500">
              {issues.length} issue{issues.length !== 1 ? 's' : ''} found
            </p>
          </div>
        </div>
        <span className={`badge-${overallSeverity}`}>{overallSeverity}</span>
      </div>

      {/* Issues list */}
      <div className="space-y-3 flex-1">
        {issues.map((issue, i) => {
          const SevIcon = SEVERITY_ICONS[issue.severity] || AlertCircle;
          const sevColor =
            issue.severity === 'high'
              ? 'text-red-400'
              : issue.severity === 'medium'
              ? 'text-amber-400'
              : 'text-emerald-400';

          return (
            <div
              key={i}
              className="p-3 rounded-xl bg-setu-card/40 border border-setu-border"
            >
              <div className="flex items-start gap-2 mb-1">
                <SevIcon className={`w-3.5 h-3.5 mt-0.5 flex-shrink-0 ${sevColor}`} />
                <p className="text-xs font-medium text-slate-300">{issue.issue}</p>
              </div>
              <p className="text-[11px] text-slate-500 ml-5 leading-relaxed">
                {issue.impact}
              </p>
            </div>
          );
        })}
      </div>
    </motion.div>
  );
}
