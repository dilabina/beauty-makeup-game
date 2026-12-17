/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        pink: {
          50: '#fff0f5',
          100: '#ffd1dc',
          200: '#ffb3c6',
          300: '#ff8ea7',
          400: '#ff6b8b',
          500: '#f05273',
          600: '#e03a60',
          700: '#c22349',
          800: '#9e1b3b',
          900: '#7a142e',
        },
        rose: {
          50: '#fff5f7',
          100: '#ffe4ea',
          200: '#fecdd7',
          300: '#fea3b7',
          400: '#fb7185',
          500: '#f43f5e',
          600: '#e11d48',
          700: '#be123c',
        },
        peach: {
          50: '#fff7f2',
          100: '#ffeade',
          200: '#ffd2bd',
          300: '#ffb7a1',
          400: '#f78361',
        }
      },
      fontFamily: {
        heading: ['Quicksand', 'sans-serif'],
        sans: ['Plus Jakarta Sans', 'sans-serif'],
        display: ['Playfair Display', 'serif']
      }
    },
  },
  plugins: [],
}
