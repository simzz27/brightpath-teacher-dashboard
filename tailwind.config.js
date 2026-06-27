/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#0F1B3C',
          950: '#0A1330',
          900: '#0F1B3C',
          800: '#16244C',
          700: '#1F2F5C',
          600: '#2C3D70',
          500: '#3D4F86',
        },
        azure: {
          50: '#EFF5FF',
          100: '#DBE8FF',
          200: '#B8D2FF',
          300: '#8AB4FF',
          400: '#5A8DFF',
          500: '#2563EB',
          600: '#1D4FC4',
          700: '#173E9B',
        },
        teal: {
          50: '#EDFAF8',
          100: '#D1F2ED',
          200: '#A4E5DB',
          300: '#6DD3C4',
          400: '#36B8A8',
          500: '#0D9488',
          600: '#0A7A70',
          700: '#08615A',
        },
        alert: {
          DEFAULT: '#EF4444',
          50: '#FEF2F2',
          100: '#FEE2E2',
          500: '#EF4444',
          600: '#DC2626',
        },
        warn: {
          DEFAULT: '#F59E0B',
          50: '#FFFBEB',
          100: '#FEF3C7',
          500: '#F59E0B',
          600: '#D97706',
        },
        canvas: {
          DEFAULT: '#F8FAFC',
          alt: '#F1F5F9',
        },
        ink: {
          900: '#0F172A',
          700: '#334155',
          500: '#64748B',
          400: '#94A3B8',
          200: '#E2E8F0',
          100: '#EDF1F7',
        },
      },
      fontFamily: {
        display: ['Lexend', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        card: '20px',
        'card-sm': '16px',
        pill: '999px',
      },
      boxShadow: {
        soft: '0 1px 2px rgba(15, 23, 42, 0.04), 0 8px 24px -8px rgba(15, 23, 42, 0.08)',
        'soft-lg': '0 4px 12px rgba(15, 23, 42, 0.05), 0 16px 40px -12px rgba(15, 23, 42, 0.12)',
        'soft-hover': '0 8px 16px -4px rgba(15, 23, 42, 0.08), 0 24px 48px -16px rgba(15, 23, 42, 0.16)',
        'navy-glow': '0 8px 32px -8px rgba(15, 27, 60, 0.35)',
        'teal-glow': '0 8px 28px -6px rgba(13, 148, 136, 0.35)',
        'azure-glow': '0 8px 28px -6px rgba(37, 99, 235, 0.30)',
      },
      animation: {
        'fade-up': 'fadeUp 0.5s ease-out forwards',
        'fade-in': 'fadeIn 0.4s ease-out forwards',
        'pulse-soft': 'pulseSoft 2.4s ease-in-out infinite',
        'typing-dot': 'typingDot 1.2s ease-in-out infinite',
        'slide-up-in': 'slideUpIn 0.35s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'pop-in': 'popIn 0.3s cubic-bezier(0.34, 1.56, 0.64, 1) forwards',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(8px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        pulseSoft: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.55' },
        },
        typingDot: {
          '0%, 80%, 100%': { transform: 'scale(0.6)', opacity: '0.4' },
          '40%': { transform: 'scale(1)', opacity: '1' },
        },
        slideUpIn: {
          '0%': { opacity: '0', transform: 'translateY(16px) scale(0.98)' },
          '100%': { opacity: '1', transform: 'translateY(0) scale(1)' },
        },
        popIn: {
          '0%': { opacity: '0', transform: 'scale(0.92)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
      },
    },
  },
  plugins: [],
}
