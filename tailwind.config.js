/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        obsidian: '#07060b',
        'obsidian-2': '#100d17',
        plum: '#110a1f',
        stone: '#ebe5d9',
        'stone-2': '#e0d8c8',
        bone: '#f5f0e7',
        ink: '#0e0c15',
        'muted-dark': '#948ca8',
        'muted-stone': '#575066',
        violet: {
          DEFAULT: '#a77dff',
          bright: '#cdb4ff',
          deep: '#5a24d6',
        },
        mint: '#6ef2b8',
      },
      fontFamily: {
        display: ['Syne', 'sans-serif'],
        serif: ['Instrument Serif', 'Georgia', 'serif'],
        sans: ['Inter Tight', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
    },
  },
  plugins: [],
};
