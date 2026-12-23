/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./components/**/*.{ts,tsx}', './app/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // Same grey as the studio backdrop in foto.jpg, so the portrait has no visible edge.
        mist: '#F5F5F5',
        ink: '#12302B',
        moss: '#4A635D',
        jade: { DEFAULT: '#0B6B57', pale: '#CFE5DC', deep: '#0A3F35' },
        huipil: '#C81E6A',
      },
      fontFamily: { sans: ['var(--font-archivo)', 'system-ui', 'sans-serif'] },
    },
  },
  plugins: [],
}
