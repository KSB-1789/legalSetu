import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  AlertTriangle,
  ShieldAlert,
  Info,
  CheckCircle,
  ChevronDown,
  ChevronUp,
  Download,
  ArrowUpDown,
  AlertCircle,
} from 'lucide-react';

/* ─── Constants ─────────────────────────────────────────────────────────── */

const RISK_CONFIG = {
  high: {
    color: '#ef4444',
    bg: 'rgba(239,68,68,0.06)',
    border: 'rgba(239,68,68,0.18)',
    activeBg: 'rgba(239,68,68,0.10)',
    badge: 'bg-red-500/10 text-red-400 border border-red-500/20',
    label: 'High',
    icon: AlertTriangle,
  },
  medium: {
    color: '#f59e0b',
    bg: 'rgba(245,158,11,0.06)',
    border: 'rgba(245,158,11,0.18)',
    activeBg: 'rgba(245,158,11,0.10)',
    badge: 'bg-amber-500/10 text-amber-400 border border-amber-500/20',
    label: 'Medium',
    icon: AlertCircle,
  },
  low: {
    color: '#eab308',
    bg: 'rgba(234,179,8,0.06)',
    border: 'rgba(234,179,8,0.18)',
    activeBg: 'rgba(234,179,8,0.10)',
    badge: 'bg-yellow-500/10 text-yellow-400 border border-yellow-500/20',
    label: 'Low',
    icon: Info,
  },
  neutral: {
    color: '#9ca3af',
    bg: 'rgba(156,163,175,0.05)',
    border: 'rgba(156,163,175,0.15)',
    activeBg: 'rgba(156,163,175,0.08)',
    badge: 'bg-gray-500/10 text-gray-400 border border-gray-500/20',
    label: 'Neutral',
    icon: CheckCircle,
  },
};

