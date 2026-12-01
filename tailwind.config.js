/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          dark: '#090d16',
          panel: '#111827',
          card: '#161f33',
          purple: '#8b5cf6',
          emerald: '#10b981',
          sky: '#0ea5e9',
        }
      }
    },
  },
  plugins: [],
};
