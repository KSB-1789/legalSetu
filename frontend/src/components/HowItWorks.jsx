import { motion } from 'framer-motion';
import { ClipboardList, ScanText, Lightbulb } from 'lucide-react';

const STEPS = [
  {
    icon: ClipboardList,
    step: '01',
    title: 'Paste Your Document',
    desc: 'Drop in any legal text — rental agreement, employment contract, loan terms, or ToS.',
  },
  {
    icon: ScanText,
    step: '02',
    title: 'Analyze Key Risks',
    desc: 'LegalSetu scans every clause and flags risky, unfair, or one-sided terms.',
  },
  {
    icon: Lightbulb,
    step: '03',
    title: 'Get Clear Insights',
    desc: 'See a risk score, plain-language summary, and actionable steps — in seconds.',
  },
];

export default function HowItWorks() {
  return (
    <section className="py-20 border-t border-setu-border relative">
      {/* Faint grid */}
      <div className="absolute inset-0 grid-bg opacity-40 pointer-events-none" />

      <div className="relative z-10 max-w-5xl mx-auto px-6">
        {/* Section header */}
        <div className="text-center mb-12">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="section-label mb-2"
          >
            How It Works
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.08 }}
            className="display-title text-[26px] text-white"
          >
            Three simple steps
          </motion.h2>
        </div>

        {/* Steps grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {STEPS.map((step, i) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="glass-card p-6 relative group"
              >
                {/* Connector line between steps (desktop) */}
                {i < 2 && (
                  <div className="hidden md:block absolute top-8 left-full w-5 h-px bg-gradient-to-r from-setu-border to-transparent z-10" />
                )}

                {/* Step number */}
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-9 h-9 rounded-xl bg-blue-600/12 border border-blue-500/18 flex items-center justify-center flex-shrink-0">
                    <Icon className="text-blue-400" style={{ width: 17, height: 17 }} />
                  </div>
                  <span className="text-[11px] font-bold text-slate-600 tracking-widest">{step.step}</span>
                </div>

                <h3 className="text-[15px] font-semibold text-white mb-2 leading-snug">{step.title}</h3>
                <p className="text-[13px] text-slate-500 leading-relaxed">{step.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
