import type { Config } from 'tailwindcss'
import animate from 'tailwindcss-animate'

/**
 * Forge AI design system.
 *
 * Colour language:
 *   - `forge`   → the orange accent (the "Forge" spark). 500 = #FF7A00.
 *   - `navy`    → deep navy / charcoal used for dark surfaces and primary text.
 *   - `success` → green, reserved for ROI / savings numbers.
 *
 * Semantic tokens (`background`, `surface`, `border`, `foreground`, ...) are
 * driven by CSS variables defined in `src/index.css` and flip automatically
 * between light and dark mode. Prefer semantic tokens in components so light
 * and dark stay in sync.
 */
const config: Config = {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    container: {
      center: true,
      padding: {
        DEFAULT: '1.25rem',
        sm: '1.5rem',
        lg: '2rem',
      },
      screens: {
        '2xl': '1200px',
      },
    },
    extend: {
      colors: {
        // Semantic tokens (CSS-variable driven, theme-aware)
        background: 'hsl(var(--background) / <alpha-value>)',
        surface: 'hsl(var(--surface) / <alpha-value>)',
        'surface-2': 'hsl(var(--surface-2) / <alpha-value>)',
        card: 'hsl(var(--card) / <alpha-value>)',
        border: 'hsl(var(--border) / <alpha-value>)',
        input: 'hsl(var(--input) / <alpha-value>)',
        ring: 'hsl(var(--ring) / <alpha-value>)',
        foreground: 'hsl(var(--foreground) / <alpha-value>)',
        muted: 'hsl(var(--muted) / <alpha-value>)',
        'muted-foreground': 'hsl(var(--muted-foreground) / <alpha-value>)',

        // Brand: the forge spark (orange)
        forge: {
          50: '#FFF3E6',
          100: '#FFE1C2',
          200: '#FFC894',
          300: '#FFAD63',
          400: '#FF9433',
          500: '#FF7A00',
          600: '#E56D00',
          700: '#B85400',
          800: '#8A3F00',
          900: '#5C2A00',
          950: '#331700',
          DEFAULT: '#FF7A00',
        },

        // Brand: deep navy / charcoal
        navy: {
          50: '#F4F6FB',
          100: '#E6EAF2',
          200: '#C7D0E0',
          300: '#9FADC8',
          400: '#6B7C9E',
          500: '#47587A',
          600: '#33415C',
          700: '#232F45',
          800: '#161F30',
          900: '#0E1524',
          950: '#070B14',
          DEFAULT: '#0E1524',
        },

        // ROI / savings green
        success: {
          50: '#ECFDF5',
          100: '#D1FAE5',
          200: '#A7F3D0',
          300: '#6EE7B7',
          400: '#34D399',
          500: '#10B981',
          600: '#059669',
          700: '#047857',
          800: '#065F46',
          900: '#064E3B',
          DEFAULT: '#10B981',
        },
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['Sora', 'Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        '4xl': '2rem',
      },
      boxShadow: {
        soft: '0 1px 2px 0 rgb(14 21 36 / 0.04), 0 4px 16px -4px rgb(14 21 36 / 0.08)',
        card: '0 1px 3px 0 rgb(14 21 36 / 0.06), 0 12px 32px -12px rgb(14 21 36 / 0.14)',
        lift: '0 24px 60px -24px rgb(14 21 36 / 0.28)',
        glow: '0 0 0 1px rgb(255 122 0 / 0.20), 0 18px 48px -12px rgb(255 122 0 / 0.28)',
      },
      backgroundImage: {
        'grid-navy':
          'linear-gradient(to right, rgb(14 21 36 / 0.04) 1px, transparent 1px), linear-gradient(to bottom, rgb(14 21 36 / 0.04) 1px, transparent 1px)',
      },
      maxWidth: {
        prose: '68ch',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        'pulse-line': {
          '0%': { strokeDashoffset: '200', opacity: '0.2' },
          '50%': { opacity: '1' },
          '100%': { strokeDashoffset: '0', opacity: '0.2' },
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        shimmer: {
          '100%': { transform: 'translateX(100%)' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.6s cubic-bezier(0.16, 1, 0.3, 1) both',
        'fade-in': 'fade-in 0.6s ease both',
        float: 'float 6s ease-in-out infinite',
        'pulse-line': 'pulse-line 3s ease-in-out infinite',
        marquee: 'marquee 40s linear infinite',
      },
      transitionTimingFunction: {
        spring: 'cubic-bezier(0.16, 1, 0.3, 1)',
      },
    },
  },
  plugins: [animate],
}

export default config
