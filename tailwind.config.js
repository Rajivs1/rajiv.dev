/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ['selector', '[data-theme="night"]'],
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        room: {
          bg: '#080A12',
          surface: '#111827',
          secondary: '#1F2937',
          purple: '#8B5CF6',
          blue: '#38BDF8',
          cyan: '#22D3EE',
          text: '#F8FAFC',
          muted: '#94A3B8',
        },
      },
      fontFamily: {
        sans: ['Quicksand', 'Inter', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
      },
    },
  },
  plugins: [],
};
