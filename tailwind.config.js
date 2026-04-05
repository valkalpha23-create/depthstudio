/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        ds: {
          bg:       '#080b12',
          surface:  '#0d1220',
          card:     '#111827',
          border:   '#1e2d45',
          accent:   '#00d4ff',
          accent2:  '#7c3aed',
          accent3:  '#f472b6',
          text:     '#e2e8f0',
          muted:    '#64748b',
        },
      },
      fontFamily: {
        display: ['var(--font-display)', 'monospace'],
        body:    ['var(--font-body)', 'sans-serif'],
        mono:    ['var(--font-mono)', 'monospace'],
      },
      backgroundImage: {
        'grid-pattern':
          'linear-gradient(rgba(0,212,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(0,212,255,0.03) 1px, transparent 1px)',
        'glow-conic':
          'conic-gradient(from 180deg at 50% 50%, #00d4ff22 0deg, #7c3aed22 180deg, #00d4ff22 360deg)',
      },
      backgroundSize: {
        'grid': '40px 40px',
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float':      'float 6s ease-in-out infinite',
        'glow':       'glow 2s ease-in-out infinite alternate',
        'spin-slow':  'spin 8s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%':      { transform: 'translateY(-20px)' },
        },
        glow: {
          from: { boxShadow: '0 0 10px #00d4ff44, 0 0 20px #00d4ff22' },
          to:   { boxShadow: '0 0 20px #00d4ff88, 0 0 40px #00d4ff44' },
        },
      },
      boxShadow: {
        'glass':  '0 8px 32px rgba(0,0,0,0.37)',
        'glow':   '0 0 20px rgba(0,212,255,0.3)',
        'glow-lg':'0 0 40px rgba(0,212,255,0.4)',
        'accent': '0 0 20px rgba(124,58,237,0.4)',
      },
    },
  },
  plugins: [],
};
