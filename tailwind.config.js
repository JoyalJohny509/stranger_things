/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        'stranger': ['"Benguiat"', 'serif'], // Fallback or imported font
      },
      colors: {
        'wall-beige': '#f5f5dc',
      },
      backgroundImage: {
        'brick-pattern': "url('https://www.transparenttextures.com/patterns/aged-brick.png')",
      },
      animation: {
        'flicker': 'flicker 0.5s infinite',
        'breath-fast': 'breath 1s ease-in-out',
      },
      keyframes: {
        flicker: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.1' },
        },
        breath: {
          '0%': { opacity: '0.2', transform: 'scale(1)' },
          '50%': { opacity: '1', transform: 'scale(1.2)' },
          '100%': { opacity: '0.2', transform: 'scale(1)' },
        }
      }
    },
  },
  plugins: [],
}
