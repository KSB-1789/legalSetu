import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, ChevronUp } from 'lucide-react';

/**
 * DocumentHighlights — collapsible section that renders the original contract
 * text split into paragraphs, with highlighted backgrounds for flagged clauses.
 * On hover over a highlighted paragraph, shows an inline tooltip below it.
 *
 * Props:
 *   documentText  — the raw document string
 *   clauses       — array of { paragraph_index, plain_english, risk_level, unusual, unusual_reason }
 */

const RISK_BG = {
  high:    'rgba(239,68,68,0.08)',
  medium:  'rgba(245,158,11,0.07)',
  low:     'rgba(234,179,8,0.06)',
  neutral: 'transparent',
};

const RISK_BORDER = {
  high:   '#ef4444',
  medium: '#f59e0b',
  low:    '#eab308',
  neutral: 'transparent',
};

export default function DocumentHighlights({ documentText, clauses }) {
  const [open, setOpen] = useState(false);
  const [hoveredIdx, setHoveredIdx] = useState(null);

  if (!documentText || !clauses || clauses.length === 0) return null;

  // Split document into paragraphs on blank lines
  const paragraphs = documentText
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean);

  // Build a map: paragraph_index → clause info
  const clauseByPara = {};
  clauses.forEach((c) => {
    if (typeof c.paragraph_index === 'number') {
      clauseByPara[c.paragraph_index] = c;
    }
  });

  return (
    <div>
      {/* Toggle button */}
      <button
        onClick={() => setOpen((v) => !v)}
        className="flex items-center gap-2 text-[12px] text-slate-500 hover:text-slate-300 transition-colors py-1"
        id="doc-highlights-toggle"
      >
        {open ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
        {open ? 'Hide document highlights' : 'Show document highlights'}
      </button>

      {/* Collapsible content */}
      <AnimatePresence>
        {open && (
          <motion.div
            key="highlights-body"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden"
          >
            <div className="mt-4 space-y-1">
              {paragraphs.map((para, idx) => {
                const clause = clauseByPara[idx];
                const isHighlighted = !!clause && clause.risk_level !== 'neutral';
                const bg = clause ? RISK_BG[clause.risk_level] ?? 'transparent' : 'transparent';
                const borderColor = clause ? RISK_BORDER[clause.risk_level] ?? 'transparent' : 'transparent';
                const isHovered = hoveredIdx === idx;

                return (
                  <div key={idx}>
                    <div
                      onMouseEnter={() => clause && setHoveredIdx(idx)}
                      onMouseLeave={() => setHoveredIdx(null)}
                      style={{
                        background: isHovered && clause ? (RISK_BG[clause.risk_level] ?? 'transparent') : bg,
                        borderLeft: isHighlighted ? `3px solid ${borderColor}` : '3px solid transparent',
                        borderRadius: 4,
                        padding: '8px 12px',
                        cursor: clause ? 'default' : 'text',
                        transition: 'background 0.12s',
                      }}
                    >
                      <p className="text-[13px] text-slate-400 leading-relaxed whitespace-pre-wrap">
                        {para}
                      </p>
                    </div>

                    {/* Inline tooltip — shown below on hover */}
                    <AnimatePresence>
                      {isHovered && clause && (
                        <motion.div
                          key={`tooltip-${idx}`}
                          initial={{ opacity: 0, y: -4 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -4 }}
                          transition={{ duration: 0.15 }}
                          className="mx-3 mb-1"
                        >
                          <div
                            className="rounded-lg p-3 space-y-1.5"
                            style={{
                              background: 'rgba(13,22,40,0.95)',
                              border: `1px solid ${borderColor}40`,
                            }}
                          >
                            {clause.unusual && (
                              <p className="text-[10px] font-semibold text-amber-400 uppercase tracking-wider">
                                ⚠ Unusual clause
                              </p>
                            )}
                            <p className="text-[12px] text-slate-200 leading-relaxed">
                              {clause.plain_english}
                            </p>
                            {clause.unusual && clause.unusual_reason && (
                              <p className="text-[11px] text-slate-500 leading-relaxed">
                                {clause.unusual_reason}
                              </p>
                            )}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
