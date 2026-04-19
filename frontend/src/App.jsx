import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import HowItWorks from './components/HowItWorks';
import AnalysisTool from './components/AnalysisTool';

export default function App() {
  return (
    <div className="min-h-screen bg-setu-bg">
      {/* Fixed top navbar */}
      <Navbar />

      {/* Page sections */}
      <main>
        <HeroSection />
        <HowItWorks />
        <AnalysisTool />
      </main>

      {/* Footer */}
      <footer className="border-t border-setu-border py-8">
        <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span
              className="brand-title text-[15px]"
              style={{ fontFamily: 'Outfit, Inter, sans-serif' }}
            >
              LegalSetu
            </span>
          </div>
          <p className="text-[12px] text-slate-600 text-center">
            LegalSetu does not provide legal advice. It helps users understand risks and make informed decisions.
          </p>
          <p className="text-[12px] text-slate-700">
            © 2026 LegalSetu
          </p>
        </div>
      </footer>
    </div>
  );
}
