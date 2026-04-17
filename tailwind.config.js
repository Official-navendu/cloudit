/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#5589c4',
        accent: '#e9f2ff',
      },
      fontFamily: {
        montserrat: ['Montserrat', 'sans-serif'],
      },
      boxShadow: {
        premium: '0 16px 50px rgba(22, 47, 78, 0.12)',
        glow: '0 10px 35px rgba(85, 137, 196, 0.3)',
      },
    },
  },
  plugins: [],
}
