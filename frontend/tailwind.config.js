/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        setu: {
          // Deep navy base — calm, legal, trustworthy
          bg: '#0d1628',
          surface: '#111e35',
          card: '#172140',
          'card-hover': '#1e2e52',
          border: 'rgba(148, 163, 184, 0.07)',
          'border-hover': 'rgba(148, 163, 184, 0.16)',
          // Soft steel-blue accent — professional, not flashy
          accent: '#3b82f6',
          'accent-soft': '#60a5fa',
          'accent-teal': '#2dd4bf',
          'accent-glow': 'rgba(59, 130, 246, 0.08)',
        },
        risk: {
          low: '#4ade80',
          'low-bg': 'rgba(74, 222, 128, 0.07)',
          medium: '#f59e0b',
          'medium-bg': 'rgba(245, 158, 11, 0.07)',
          high: '#f87171',
          'high-bg': 'rgba(248, 113, 113, 0.07)',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['Outfit', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'shimmer': 'shimmer 2.5s ease-in-out infinite',
        'float': 'float 6s ease-in-out infinite',
        'fade-in': 'fadeIn 0.4s ease-out forwards',
      },
      keyframes: {
        shimmer: {
          '0%': { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(100%)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(6px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
}
