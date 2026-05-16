/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}'
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Modern primary palette with full scale
        'sb-primary': {
          50: '#eff6ff',
          100: '#dbeafe',
          200: '#bfdbfe',
          300: '#93c5fd',
          400: '#60a5fa',
          500: '#0ea5e9',
          600: '#0284c7',
          700: '#0369a1',
          800: '#1e40af',
          900: '#1e3a8a',
          950: '#172554'
        },
        'sb-secondary': {
          50: '#f8fafc',
          100: '#f1f5f9',
          200: '#e2e8f0',
          300: '#cbd5e1',
          400: '#94a3b8',
          500: '#a855f7',
          600: '#9333ea',
          700: '#7c3aed',
          800: '#1e293b',
          900: '#0f172a',
          950: '#020617'
        },
        'sb-accent': {
          50: '#fdf4ff',
          100: '#fae8ff',
          200: '#f5d0fe',
          300: '#f0abfc',
          400: '#e879f9',
          500: '#06b6d4',
          600: '#0891b2',
          700: '#0e7490',
          800: '#86198f',
          900: '#701a75',
          950: '#4a044e'
        },
        'sb-success': {
          50: '#f0fdf4',
          100: '#dcfce7',
          200: '#bbf7d0',
          300: '#86efac',
          400: '#4ade80',
          500: '#22c55e',
          600: '#16a34a',
          700: '#15803d',
          800: '#166534',
          900: '#14532d',
          950: '#052e16'
        },
        'sb-warning': {
          50: '#fffbeb',
          100: '#fef3c7',
          200: '#fde68a',
          300: '#fcd34d',
          400: '#fbbf24',
          500: '#f59e0b',
          600: '#d97706',
          700: '#b45309',
          800: '#92400e',
          900: '#78350f',
          950: '#451a03'
        },
        'sb-danger': {
          50: '#fef2f2',
          100: '#fee2e2',
          200: '#fecaca',
          300: '#fca5a5',
          400: '#f87171',
          500: '#ef4444',
          600: '#dc2626',
          700: '#b91c1c',
          800: '#991b1b',
          900: '#7f1d1d',
          950: '#450a0a'
        },
        // Semantic colors for different contexts
        'sb-bg': '#ffffff',
        'sb-bg-secondary': '#f8fafc',
        'sb-bg-tertiary': '#f1f5f9',
        'sb-surface': '#ffffff',
        'sb-surface-secondary': '#f8fafc',
        'sb-text': '#0f172a',
        'sb-text-secondary': '#9333ea',
        'sb-text-tertiary': '#a855f7',
        'sb-text-inverse': '#ffffff',
        'sb-border': '#e2e8f0',
        'sb-border-secondary': '#cbd5e1',
        'sb-border-focus': '#0ea5e9',
        // High contrast mode
        'sb-hc-bg': '#000000',
        'sb-hc-bg-secondary': '#1a1a1a',
        'sb-hc-text': '#ffffff',
        'sb-hc-text-secondary': '#cccccc',
        'sb-hc-border': '#ffffff',
        'sb-hc-primary': '#ffff00',
        'sb-hc-success': '#00ff00',
        'sb-hc-danger': '#ff0000',
        // Dark mode
        'sb-dark-bg': '#0f172a',
        'sb-dark-bg-secondary': '#1e293b',
        'sb-dark-text': '#f1f5f9',
        'sb-dark-text-secondary': '#94a3b8',
        'sb-dark-border': '#7c3aed'
      },
      spacing: {
        'touch': '76px',
        'touch-lg': '96px',
        'touch-xl': '120px'
      },
      fontSize: {
        'xs': ['0.75rem', { lineHeight: '1rem' }],
        'sm': ['0.875rem', { lineHeight: '1.25rem' }],
        'base': ['1rem', { lineHeight: '1.5rem' }],
        'lg': ['1.125rem', { lineHeight: '1.75rem' }],
        'xl': ['1.25rem', { lineHeight: '1.75rem' }],
        '2xl': ['1.5rem', { lineHeight: '2rem' }],
        '3xl': ['1.875rem', { lineHeight: '2.25rem' }],
        '4xl': ['2.25rem', { lineHeight: '2.5rem' }],
        '5xl': ['3rem', { lineHeight: '1' }],
        'card': ['1.125rem', { lineHeight: '1.2', fontWeight: '600' }],
        'card-lg': ['1.25rem', { lineHeight: '1.2', fontWeight: '600' }],
        'heading': ['1.875rem', { lineHeight: '1.2', fontWeight: '700' }],
        'heading-lg': ['2.25rem', { lineHeight: '1.2', fontWeight: '700' }]
      },
      borderRadius: {
        'none': '0',
        'sm': '0.25rem',
        'md': '0.375rem',
        'lg': '0.5rem',
        'xl': '0.75rem',
        '2xl': '1rem',
        '3xl': '1.5rem',
        'full': '9999px',
        'card': '1rem',
        'button': '0.75rem'
      },
      boxShadow: {
        'xs': '0 1px 2px 0 rgb(0 0 0 / 0.05)',
        'sm': '0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1)',
        'md': '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)',
        'lg': '0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)',
        'xl': '0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)',
        '2xl': '0 25px 50px -12px rgb(0 0 0 / 0.25)',
        'inner': 'inset 0 2px 4px 0 rgb(0 0 0 / 0.05)',
        'none': 'none',
        'card': '0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1)',
        'card-hover': '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)',
        'card-active': '0 1px 3px 0 rgb(59 130 246 / 0.1), 0 1px 2px -1px rgb(59 130 246 / 0.1)',
        'glow': '0 0 20px rgb(59 130 246 / 0.3)',
        'glow-accent': '0 0 20px rgb(217 70 239 / 0.3)'
      },
      backdropBlur: {
        xs: '2px',
      },
      transitionTimingFunction: {
        'sensory': 'cubic-bezier(0.4, 0, 0.2, 1)',
        'bounce-in': 'cubic-bezier(0.68, -0.55, 0.265, 1.55)',
        'bounce-out': 'cubic-bezier(0.34, 1.56, 0.64, 1)'
      },
      transitionDuration: {
        'sensory': '300ms',
        'fast': '150ms',
        'slow': '500ms'
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'slide-up': 'slideUp 0.3s ease-out',
        'bounce-in': 'bounceIn 0.6s cubic-bezier(0.68, -0.55, 0.265, 1.55)',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'shimmer': 'shimmer 2s linear infinite'
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' }
        },
        slideUp: {
          '0%': { transform: 'translateY(10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' }
        },
        bounceIn: {
          '0%': { transform: 'scale(0.3)', opacity: '0' },
          '50%': { transform: 'scale(1.05)' },
          '70%': { transform: 'scale(0.9)' },
          '100%': { transform: 'scale(1)', opacity: '1' }
        },
        shimmer: {
          '0%': { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(100%)' }
        }
      }
    }
  },
  plugins: [
    function ({ addVariant }) {
      addVariant('high-contrast', '.high-contrast &');
      addVariant('dark-mode', '.dark-mode &');
    }
  ]
};
