import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FileText, Search, RotateCcw, ChevronDown,
  FileSearch, CheckCircle,
} from 'lucide-react';
import RiskGauge from './RiskGauge';
import SummaryBox from './SummaryBox';
import ClauseCard from './ClauseCard';
import SuggestionsList from './SuggestionsList';
import LoadingState from './LoadingState';
import RiskSurfaceMap from './RiskSurfaceMap';
import DocumentHighlights from './DocumentHighlights';
import { analyzeDocument, analyzeDocumentClauses } from '../utils/api';
import { SAMPLE_RENTAL_AGREEMENT, DOC_TYPES, SAMPLE_CLAUSES } from '../utils/sampleDocument';

/* ─── Empty state (right panel before analysis) ────────── */
function EmptyResultsPanel() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="flex flex-col items-center justify-center h-full min-h-[480px] text-center px-6"
    >
      <motion.div
        animate={{ y: [0, -5, 0] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
        className="mb-6"
      >
        <div className="w-16 h-16 rounded-2xl bg-blue-500/[0.07] border border-blue-500/12 flex items-center justify-center">
          <FileSearch className="text-blue-400/50" style={{ width: 28, height: 28 }} />
        </div>
      </motion.div>

      <h3 className="text-[16px] font-semibold text-slate-300 mb-2">
        Your analysis will appear here
      </h3>
      <p className="text-slate-600 text-[13px] leading-relaxed max-w-[240px]">
        Paste a document and click Analyze to see a full risk breakdown.
      </p>

      <div className="mt-8 flex flex-col gap-2.5 text-left w-full max-w-[220px]">
        {['Risk score & summary', 'Key risk flags', 'Actionable steps'].map((f, i) => (
          <motion.div
            key={f}
            initial={{ opacity: 0, x: -6 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 + i * 0.1 }}
            className="flex items-center gap-2.5 text-[12px] text-slate-600"
          >
            <CheckCircle className="text-blue-500/40 flex-shrink-0" style={{ width: 13, height: 13 }} />
            <span>{f}</span>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}

/* ─── Results panel ────────────────────────────────────── */
function ResultsPanel({ results, documentText }) {
  const { summary, risk_score, risks, suggestions, clauses: inlineClauses } = results;

  const severityOrder = { high: 0, medium: 1, low: 2 };
  const allRisks = risks
    .flatMap((r) => r.issues.map((issue) => ({ ...issue, category: r.category })))
    .sort((a, b) => (severityOrder[a.severity] ?? 1) - (severityOrder[b.severity] ?? 1))
    .slice(0, 5);

  const highCount = allRisks.filter((r) => r.severity === 'high').length;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="max-w-2xl mx-auto space-y-10 py-2"
    >
      {/* Status chip */}
      <div className="flex items-center gap-2">
        <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 flex-shrink-0" />
        <p className="text-[12px] text-slate-500">
          Analysis complete
          {highCount > 0 && (
            <span className="text-red-400/80"> · {highCount} high-risk clause{highCount !== 1 ? 's' : ''}</span>
          )}
        </p>
      </div>

      {/* Risk score — visual anchor */}
      <RiskGauge score={risk_score} />

      {/* Summary prose */}
      <SummaryBox summary={summary} />

      {/* Document highlights (collapsible, default collapsed) */}
      {inlineClauses && inlineClauses.length > 0 && documentText && (
        <DocumentHighlights
          documentText={documentText}
          clauses={inlineClauses}
        />
      )}

      {/* Key risks */}
      {allRisks.length > 0 && (
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-slate-500 mb-5">
            Key Risks
          </p>
          <div className="space-y-4">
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
        </div>
      )}

      {/* Suggestions */}
      <SuggestionsList suggestions={suggestions} />

      {/* Disclaimer */}
      <p className="text-[11px] text-slate-600 text-center pt-2 pb-4">
        LegalSetu does not provide legal advice.
      </p>
    </motion.div>
  );
}

/* ─── Main exported component ──────────────────────────── */
export default function AnalysisTool() {
  const [documentText, setDocumentText] = useState('');
  const [docType, setDocType] = useState('rental');
  const [isLoading, setIsLoading] = useState(false);
  const [results, setResults] = useState(null);
  const [clauses, setClauses] = useState(null);
  const [error, setError] = useState(null);

  const isValid = documentText.trim().length >= 50;

  const handleAnalyze = async () => {
    if (!isValid) {
      setError('Please paste a legal document with at least 50 characters.');
      return;
    }
    setIsLoading(true);
    setResults(null);
    setClauses(null);
    setError(null);
    try {
      // Fire both requests in parallel for speed
      const [data, clauseData] = await Promise.all([
        analyzeDocument(documentText, docType),
        analyzeDocumentClauses(documentText, docType).catch(() => null), // clause analysis is non-blocking
      ]);
      setResults(data);
      if (clauseData?.clauses) setClauses(clauseData.clauses);
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setDocumentText('');
    setResults(null);
    setClauses(null);
    setError(null);
  };

  const loadSample = () => {
    setDocumentText(SAMPLE_RENTAL_AGREEMENT);
    setDocType('rental');
    setResults(null);
    setClauses(SAMPLE_CLAUSES);  // pre-populate map immediately for demo
    setError(null);
  };

  return (
    <section id="analyze" className="py-20 border-t border-setu-border">
      <div className="max-w-6xl mx-auto px-6">
        {/* Section header */}
        <div className="mb-10">
          <p className="section-label mb-1.5">Document Analyzer</p>
          <h2 className="display-title text-[26px] text-white">
            Analyze a Document
          </h2>
          <p className="text-slate-500 text-sm mt-1.5">
            Paste any legal text and get instant risk insights.
          </p>
        </div>

        {/* 2-column layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">

          {/* ── LEFT: Input Panel ── */}
          <div className="glass-card p-6 flex flex-col gap-4 sticky top-20">
            {/* Document type */}
            <div>
              <label className="section-label block mb-2">Document Type</label>
              <div className="relative">
                <select
                  value={docType}
                  onChange={(e) => setDocType(e.target.value)}
                  className="w-full bg-setu-card border border-setu-border rounded-xl px-4 py-2.5 text-sm text-slate-300 appearance-none cursor-pointer focus:outline-none focus:border-blue-500/25 transition-colors"
                  id="doc-type-selector"
                >
                  {DOC_TYPES.map((t) => (
                    <option key={t.value} value={t.value}>{t.label}</option>
                  ))}
                </select>
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 pointer-events-none" />
              </div>
            </div>

            {/* Textarea */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="section-label">Document Content</label>
                {documentText.length > 0 && (
                  <span className="text-[11px] text-blue-400/60">
                    {documentText.length.toLocaleString()} chars
                  </span>
                )}
              </div>
              <textarea
                value={documentText}
                onChange={(e) => setDocumentText(e.target.value)}
                placeholder="Paste your legal document here — rental agreement, employment contract, loan terms, or terms of service..."
                className="w-full min-h-[280px] bg-setu-card/60 border border-setu-border rounded-xl p-4 text-sm text-slate-300 placeholder-slate-600 leading-relaxed font-mono transition-all duration-200"
                id="document-input"
                spellCheck={false}
              />
            </div>

            {/* Sample button */}
            <button
              onClick={loadSample}
              disabled={isLoading}
              className="btn-ghost w-full disabled:opacity-40"
              id="try-sample-button"
            >
              <FileText style={{ width: 15, height: 15 }} />
              Try Sample Document
            </button>

            {/* Error */}
            <AnimatePresence>
              {error && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="overflow-hidden"
                >
                  <div className="glass-card border border-red-500/15 p-3 flex items-start gap-2.5">
                    <div className="w-1.5 h-1.5 rounded-full bg-red-400 mt-1.5 flex-shrink-0" />
                    <p className="text-red-400/90 text-[12px] flex-1 leading-relaxed">{error}</p>
                    <button onClick={() => setError(null)} className="text-slate-600 hover:text-slate-400 text-xs flex-shrink-0">✕</button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Analyze button */}
            <motion.button
              onClick={handleAnalyze}
              disabled={isLoading || !isValid}
              whileTap={{ scale: 0.985 }}
              className="btn-primary w-full"
              id="analyze-button"
            >
              {isLoading ? (
                <>
                  <div className="w-4 h-4 border-2 border-white/20 border-t-white/80 rounded-full animate-spin" />
                  Analyzing...
                </>
              ) : (
                <>
                  <Search style={{ width: 15, height: 15 }} />
                  Analyze Document
                </>
              )}
            </motion.button>

            {/* Reset */}
            {results && (
              <motion.button
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                onClick={handleReset}
                className="w-full flex items-center justify-center gap-2 py-1.5 text-sm text-slate-600 hover:text-slate-400 transition-colors"
                id="reset-button"
              >
                <RotateCcw style={{ width: 13, height: 13 }} />
                Clear & Start Over
              </motion.button>
            )}
          </div>

          {/* ── RIGHT: Results Panel ── */}
          <div className="glass-card p-6 min-h-[480px]">
            <AnimatePresence mode="wait">
              {isLoading && <LoadingState key="loading" compact />}
              {!isLoading && !results && <EmptyResultsPanel key="empty" />}
              {!isLoading && results && (
                <ResultsPanel key="results" results={results} documentText={documentText} />
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* ── Risk Surface Map (full width, below the 2-col tool) ── */}
      <AnimatePresence>
        {clauses && clauses.length > 0 && (
          <RiskSurfaceMap key="risk-map" clauses={clauses} />
        )}
      </AnimatePresence>
    </section>
  );
}
