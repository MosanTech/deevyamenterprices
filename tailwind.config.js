/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ivory: '#FBF7EF',
        cream: '#F3EBDB',
        sand: '#E6D9BF',
        forest: { DEFAULT: '#1F3B2D', deep: '#162B21', soft: '#2F5441' },
        bark: { DEFAULT: '#3A2A1E', soft: '#6B5744' },
        gold: { DEFAULT: '#B8934A', light: '#D6B878', deep: '#8F6F32' },
      },
      fontFamily: {
        serif: ['"Fraunces"', 'Georgia', 'serif'],
        sans: ['"DM Sans"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 10px 30px -12px rgba(58,42,30,.25)',
        lift: '0 24px 50px -20px rgba(31,59,45,.35)',
      },
    },
  },
  plugins: [],
}
