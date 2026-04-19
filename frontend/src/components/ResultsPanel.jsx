import { motion } from 'framer-motion';
import { CheckCircle2, AlertTriangle } from 'lucide-react';
import SummaryBox from './SummaryBox';
import RiskGauge from './RiskGauge';
import ClauseCard from './ClauseCard';
import SuggestionsList from './SuggestionsList';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const sectionVariants = {
  hidden: { opacity: 0, y: 12 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
};

export default function ResultsPanel({ results }) {
  const { summary, risk_score, risks, suggestions } = results;

  // Flatten all issues, sort by severity, cap at 5
  const severityOrder = { high: 0, medium: 1, low: 2 };
  const allRisks = risks
    .flatMap((risk) =>
      risk.issues.map((issue) => ({
        ...issue,
        category: risk.category,
      }))
    )
    .sort((a, b) => (severityOrder[a.severity] ?? 1) - (severityOrder[b.severity] ?? 1))
    .slice(0, 5);

  const highCount = allRisks.filter((r) => r.severity === 'high').length;
  const midCount = allRisks.filter((r) => r.severity === 'medium').length;

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      exit={{ opacity: 0 }}
      className="space-y-5"
    >
      {/* ── Status Header ── */}
      <motion.div
        variants={sectionVariants}
        className="flex items-center gap-3 py-1"
      >
        <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
        <div>
          <h2 className="text-base font-semibold text-white leading-none">
            Analysis Complete
          </h2>
          <p className="text-[12px] text-slate-500 mt-0.5">
            {allRisks.length} clause{allRisks.length !== 1 ? 's' : ''} flagged
            {highCount > 0 && ` · ${highCount} high risk`}
            {midCount > 0 && ` · ${midCount} medium risk`}
          </p>
        </div>
      </motion.div>

      {/* ── Section 1: Summary + Risk Score ── */}
      <motion.div variants={sectionVariants} className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2">
          <SummaryBox summary={summary} />
        </div>
        <div>
          <RiskGauge score={risk_score} />
        </div>
      </motion.div>

      {/* ── Section 2: Top Risks ── */}
      <motion.div variants={sectionVariants}>
        <div className="flex items-center gap-2 mb-3">
          <AlertTriangle className="w-3.5 h-3.5 text-amber-400" />
          <h3 className="text-[13px] font-semibold text-slate-300">
            Key Risks
          </h3>
          <div className="section-divider flex-1 ml-2" />
          <span className="text-[11px] text-slate-600">
            Top {allRisks.length}
          </span>
        </div>
        <div className="space-y-2">
          {allRisks.map((risk, i) => (
            <ClauseCard
              key={i}
              clause={risk.clause}
              issue={risk.issue}
              severity={risk.severity}
              impact={risk.impact}
              category={risk.category}
              index={i}
            />
          ))}
        </div>
      </motion.div>

      {/* ── Section 3: Recommendations ── */}
      <motion.div variants={sectionVariants}>
        <SuggestionsList suggestions={suggestions} />
      </motion.div>

      {/* ── Disclaimer ── */}
      <motion.p
        variants={sectionVariants}
        className="text-[11px] text-slate-600 text-center pt-1 pb-8"
      >
        LegalSetu does not provide legal advice. It helps users understand risks and make informed decisions.
      </motion.p>
    </motion.div>
  );
}
