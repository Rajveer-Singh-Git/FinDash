/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        navy: { 800: '#1e293b', 900: '#0f172a' },
        emerald: { 500: '#10b981' },
        rose: { 500: '#f43f5e' },
        amber: { 500: '#f59e0b' },
      }
    },
  },
  plugins: [],
}