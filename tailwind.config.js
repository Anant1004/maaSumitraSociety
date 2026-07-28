/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          950: '#030C1B',
          900: '#07162C',
          800: '#0B2545',
          700: '#134074',
          600: '#1D4E89',
          500: '#2664A5',
          100: '#EEF4F8',
          50: '#F5F9FD',
        },
        gold: {
          600: '#B4831B',
          500: '#D4AF37',
          400: '#F59E0B',
          300: '#FBBF24',
          100: '#FEF3C7',
          50: '#FFFBEB',
        },
        brandRed: {
          700: '#B91C1C',
          600: '#DC2626',
          500: '#EF4444',
          100: '#FEE2E2',
        },
        brandYellow: {
          500: '#EAB308',
          400: '#FACC15',
          300: '#FDE047',
        },
        royal: {
          900: '#1e1b4b',
          800: '#1e3a8a',
          700: '#1d4ed8',
          600: '#2563eb',
        },
        emerald: {
          800: '#065f46',
          700: '#047857',
          600: '#059669',
        }
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'sans-serif'],
        serif: ['"Merriweather"', 'serif'],
        display: ['"Cinzel"', 'serif'],
      },
      animation: {
        'ticker': 'ticker 30s linear infinite',
        'fade-in': 'fadeIn 0.5s ease-out forwards',
        'slide-up': 'slideUp 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'pulse-subtle': 'pulseSubtle 3s infinite ease-in-out',
      },
      keyframes: {
        ticker: {
          '0%': { transform: 'translateX(100%)' },
          '100%': { transform: 'translateX(-100%)' },
        },
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        pulseSubtle: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.85' },
        }
      },
      boxShadow: {
        'glass': '0 8px 32px 0 rgba(11, 37, 69, 0.15)',
        'gold-glow': '0 0 20px rgba(212, 175, 55, 0.35)',
        'navy-glow': '0 10px 30px -10px rgba(11, 37, 69, 0.3)',
      }
    },
  },
  plugins: [],
}
