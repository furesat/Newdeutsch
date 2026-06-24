import type { Config } from 'tailwindcss';
export default { content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}', './lib/**/*.{ts,tsx}'], theme: { extend: { colors: { ink: '#121826', aura: '#7c3aed', mint: '#10b981' }, boxShadow: { glow: '0 0 80px rgba(124,58,237,.25)' } } }, plugins: [] } satisfies Config;
