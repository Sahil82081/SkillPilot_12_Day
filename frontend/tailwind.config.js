/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{js,jsx,ts,tsx}', './public/index.html'],
  theme: {
    extend: {
      boxShadow: {
        card: '0 10px 28px -12px rgba(15, 23, 42, 0.14)',
      },
    },
  },
  plugins: [],
};
