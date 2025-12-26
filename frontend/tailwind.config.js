/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#000000',
        secondary: '#1a1a1a',
        accent: '#ef4444',
        danger: '#dc2626',
        success: '#10b981',
        warning: '#f59e0b',
        light: '#f3f4f6',
      }
    },
  },
  plugins: [],
}
