/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      colors: {
        orange: {
          500: '#FF7A00',
        },
        slate: {
          900: '#0b1f3a',
        }
      }
    },
  },
  plugins: [],
}