/* ─── Risk Badge ────────────────────────────────────────────────────────── */
function RiskBadge({ level, score }) {
  const cfg = RISK_CONFIG[level] || RISK_CONFIG.neutral;
  return (
    <span
      className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold ${cfg.badge}`}
    >
      {cfg.label}
      {score !== undefined && (
        <span className="opacity-70 font-normal">{score}/10</span>
      )}
    </span>
  );
}

/* ─── Unusual Flag Badge ─────────────────────────────────────────────────── */
function UnusualBadge() {
  return (
    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-purple-500/10 text-purple-400 border border-purple-500/20">
      <AlertTriangle className="w-2.5 h-2.5" />
      Unusual clause
    </span>
  );
}

/* ─── Clause Card (Left Pane) ───────────────────────────────────────────── */
function ClauseDocCard({ clause, isActive, onSelect, index }) {
  const cfg = RISK_CONFIG[clause.risk_level] || RISK_CONFIG.neutral;
  const [expanded, setExpanded] = useState(false);
  const Icon = cfg.icon;

  return (
    <motion.div
      id={`clause-doc-${clause.id}`}
      initial={{ opacity: 0, x: -16 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.35, delay: index * 0.07, ease: 'easeOut' }}
      onClick={() => onSelect(clause.id)}
      className="rounded-lg border cursor-pointer transition-all duration-200 overflow-hidden mb-3 group"
      style={{
        borderColor: isActive ? cfg.color : cfg.border,
        background: isActive ? cfg.activeBg : cfg.bg,
        borderLeftWidth: isActive ? '3px' : '1px',
      }}
    >
      {/* Header row */}
      <div className="flex items-start gap-3 p-4">
        {/* Left accent stripe (when not active, show as thin bg bar via padding) */}
        <div className="flex-shrink-0 mt-0.5">
          <Icon
            className="w-4 h-4"
            style={{ color: cfg.color }}
          />
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2 mb-1.5 flex-wrap">
            <h4 className="text-[13px] font-semibold text-slate-200 leading-snug">
              {clause.title}
            </h4>
            <div className="flex items-center gap-1.5 flex-shrink-0 flex-wrap">
              {clause.unusual_flag && <UnusualBadge />}
              <RiskBadge level={clause.risk_level} score={clause.risk_score} />
            </div>
          </div>

          {/* Original text excerpt */}
          <p
            className="text-[11px] text-slate-500 italic leading-relaxed border-l-2 pl-2.5 mb-2"
            style={{ borderColor: `${cfg.color}40` }}
          >
            "{clause.original_text.length > 110
              ? clause.original_text.slice(0, 110) + '…'
              : clause.original_text}"
          </p>

          {/* Plain English — always visible */}
          <p className="text-[12px] text-slate-300 leading-relaxed">
            {clause.plain_english}
          </p>
        </div>

        <button
          onClick={(e) => { e.stopPropagation(); setExpanded((v) => !v); }}
          className="flex-shrink-0 text-slate-600 hover:text-slate-400 transition-colors mt-0.5"
          aria-label={expanded ? 'Collapse' : 'Expand'}
        >
          {expanded ? (
            <ChevronUp className="w-3.5 h-3.5" />
          ) : (
            <ChevronDown className="w-3.5 h-3.5" />
          )}
        </button>
      </div>

      {/* Expanded details */}
      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="overflow-hidden"
          >
            <div
              className="px-4 pb-4 space-y-2.5 border-t"
              style={{ borderColor: `${cfg.color}20` }}
            >
              {clause.unusual_flag && clause.unusual_reason && (
                <div className="pt-3">
                  <p className="text-[10px] font-semibold uppercase tracking-widest text-purple-400/70 mb-1">
                    Why it's unusual
                  </p>
                  <p className="text-[12px] text-slate-400 leading-relaxed">
                    {clause.unusual_reason}
                  </p>
                </div>
              )}

              {clause.user_impact && (
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-widest text-slate-500 mb-1">
                    Your Impact
                  </p>
                  <p className="text-[12px] text-slate-400 leading-relaxed">
                    {clause.user_impact}
                  </p>
                </div>
              )}

              {clause.negotiation_tip && (
                <div
                  className="rounded-lg p-3"
                  style={{ background: 'rgba(59,130,246,0.06)', border: '1px solid rgba(59,130,246,0.12)' }}
                >
                  <p className="text-[10px] font-semibold uppercase tracking-widest text-blue-400/70 mb-1">
                    💡 Negotiation Tip
                  </p>
                  <p className="text-[12px] text-blue-300/80 leading-relaxed">
                    {clause.negotiation_tip}
                  </p>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

/* ─── Risk Distribution Heatmap ────────────────────────────────────────── */
function RiskHeatmap({ clauses }) {
  const counts = { high: 0, medium: 0, low: 0, neutral: 0 };
  clauses.forEach((c) => {
    const lvl = c.risk_level in counts ? c.risk_level : 'neutral';
    counts[lvl]++;
  });
  const total = clauses.length || 1;

  return (
    <div>
      <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-slate-500 mb-2">
        Risk Distribution
      </p>
      {/* Bar */}
      <div className="flex rounded-full overflow-hidden h-3 mb-2.5 gap-px">
        {['high', 'medium', 'low', 'neutral'].map((lvl) => {
          const pct = (counts[lvl] / total) * 100;
          if (pct === 0) return null;
          return (
            <motion.div
              key={lvl}
              initial={{ scaleX: 0, transformOrigin: 'left' }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="h-full"
              style={{
                width: `${pct}%`,
                backgroundColor: RISK_CONFIG[lvl].color,
                opacity: 0.85,
              }}
              title={`${lvl}: ${counts[lvl]}`}
            />
          );
        })}
      </div>
      {/* Legend */}
      <div className="flex flex-wrap gap-x-3 gap-y-1">
        {Object.entries(counts).map(([lvl, n]) => n > 0 && (
          <span key={lvl} className="flex items-center gap-1 text-[11px] text-slate-500">
            <span
              className="w-2 h-2 rounded-full flex-shrink-0"
              style={{ backgroundColor: RISK_CONFIG[lvl].color }}
            />
            <span style={{ color: RISK_CONFIG[lvl].color }}>{n} {RISK_CONFIG[lvl].label.toLowerCase()}</span>
          </span>
        ))}
      </div>
    </div>
  );
}

/* ─── Right Pane: Risk Summary Panel ──────────────────────────────────── */
function RiskSummaryPanel({ clauses, activeId, onSelect }) {
  const sorted = [...clauses].sort((a, b) => b.risk_score - a.risk_score);
  const actionable = sorted.filter((c) => c.risk_level === 'high' || c.risk_level === 'medium');

  return (
    <div className="flex flex-col gap-5">
      {/* Heatmap */}
      <div
        className="rounded-xl p-4"
        style={{
          background: 'linear-gradient(150deg, rgba(23,33,64,0.9) 0%, rgba(13,22,40,0.95) 100%)',
          border: '1px solid rgba(148,163,184,0.08)',
        }}
      >
        <RiskHeatmap clauses={clauses} />
      </div>

      {/* Ranked clause list */}
      <div>
        <div className="flex items-center gap-2 mb-3">
          <ArrowUpDown className="w-3.5 h-3.5 text-slate-500" />
          <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-slate-500">
            Clauses by Risk Score
          </p>
        </div>
        <div className="space-y-1.5">
          {sorted.map((clause, i) => {
            const cfg = RISK_CONFIG[clause.risk_level] || RISK_CONFIG.neutral;
            const isActive = activeId === clause.id;
            return (
              <motion.button
                key={clause.id}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                onClick={() => onSelect(clause.id)}
                className="w-full text-left rounded-lg px-3 py-2.5 transition-all duration-150 group"
                style={{
                  background: isActive ? cfg.activeBg : 'transparent',
                  border: `1px solid ${isActive ? cfg.border : 'transparent'}`,
                }}
                id={`clause-list-${clause.id}`}
              >
                <div className="flex items-center justify-between gap-2 mb-0.5">
                  <span className="text-[12px] font-medium text-slate-300 group-hover:text-white transition-colors truncate">
                    {clause.title}
                  </span>
                  <RiskBadge level={clause.risk_level} score={clause.risk_score} />
                </div>
                <p className="text-[11px] text-slate-600 leading-relaxed truncate">
                  {clause.plain_english.slice(0, 70)}
                  {clause.plain_english.length > 70 ? '…' : ''}
                </p>
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Negotiation Checklist */}
      {actionable.length > 0 && (
        <div>
          <div className="flex items-center gap-2 mb-3">
            <ShieldAlert className="w-3.5 h-3.5 text-blue-400/60" />
            <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-slate-500">
              Negotiation Checklist
            </p>
          </div>
          <div
            className="rounded-xl p-4 space-y-3"
            style={{
              background: 'rgba(59,130,246,0.04)',
              border: '1px solid rgba(59,130,246,0.10)',
            }}
          >
            {actionable.map((clause, i) => (
              <motion.div
                key={clause.id}
                initial={{ opacity: 0, x: 8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 + i * 0.07 }}
                className="flex items-start gap-2.5"
              >
                <div
                  className="w-4 h-4 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 text-[9px] font-bold"
                  style={{
                    background: `${RISK_CONFIG[clause.risk_level]?.color}18`,
                    color: RISK_CONFIG[clause.risk_level]?.color,
                    border: `1px solid ${RISK_CONFIG[clause.risk_level]?.color}30`,
                  }}
                >
                  {i + 1}
                </div>
                <div>
                  <p className="text-[11px] font-medium text-slate-400 mb-0.5">{clause.title}</p>
                  <p className="text-[11px] text-slate-600 leading-relaxed">{clause.negotiation_tip}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

/* ─── Main Component ────────────────────────────────────────────────────── */
export default function RiskSurfaceMap({ clauses }) {
  const [activeId, setActiveId] = useState(null);
  const [mobileTab, setMobileTab] = useState('document');
  const cardRefs = useRef({});

  const handleSelect = (id) => {
    setActiveId(id);
    // Scroll the clause card into view (left pane)
    const el = document.getElementById(`clause-doc-${id}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  };

  if (!clauses || clauses.length === 0) return null;

  const highCount = clauses.filter((c) => c.risk_level === 'high').length;
  const medCount = clauses.filter((c) => c.risk_level === 'medium').length;
  const lowCount = clauses.filter((c) => c.risk_level === 'low').length;
  const neutralCount = clauses.filter((c) => c.risk_level === 'neutral').length;

  const clauseSummaryParts = [
    highCount > 0 && `${highCount} high-risk`,
    medCount > 0 && `${medCount} medium`,
    lowCount > 0 && `${lowCount} low`,
    neutralCount > 0 && `${neutralCount} neutral`,
  ].filter(Boolean);

  return (
    <motion.section
      id="risk-surface-map"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="py-20 border-t border-setu-border"
    >
      <div className="max-w-6xl mx-auto px-6">
        {/* Section header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="section-label mb-1.5">Visual Analysis</p>
            <h2 className="display-title text-[26px] text-white">
              Clause Risk Surface Map
            </h2>
            {clauseSummaryParts.length > 0 && (
              <p className="text-[13px] text-slate-500 mt-1.5">
                {clauseSummaryParts.join(' · ')} clauses found
              </p>
            )}
          </div>

          {/* Export PDF button */}
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-[13px] font-medium text-slate-300 transition-all duration-200 flex-shrink-0"
            style={{
              background: 'rgba(148,163,184,0.06)',
              border: '1px solid rgba(148,163,184,0.12)',
            }}
            id="export-report-button"
          >
            <Download className="w-3.5 h-3.5" />
            Export Report
          </motion.button>
        </div>

        {/* Mobile tab switcher */}
        <div className="flex lg:hidden rounded-xl overflow-hidden mb-5 border border-setu-border">
          {['document', 'summary'].map((tab) => (
            <button
              key={tab}
              onClick={() => setMobileTab(tab)}
              className="flex-1 py-2.5 text-[13px] font-medium transition-all duration-200"
              style={{
                background: mobileTab === tab
                  ? 'rgba(59,130,246,0.12)'
                  : 'transparent',
                color: mobileTab === tab ? '#93c5fd' : '#64748b',
                borderBottom: mobileTab === tab ? '2px solid #3b82f6' : '2px solid transparent',
              }}
            >
              {tab === 'document' ? 'Document View' : 'Risk Summary'}
            </button>
          ))}
        </div>

        {/* Two-pane layout */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-6 items-start">

          {/* ── LEFT: Annotated Document View ── */}
          <div
            className={`${mobileTab === 'summary' ? 'hidden lg:block' : 'block'}`}
          >
            <div
              className="rounded-2xl p-5 lg:p-6 max-h-[760px] overflow-y-auto"
              style={{
                background: 'linear-gradient(150deg, rgba(23,33,64,0.9) 0%, rgba(13,22,40,0.95) 100%)',
                border: '1px solid rgba(148,163,184,0.08)',
              }}
            >
              <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-slate-500 mb-4">
                Annotated Clauses
              </p>
              {clauses.map((clause, i) => (
                <ClauseDocCard
                  key={clause.id}
                  clause={clause}
                  isActive={activeId === clause.id}
                  onSelect={handleSelect}
                  index={i}
                  ref={(el) => { cardRefs.current[clause.id] = el; }}
                />
              ))}
            </div>
          </div>

          {/* ── RIGHT: Risk Summary Panel ── */}
          <div
            className={`${mobileTab === 'document' ? 'hidden lg:block' : 'block'} lg:sticky lg:top-20`}
          >
            <div
              className="rounded-2xl p-5 lg:p-6 max-h-[760px] overflow-y-auto"
              style={{
                background: 'linear-gradient(150deg, rgba(23,33,64,0.9) 0%, rgba(13,22,40,0.95) 100%)',
                border: '1px solid rgba(148,163,184,0.08)',
              }}
            >
              <RiskSummaryPanel
                clauses={clauses}
                activeId={activeId}
                onSelect={handleSelect}
              />
            </div>
          </div>

        </div>
      </div>
    </motion.section>
  );
}
