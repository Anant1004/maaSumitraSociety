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
          50: '#F0F4F8',
          100: '#D9E2EC',
          200: '#BCCCDC',
          300: '#9FB3C8',
          400: '#627D98',
          500: '#334E68',
          600: '#243B53',
          700: '#134074',
          800: '#0B2545',
          900: '#07162C',
          950: '#030D1A',
        },
        gold: {
          50: '#FFFDF0',
          100: '#FEF9C3',
          200: '#FEF08A',
          300: '#FDE047',
          400: '#FBBF24',
          500: '#F59E0B',
          600: '#D97706',
          700: '#B45309',
          800: '#92400E',
          900: '#78350F',
          950: '#451A03',
        },
        primary: {
          DEFAULT: '#0F172A',
          50: '#F8FAFC',
          100: '#F1F5F9',
          800: '#1E293B',
          900: '#0F172A',
          950: '#020617',
        },
        secondary: {
          DEFAULT: '#1E40AF',
          50: '#EFF6FF',
          100: '#DBEAFE',
          600: '#2563EB',
          700: '#1D4ED8',
          800: '#1E40AF',
          900: '#1E3A8A',
        },
        accent: {
          DEFAULT: '#F59E0B',
          50: '#FFFBEB',
          100: '#FEF3C7',
          400: '#FBBF24',
          500: '#F59E0B',
          600: '#D97706',
        },
        slateBg: '#F8FAFC',
        darkText: '#111827',
      },
      fontFamily: {
        sans: ['"Inter"', '"Noto Serif Devanagari"', 'sans-serif'],
        serif: ['"Merriweather"', '"Noto Serif Devanagari"', '"Martel"', '"Mangal"', 'Georgia', 'serif'],
        display: ['"Cinzel"', 'Georgia', 'serif'],
        heading: ['"Poppins"', '"Noto Serif Devanagari"', 'sans-serif'],
        poppins: ['"Poppins"', 'sans-serif'],
        hindi: ['"Noto Serif Devanagari"', '"Martel"', '"Mangal"', '"Kokila"', '"Utsaah"', 'serif'],
      },
      borderRadius: {
        'xl': '16px',
        '2xl': '20px',
        '3xl': '24px',
        '4xl': '32px',
      },
      maxWidth: {
        '8xl': '90rem',
        '9xl': '96rem',
      },
      boxShadow: {
        'glass': '0 8px 32px 0 rgba(15, 23, 42, 0.08)',
        'glass-hover': '0 20px 40px 0 rgba(15, 23, 42, 0.12)',
        'glow-accent': '0 0 25px rgba(245, 158, 11, 0.4)',
        'glow-secondary': '0 0 25px rgba(30, 64, 175, 0.35)',
        'gold-glow': '0 0 25px rgba(245, 158, 11, 0.4)',
        'navy-glow': '0 10px 30px -10px rgba(11, 37, 69, 0.3)',
        'soft-lg': '0 10px 30px -5px rgba(15, 23, 42, 0.06)',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'pulse-subtle': 'pulseSubtle 4s infinite ease-in-out',
        'spin-slow': 'spin 20s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        pulseSubtle: {
          '0%, 100%': { opacity: '1', transform: 'scale(1)' },
          '50%': { opacity: '0.88', transform: 'scale(1.02)' },
        }
      }
    },
  },
  plugins: [],
}
