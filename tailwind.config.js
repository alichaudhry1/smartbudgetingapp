/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#eefdf8',
          100: '#cff8ec',
          200: '#a0efda',
          300: '#69e2c5',
          400: '#38cdb0',
          500: '#1fb59d',
          600: '#159184',
          700: '#14746c',
          800: '#135e59',
          900: '#114e4a'
        }
      }
    },
  },
  plugins: [],
}


