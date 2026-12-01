/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        darkbg: '#0b0e17',
        cardbg: '#121624',
        panelbg: '#161b2c',
      }
    },
  },
  plugins: [],
}
