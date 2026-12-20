/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        editorial: ['"Cormorant Garamond"', '"Noto Serif TC"', 'Georgia', 'serif'],
      },
      colors: {
        parchment: {
          50: '#FFFDF7',
          100: '#F9F4E8',
          200: '#F2E8D2',
          300: '#E6D6B5',
          400: '#D4BC8B',
        },
        ink: {
          900: '#1D2432',
          700: '#3B4252',
          500: '#646D7A',
        },
        cordon: {
          navy: '#14213D',
          dark: '#1D3557',
          blue: '#264673',
          light: '#4A6FA5',
        },
        lemon: {
          50: '#FEFCE8',
          100: '#FBF3CC',
          200: '#F6E39C',
          300: '#EED06B',
          400: '#E5B940',
          500: '#CE9B24',
        },
        caramel: {
          DEFAULT: '#A65A2E',
          dark: '#7C3F1E',
          light: '#C97B4B',
        },
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(8px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        floatSlow: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-5px)' },
        },
        whisk: {
          '0%, 100%': { transform: 'rotate(-8deg) scale(1)' },
          '50%': { transform: 'rotate(8deg) scale(1.03)' },
        },
        shiver: {
          '0%, 100%': { transform: 'translateX(0)' },
          '25%': { transform: 'translateX(-2px)' },
          '75%': { transform: 'translateX(2px)' },
        },
        ovenGlow: {
          '0%, 100%': { filter: 'drop-shadow(0 0 12px rgba(201, 123, 75, 0.35))' },
          '50%': { filter: 'drop-shadow(0 0 24px rgba(201, 123, 75, 0.7))' },
        },
      },
      animation: {
        fadeIn: 'fadeIn 0.45s cubic-bezier(0.22, 1, 0.36, 1) forwards',
        floatSlow: 'floatSlow 4.5s ease-in-out infinite',
        whisk: 'whisk 0.25s infinite ease-in-out',
        shiver: 'shiver 0.15s infinite ease-in-out',
        ovenGlow: 'ovenGlow 2.4s infinite ease-in-out',
      },
    },
  },
  plugins: [],
};
