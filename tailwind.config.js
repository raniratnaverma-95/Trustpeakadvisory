/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#E8F1FB',
          100: '#F0FDF4',
          200: '#BBF7D0',
          600: '#16A34A',
          700: '#16A34A',
          800: '#15803D',
          900: '#0B2545',
        },
        navy: {
          700: '#13315C',
          900: '#0B2545',
        },
        sky: {
          50: '#E8F1FB',
        },
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
