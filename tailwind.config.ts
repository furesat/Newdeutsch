import type { Config } from 'tailwindcss';

export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // CSS-variable driven so light/dark themes share the same tokens.
        bg: 'rgb(var(--bg) / <alpha-value>)',
        surface: 'rgb(var(--surface) / <alpha-value>)',
        'surface-2': 'rgb(var(--surface-2) / <alpha-value>)',
        border: 'rgb(var(--border) / <alpha-value>)',
        text: 'rgb(var(--text) / <alpha-value>)',
        muted: 'rgb(var(--muted) / <alpha-value>)',
        primary: {
          // Accent is CSS-variable driven so the colour theme can be switched.
          DEFAULT: 'rgb(var(--primary) / <alpha-value>)',
          fg: '#ffffff',
          soft: 'rgb(var(--primary-soft) / <alpha-value>)',
        },
        navy: '#1D3557',
        // Status + article colours are theme tokens so text stays WCAG AA in light and dark (audit P2-04).
        teal: 'rgb(var(--c-teal) / <alpha-value>)',
        info: 'rgb(var(--c-info) / <alpha-value>)',
        warn: 'rgb(var(--c-warn) / <alpha-value>)',
        success: 'rgb(var(--c-teal) / <alpha-value>)',
        danger: 'rgb(var(--c-danger) / <alpha-value>)',
        // Article gender colors
        der: 'rgb(var(--c-der) / <alpha-value>)',
        die: 'rgb(var(--c-die) / <alpha-value>)',
        das: 'rgb(var(--c-das) / <alpha-value>)',
      },
      fontFamily: {
        display: ['"Plus Jakarta Sans Variable"', 'Sora', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        sans: ['"Inter Variable"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        xl: '1rem',
        '2xl': '1.25rem',
        '3xl': '1.75rem',
      },
      boxShadow: {
        soft: '0 2px 8px -2px rgb(0 0 0 / 0.08), 0 4px 24px -8px rgb(0 0 0 / 0.10)',
        lift: '0 8px 30px -6px rgb(0 0 0 / 0.18)',
      },
      keyframes: {
        'fade-in': { from: { opacity: '0' }, to: { opacity: '1' } },
        shake: {
          '0%,100%': { transform: 'translateX(0)' },
          '20%,60%': { transform: 'translateX(-6px)' },
          '40%,80%': { transform: 'translateX(6px)' },
        },
      },
      animation: {
        'fade-in': 'fade-in 0.3s ease-out',
        shake: 'shake 0.4s ease-in-out',
      },
    },
  },
  plugins: [],
} satisfies Config;
