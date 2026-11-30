/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        gold: { DEFAULT: '#FFD000', deep: '#FFB800' },
        ink: { DEFAULT: '#080808', surface: '#151515' },
      },
      fontFamily: {
        display: ['"Pricedown Bl"', 'Teko', 'Impact', 'sans-serif'],
        cond: ['"Pricedown Bl"', 'Teko', 'Impact', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
