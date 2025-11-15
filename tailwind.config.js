/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        'soft-pink': '#FADADD',
        'soft-beige': '#F5EBDD',
        'soft-cream': '#FFF8F2',
        'accent-pink': '#F6A6C1',
      },
      backdropBlur: {
        xs: '2px',
      },
    },
  },
  plugins: [],
};
