/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: '#FAF9F6', // Off-white / Cream
        primary: '#1A1A1A',    // Charcoal Black
        accent: '#B2A46C',     // Gold/Olive
        surface: '#E7E3D7',    // Light Taupe
        gold: {
          light: '#D4C9A1',
          DEFAULT: '#B2A46C',
          dark: '#8E8256',
        }
      },
      fontFamily: {
        heading: ['Montserrat', 'sans-serif'],
        drama: ['"Cormorant Garamond"', 'serif'],
        data: ['Inter', 'sans-serif'],
      },
      borderRadius: {
        '2xl': '2rem',
        '3xl': '3rem',
      }
    },
  },
  plugins: [],
}
