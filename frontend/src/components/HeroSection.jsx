import { motion } from 'framer-motion';
import { ArrowDown, ShieldCheck } from 'lucide-react';

export default function HeroSection() {
  return (
    <section className="relative min-h-[92vh] flex items-center justify-center hero-glow pt-14">
      {/* Ambient glows */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[15%] left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-blue-600/[0.07] rounded-full blur-[100px]" />
        <div className="absolute bottom-[10%] right-[15%] w-[300px] h-[300px] bg-teal-500/[0.05] rounded-full blur-[80px]" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        {/* Eyebrow badge */}
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-blue-500/20 bg-blue-500/[0.06] text-blue-400 text-xs font-medium mb-8"
        >
          <ShieldCheck style={{ width: 13, height: 13 }} />
          Contract Risk Intelligence
        </motion.div>

        {/* Main headline */}
        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.05 }}
          className="brand-title text-[58px] sm:text-[72px] leading-[1.05] mb-5"
          style={{ fontFamily: 'Outfit, Inter, sans-serif', fontWeight: 800 }}
        >
          LegalSetu
        </motion.h1>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.12 }}
          className="text-xl sm:text-2xl text-slate-300 font-medium mb-4 leading-relaxed"
          style={{ fontFamily: 'Outfit, Inter, sans-serif' }}
        >
          Contract Risk Intelligence for Everyday Users
        </motion.p>

        {/* Subtext */}
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.18 }}
          className="text-slate-500 text-[15px] max-w-xl mx-auto leading-relaxed mb-10"
        >
          Understand agreements in seconds. Identify risks. Make informed decisions.
        </motion.p>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.24 }}
        >
          <a href="#analyze" className="btn-primary">
            Analyze Your Document
            <ArrowDown style={{ width: 16, height: 16 }} className="opacity-70" />
          </a>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          >
            <ArrowDown className="w-4 h-4 text-slate-700" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
