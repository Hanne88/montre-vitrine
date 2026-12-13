/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#070708',
        charcoal: '#101113',
        silver: '#d5d8de',
        steel: '#9aa0a8',
      },
      fontFamily: {
        sans: ['"Inter Variable"', 'Geist', 'Helvetica Neue', 'Helvetica', 'Arial', 'sans-serif'],
        display: ['"Cormorant Garamond"', '"Palatino Linotype"', 'Palatino', 'Georgia', 'serif'],
      },
    },
  },
  plugins: [],
}
