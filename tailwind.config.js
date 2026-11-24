/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        temple: {
          50: '#FBF7F0',
          100: '#F5EDDE',
          200: '#EADCC2',
          300: '#DCC49C',
          400: '#C9A468',
          500: '#B98B45',
          600: '#A36F35',
          700: '#85552C',
          800: '#6B4327',
          900: '#4A2E1D',
          950: '#2E1B11',
        },
        maroon: {
          50: '#FBF3F1',
          100: '#F5E2DE',
          200: '#EAC4BC',
          300: '#DA9A8D',
          400: '#C4685A',
          500: '#A84438',
          600: '#8E3229',
          700: '#752722',
          800: '#5C211E',
          900: '#421815',
          950: '#2A0F0D',
        },
        sandal: {
          50: '#FBF8F2',
          100: '#F5EDDD',
          200: '#EBD9B8',
          300: '#DEBF88',
          400: '#CFA25D',
          500: '#BF8842',
          600: '#A06C35',
          700: '#7F552D',
          800: '#5E3F24',
          950: '#33200F',
        },
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'serif'],
        body: ['"Jost"', 'sans-serif'],
      },
      letterSpacing: {
        widest2: '0.35em',
      },
      keyframes: {
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        'rise-in': {
          '0%': { opacity: '0', transform: 'translateY(28px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'lotus-bloom': {
          '0%, 100%': { transform: 'scale(1) rotate(0deg)' },
          '50%': { transform: 'scale(1.06) rotate(1.5deg)' },
        },
        'diya-flicker': {
          '0%, 100%': { opacity: '1', transform: 'scale(1)' },
          '45%': { opacity: '0.85', transform: 'scale(0.97)' },
          '70%': { opacity: '0.95', 'transform': 'scale(1.03)' },
        },
        'mandala-spin': {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },
        'marquee-up': {
          '0%': { transform: 'translateY(0)' },
          '100%': { transform: 'translateY(-50%)' },
        },
        'marquee-down': {
          '0%': { transform: 'translateY(-50%)' },
          '100%': { transform: 'translateY(0)' },
        },
      },
      animation: {
        'marquee-up': 'marquee-up 36s linear infinite',
        'marquee-down': 'marquee-down 40s linear infinite',
      },
    },
  },
  plugins: [],
};
