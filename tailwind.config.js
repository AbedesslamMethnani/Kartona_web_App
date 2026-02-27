/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'kartona-blue': '#2563eb',
        'kartona-green': '#10b981',
        'tunisian-red': '#e30613',
        'tunisian-blue': '#14213d',
      },
      fontFamily: {
        'tunisian': ['Arial', 'Segoe UI', 'sans-serif'],
      },
      animation: {
        'price-pulse': 'pulse 1.5s ease-in-out infinite',
      }
    },
  },
  plugins: [],
}