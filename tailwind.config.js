/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Engineer with Taste - Black + Warm Orange Palette
        primary: {
          50: '#fafafa',
          100: '#f5f5f5',
          200: '#e5e5e5',
          300: '#d4d4d8',
          400: '#a1a1aa',
          500: '#64748b', // Slate gray for secondary hierarchy
          600: '#475569',
          700: '#334155',
          800: '#1e293b',
          900: '#0f172a', // Deep slate
          950: '#000000', // True black
        },
        secondary: {
          50: '#fff7ed',
          100: '#ffedd5',
          200: '#fed7aa',
          300: '#fdba74',
          400: '#fb923c',
          500: '#ff6b35', // Warm orange - strategic accent
          600: '#ea580c',
          700: '#c2410c',
          800: '#9a360a',
          900: '#7c2d12',
        },
        accent: {
          50: '#fff7ed',
          100: '#ffedd5',
          200: '#fed7aa',
          300: '#fdba74',
          400: '#fb923c',
          500: '#ff6b35', // Same warm orange for consistency
          600: '#ea580c',
          700: '#c2410c',
          800: '#9a360a',
          900: '#7c2d12',
        },
        // Supporting Colors
        success: '#10b981',
        warning: '#f59e0b',
        error: '#ef4444',
        info: '#3b82f6',
        // Neutral palette for text/borders
        slate: {
          50: '#f8fafc',
          100: '#f1f5f9',
          200: '#e2e8f0',
          300: '#cbd5e1',
          400: '#94a3b8',
          500: '#64748b',
          600: '#475569',
          700: '#334155',
          800: '#1e293b',
          900: '#0f172a',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['"Clash Display"', 'system-ui', 'sans-serif'], // Headlines
        mono: ['JetBrains Mono', 'monospace'],
      },
      fontSize: {
        // Hero/display typography
        'h1': ['72px', { lineHeight: '1.1', fontWeight: '700', letterSpacing: '-0.02em' }],
        'h2': ['56px', { lineHeight: '1.2', fontWeight: '700', letterSpacing: '-0.01em' }],
        'h3': ['36px', { lineHeight: '1.3', fontWeight: '700' }],
        'h4': ['28px', { lineHeight: '1.4', fontWeight: '600' }],
        // Body typography
        'body-lg': ['18px', { lineHeight: '1.6', fontWeight: '400' }],
        'body': ['16px', { lineHeight: '1.5', fontWeight: '400' }],
        'body-sm': ['14px', { lineHeight: '1.5', fontWeight: '400' }],
        'caption': ['12px', { lineHeight: '1.5', fontWeight: '500', letterSpacing: '0.05em' }],
      },
      boxShadow: {
        // Removed shadow-spam, using borders instead
        'premium': '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
        'premium-lg': '0 20px 25px -5px rgba(0, 0, 0, 0.15)',
        'none': 'none',
      },
      animation: {
        'fade-in': 'fadeIn 0.6s cubic-bezier(0.4, 0, 0.2, 1) forwards',
        'fade-in-delay-1': 'fadeIn 0.6s cubic-bezier(0.4, 0, 0.2, 1) 0.1s forwards',
        'fade-in-delay-2': 'fadeIn 0.6s cubic-bezier(0.4, 0, 0.2, 1) 0.2s forwards',
        'fade-in-delay-3': 'fadeIn 0.6s cubic-bezier(0.4, 0, 0.2, 1) 0.3s forwards',
        'fade-in-delay-4': 'fadeIn 0.6s cubic-bezier(0.4, 0, 0.2, 1) 0.4s forwards',
        'slide-up': 'slideUp 0.6s cubic-bezier(0.4, 0, 0.2, 1) forwards',
        'slide-left': 'slideLeft 0.6s cubic-bezier(0.4, 0, 0.2, 1) forwards',
        'slide-left-delay-1': 'slideLeft 0.6s cubic-bezier(0.4, 0, 0.2, 1) 0.1s forwards',
        'scale-up': 'scaleUp 0.5s cubic-bezier(0.4, 0, 0.2, 1) forwards',
        'scale-up-delay-1': 'scaleUp 0.5s cubic-bezier(0.4, 0, 0.2, 1) 0.5s forwards',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(24px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        slideLeft: {
          '0%': { transform: 'translateX(-24px)', opacity: '0' },
          '100%': { transform: 'translateX(0)', opacity: '1' },
        },
        scaleUp: {
          '0%': { transform: 'scale(0.95)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}