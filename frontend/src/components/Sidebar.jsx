import { motion } from 'framer-motion';
import { ShieldCheck, FileText, RotateCcw, Search, ChevronDown } from 'lucide-react';
import { SAMPLE_RENTAL_AGREEMENT, DOC_TYPES } from '../utils/sampleDocument';

export default function Sidebar({
  documentText,
  setDocumentText,
  docType,
  setDocType,
  onAnalyze,
  onReset,
  isLoading,
  hasResults,
}) {
  const loadSample = () => {
    setDocumentText(SAMPLE_RENTAL_AGREEMENT);
    setDocType('rental');
  };

  const charCount = documentText.length;
  const isValid = charCount >= 50;

  return (
    <aside className="w-full lg:w-[400px] xl:w-[440px] min-h-screen bg-setu-surface border-r border-setu-border flex flex-col relative z-10">
      {/* Header */}
      <div className="px-7 pt-7 pb-5">
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          {/* Logo row */}
          <div className="flex items-center gap-3 mb-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-600/30 to-teal-500/20 flex items-center justify-center border border-blue-500/20 flex-shrink-0">
              <ShieldCheck className="w-4.5 h-4.5 text-blue-400" style={{ width: '18px', height: '18px' }} />
            </div>
            <div>
              <h1 className="brand-title text-[22px] leading-none">LegalSetu</h1>
            </div>
          </div>

          {/* Tagline */}
          <p className="text-[12px] text-slate-400 font-medium leading-relaxed pl-0.5">
            Contract Risk Intelligence for Everyday Users
          </p>
        </motion.div>
      </div>

      {/* Divider */}
      <div className="mx-7 section-divider" />

      {/* Content */}
      <div className="flex-1 px-7 py-5 flex flex-col gap-4 overflow-y-auto">
        {/* Document Type Selector */}
        <div>
          <label className="section-label block mb-2">
            Document Type
          </label>
          <div className="relative">
            <select
              value={docType}
              onChange={(e) => setDocType(e.target.value)}
              className="w-full bg-setu-card border border-setu-border rounded-xl px-4 py-2.5 text-sm text-slate-300 appearance-none cursor-pointer focus:outline-none focus:border-blue-500/25 transition-colors"
              id="doc-type-selector"
            >
              {DOC_TYPES.map((type) => (
                <option key={type.value} value={type.value}>
                  {type.label}
                </option>
              ))}
            </select>
            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 pointer-events-none" />
          </div>
        </div>

        {/* Textarea */}
        <div className="flex-1 flex flex-col">
          <div className="flex items-center justify-between mb-2">
            <label className="section-label">
              Document Content
            </label>
            <span className={`text-[11px] ${isValid ? 'text-blue-400/60' : 'text-slate-600'}`}>
              {charCount > 0 && `${charCount.toLocaleString()} chars`}
            </span>
          </div>
          <textarea
            value={documentText}
            onChange={(e) => setDocumentText(e.target.value)}
            placeholder="Paste your legal document here — rental agreement, employment contract, loan terms, or terms of service..."
            className="flex-1 min-h-[280px] lg:min-h-[320px] bg-setu-card/60 border border-setu-border rounded-xl p-4 text-sm text-slate-300 placeholder-slate-600 leading-relaxed font-mono transition-all duration-200"
            id="document-input"
            spellCheck={false}
          />
        </div>

        {/* Try Sample Button */}
        <button
          onClick={loadSample}
          disabled={isLoading}
          className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl border border-dashed border-blue-500/20 text-sm text-slate-500 hover:text-blue-400 hover:border-blue-500/30 hover:bg-blue-500/[0.03] transition-all duration-200 disabled:opacity-40"
          id="try-sample-button"
        >
          <FileText className="w-4 h-4" />
          Try Sample Document
        </button>

        {/* Analyze Button */}
        <motion.button
          onClick={onAnalyze}
          disabled={isLoading || !isValid}
          whileTap={{ scale: 0.985 }}
          className="gradient-button w-full flex items-center justify-center gap-2 py-3.5 text-[14px]"
          id="analyze-button"
        >
          {isLoading ? (
            <>
              <div className="w-4 h-4 border-2 border-white/25 border-t-white/80 rounded-full animate-spin" />
              Analyzing...
            </>
          ) : (
            <>
              <Search className="w-4 h-4" />
              Analyze Document
            </>
          )}
        </motion.button>

        {/* Reset button */}
        {hasResults && (
          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            onClick={onReset}
            className="w-full flex items-center justify-center gap-2 py-2 text-sm text-slate-600 hover:text-slate-400 transition-colors"
            id="reset-button"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Clear & Start Over
          </motion.button>
        )}
      </div>

      {/* Footer */}
      <div className="px-7 py-4 border-t border-setu-border">
        <p className="text-[11px] text-slate-600 leading-relaxed">
          LegalSetu does not provide legal advice.<br />
          It helps users understand risks and make informed decisions.
        </p>
      </div>
    </aside>
  );
}
