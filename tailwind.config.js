/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        base: '#000000',
        primary: '#AEFF00',
        secondary: '#FF00C1',
        tertiary: '#00F0C0',
        supporting: '#d4ff66',
      },
      fontFamily: {
        sans: ['Poppins', 'Inter', 'sans-serif'],
        anton: ['Anton', 'sans-serif'],
        pacifico: ['Pacifico', 'cursive'],
        extenda: ['Extenda20Micro', 'Anton', 'sans-serif'],
        homemade: ['HomemadeApple', 'Pacifico', 'cursive'],
        cyberpunk: ['Cyberpunk', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
