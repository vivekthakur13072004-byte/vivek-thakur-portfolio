/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        void: {
          DEFAULT: '#f7f8fb',
          soft: '#eef1f6',
        },
        surface: {
          DEFAULT: '#ffffff',
          light: '#f3f5f9',
        },
        ink: {
          DEFAULT: '#101828',
          muted: '#475467',
          faint: '#8a94a6',
        },
        violet: {
          DEFAULT: '#1d4ed8',
          light: '#3b6ae8',
          dark: '#1739a8',
        },
        cyan: {
          DEFAULT: '#2563eb',
          light: '#5b8def',
        },
        magenta: {
          DEFAULT: '#475569',
        },
        gold: {
          DEFAULT: '#c9a24b',
          light: '#e0c274',
        },
        // dark-mode surface tokens (used via body.dark overrides)
        paper: {
          DEFAULT: '#0b1120',
          soft: '#0f172a',
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        body: ['"Inter"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
        serif: ['"Playfair Display"', 'serif'],
      },
      backgroundImage: {
        'grid-lines': 'linear-gradient(rgba(16,24,40,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(16,24,40,0.035) 1px, transparent 1px)',
      },
      backgroundSize: {
        grid: '48px 48px',
      },
      boxShadow: {
        glow: '0 12px 30px rgba(16,24,40,0.10), 0 2px 8px rgba(16,24,40,0.06)',
        'glow-cyan': '0 12px 30px rgba(16,24,40,0.10), 0 2px 8px rgba(16,24,40,0.06)',
        glass: '0 1px 2px rgba(16,24,40,0.05), 0 1px 3px rgba(16,24,40,0.06)',
      },
      animation: {
        float: 'float 7s ease-in-out infinite',
        'float-slow': 'float 10s ease-in-out infinite',
        'pulse-slow': 'pulse-slow 4s ease-in-out infinite',
        'spin-slow': 'spin 18s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        'pulse-slow': {
          '0%, 100%': { opacity: 0.7 },
          '50%': { opacity: 1 },
        },
      },
    },
  },
  plugins: [],
}
