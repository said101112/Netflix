/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        vimo: {
          bg: '#0a0a0f',
          card: '#141419',
          surface: '#1a1a22',
          hover: '#22222d',
          border: '#2a2a36',
          brand: '#4da3ff',
          'brand-light': '#7dbbff',
          'brand-dark': '#2b7fd4',
          accent: '#e5484d',
          'accent-hover': '#f26669',
          primary: '#ededef',
          secondary: '#8b8b96',
          muted: '#55555e',
        }
      },
    },
  },
  plugins: [],
};
