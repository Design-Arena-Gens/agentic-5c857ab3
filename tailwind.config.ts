import type { Config } from 'tailwindcss'

export default {
  darkMode: 'class',
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        neon: {
          pink: '#ff2bd6',
          blue: '#00e5ff',
          purple: '#8a2be2'
        }
      },
      boxShadow: {
        glow: '0 0 20px rgba(0,229,255,0.5)'
      },
      backdropBlur: {
        xs: '2px'
      }
    },
  },
  plugins: [],
} satisfies Config
