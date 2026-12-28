/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ivory: '#FAF8F3',
        cream: '#EAE4D9',
        sand: '#D8CDB8',
        forest: { DEFAULT: '#174638', deep: '#12382E', soft: '#205846' },
        heading: '#182D28',
        bark: { DEFAULT: '#263B35', soft: '#53655F' },
        gold: { DEFAULT: '#C4A36A', light: '#D9C89F', deep: '#826638' },
        ocean: '#0089AC',
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"DM Sans"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 8px 24px -14px rgba(24,45,40,.16)',
        lift: '0 16px 32px -20px rgba(23,70,56,.22)',
      },
    },
  },
  plugins: [],
}
