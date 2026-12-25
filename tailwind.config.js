/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#0d9488',
        accent: '#6366f1',
        warm: '#f59e0b',
      },
      fontFamily: {
        display: ['Plus Jakarta Sans', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      animation: {
        'arrow-nudge': 'arrowNudge 2.2s ease-in-out infinite',
        'award-glow': 'awardGlow 2.6s ease-out infinite',
        'dots-pulse': 'dotsPulse 2s ease-in-out infinite',
        pop: 'pop 0.28s cubic-bezier(0.16, 1, 0.3, 1)',
      },
      keyframes: {
        arrowNudge: {
          '0%, 100%': { transform: 'translateX(0)', opacity: '0.85' },
          '50%': { transform: 'translateX(-4px)', opacity: '1' },
        },
        dotsPulse: {
          '0%, 100%': { opacity: '0.55' },
          '50%': { opacity: '1' },
        },
        awardGlow: {
          '0%': { transform: 'scale(1)', opacity: '0.55' },
          '70%, 100%': { transform: 'scale(1.06, 1.25)', opacity: '0' },
        },
        pop: {
          '0%': { opacity: '0', transform: 'scale(0.9)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
      },
    },
  },
  plugins: [],
}
