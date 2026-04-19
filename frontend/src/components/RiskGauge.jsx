import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

/**
 * RiskScore — The visual anchor of the results page.
 * Large animated number, no card box, subtle colored ring underneath.
 * Colors: green (0–3) · amber (4–6) · red (7–10)
 */
export default function RiskGauge({ score }) {
  const [animatedScore, setAnimatedScore] = useState(0);
  const normalizedScore = Math.min(Math.max(score, 0), 10);

  useEffect(() => {
    const duration = 1200;
    const steps = 60;
    const increment = normalizedScore / steps;
    let step = 0;

    const timer = setInterval(() => {
      step++;
      setAnimatedScore(Math.min(increment * step, normalizedScore));
      if (step >= steps) clearInterval(timer);
    }, duration / steps);

    return () => clearInterval(timer);
  }, [normalizedScore]);

  const getColor = (s) => {
    if (s <= 3) return '#4ade80';
    if (s <= 6) return '#f59e0b';
    return '#ef4444';
  };

  const getLabel = (s) => {
    if (s <= 3) return 'Low Risk';
    if (s <= 6) return 'Moderate Risk';
    return 'High Risk';
  };

  const getAdvice = (s) => {
    if (s <= 3) return 'Review before signing';
    if (s <= 6) return 'Negotiate key terms';
    return 'Seek legal advice';
  };

  const color = getColor(normalizedScore);
  const label = getLabel(normalizedScore);
  const advice = getAdvice(normalizedScore);

  // Ring: simple full circle behind the number
  const radius = 44;
  const strokeWidth = 6;
  const circumference = 2 * Math.PI * radius;
  const progress = animatedScore / 10;
  const dashOffset = circumference - progress * circumference;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5, delay: 0.1 }}
      className="flex flex-col items-center py-6"
    >
      <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-slate-500 mb-5">
        Risk Score
      </p>

      {/* Number + ring */}
      <div className="relative flex items-center justify-center" style={{ width: 108, height: 108 }}>
        <svg
          width="108"
          height="108"
          viewBox="0 0 108 108"
          className="absolute inset-0 -rotate-90"
        >
          {/* track */}
          <circle
            cx="54" cy="54" r={radius}
            fill="none"
            stroke="rgba(148,163,184,0.08)"
            strokeWidth={strokeWidth}
          />
          {/* fill */}
          <circle
            cx="54" cy="54" r={radius}
            fill="none"
            stroke={color}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={dashOffset}
            style={{ transition: 'stroke-dashoffset 0.05s linear, stroke 0.4s ease' }}
          />
        </svg>

        {/* Number */}
        <div className="relative flex flex-col items-center">
          <span
            className="text-[48px] font-bold leading-none tabular-nums"
            style={{ color, fontFamily: 'Outfit, Inter, sans-serif' }}
          >
            {animatedScore.toFixed(1)}
          </span>
          <span className="text-[11px] text-slate-600 mt-1">/ 10</span>
        </div>
      </div>

      {/* Label */}
      <p className="text-[13px] font-semibold mt-4" style={{ color }}>
        {label}
      </p>
      <p className="text-[12px] text-slate-500 mt-1">{advice}</p>
    </motion.div>
  );
}
