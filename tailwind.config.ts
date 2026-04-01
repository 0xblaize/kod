import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: '#7C3AED',
        accent: '#06B6D4',
        bg: {
          DEFAULT: '#0A0A0F',
          card: '#111118',
          card2: '#16161F',
          input: '#1A1A24',
          hover: '#1E1E2A',
        },
        border: {
          DEFAULT: '#ffffff0D',
          2: '#ffffff18',
          3: '#ffffff25',
        },
        kod: {
          text: '#E8EAF0',
          muted: '#6B7280',
          hint: '#3D4252',
          critical: '#EF4444',
          warning: '#F59E0B',
          success: '#22C55E',
          info: '#3B82F6',
        }
      },
      fontFamily: {
        mono: ['JetBrains Mono', 'monospace'],
        sans: ['Inter', 'sans-serif'],
      },
      borderRadius: {
        DEFAULT: '8px',
      },
      animation: {
        'fade-in': 'fadeIn 0.3s ease forwards',
        'pulse-slow': 'pulse 2s infinite',
        'scan': 'scan 1.5s linear infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(8px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        scan: {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(100%)' },
        },
      },
    },
  },
  plugins: [],
}

export default config
