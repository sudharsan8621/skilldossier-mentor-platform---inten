/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      boxShadow: {
        soft: "0 10px 25px -10px rgba(0,0,0,0.2)"
      },
      borderRadius: {
        '2xl': '1.25rem',
        '3xl': '1.5rem'
      }
    },
  },
  plugins: [],
};