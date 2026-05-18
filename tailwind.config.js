/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        cyber: {
          primary: '#0EA5E9',
          primaryDark: '#0284C7',
          primaryLight: '#E0F2FE',
          bg: '#F8FAFC',
          surface: '#FFFFFF',
          text: '#0F172A',
          textSoft: '#64748B',
          border: '#E2E8F0',
          dark: '#0F172A',
          darkText: '#E2E8F0',
          success: '#10B981',
          warning: '#F59E0B',
          error: '#EF4444',
          accent: '#6366F1',
        },
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      boxShadow: {
        card: '0 1px 3px 0 rgb(15 23 42 / 0.06), 0 1px 2px -1px rgb(15 23 42 / 0.06)',
        cardHover: '0 10px 25px -5px rgb(14 165 233 / 0.15), 0 8px 10px -6px rgb(14 165 233 / 0.1)',
      },
    },
  },
  plugins: [],
}
