import type { Config } from 'tailwindcss';

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: [
          'Geist',
          'Satoshi',
          'Avenir Next',
          '-apple-system',
          'BlinkMacSystemFont',
          'Segoe UI',
          'system-ui',
          'sans-serif'
        ],
        mono: ['JetBrains Mono', 'IBM Plex Mono', 'SFMono-Regular', 'ui-monospace', 'Menlo', 'monospace']
      }
    }
  },
  plugins: []
} satisfies Config;
