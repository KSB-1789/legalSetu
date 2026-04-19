import { ShieldCheck } from 'lucide-react';

export default function Navbar() {
  return (
    <header className="nav-blur fixed top-0 left-0 right-0 z-50">
      <div className="max-w-6xl mx-auto px-6 h-14 flex items-center justify-between">
        {/* Brand */}
        <a href="#" className="flex items-center gap-2.5">
          <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-blue-600/35 to-teal-500/25 flex items-center justify-center border border-blue-500/20 flex-shrink-0">
            <ShieldCheck style={{ width: 14, height: 14 }} className="text-blue-400" />
          </div>
          <span
            className="brand-title text-[17px] leading-none"
            style={{ fontFamily: 'Outfit, Inter, sans-serif' }}
          >
            LegalSetu
          </span>
        </a>

        {/* Nav link */}
        <a
          href="#analyze"
          className="text-sm text-slate-500 hover:text-slate-300 transition-colors hidden sm:block"
        >
          Analyze Document
        </a>
      </div>
    </header>
  );
}
