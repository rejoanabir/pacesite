/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        ink: '#0F172A',
        slateBody: '#475569',
        slateMuted: '#64748B',
        surface: '#F8FAFC',
        line: '#E2E8F0',
        cobalt: '#2563EB',
        cyanAccent: '#0891B2',
        amberCta: '#F59E0B',
        amberHover: '#D97706',
        whatsapp: '#16A34A',
        whatsappBright: '#22C55E',
      },
      fontFamily: {
        heading: ['var(--font-outfit)', 'Outfit', 'sans-serif'],
        sans: ['var(--font-dmsans)', '"DM Sans"', 'sans-serif'],
        mono: ['monospace'],
        num: ['var(--font-outfit)', 'Outfit', 'sans-serif'],
      },
      maxWidth: {
        container: '1200px',
      },
      boxShadow: {
        'card-soft': '0 1px 2px rgba(15, 23, 42, 0.04), 0 8px 24px -12px rgba(15, 23, 42, 0.08)',
        'card-cobalt': '0 0 0 1px rgba(37, 99, 235, 0.25), 0 12px 32px -12px rgba(37, 99, 235, 0.14)',
        'wa-float': '0 8px 24px -4px rgba(22, 163, 74, 0.35)',
      },
    },
  },
  plugins: [],
};
