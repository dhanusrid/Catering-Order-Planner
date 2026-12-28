/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        cream: {
          50: '#FDFBF7',
          100: '#FAF7F2',
          200: '#F2ECE1',
          300: '#E5DAC8',
        },
        forest: {
          50: '#ECFDF5',
          100: '#D1FAE5',
          600: '#2D6A4F',
          700: '#1B4332',
          800: '#143628',
          900: '#0C2219',
        },
        accent: {
          50: '#FFF7ED',
          100: '#FFEDD5',
          500: '#EA580C',
          600: '#D97706',
          700: '#C2410C',
        },
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 4px 24px -4px rgba(27, 67, 50, 0.08)',
        card: '0 10px 30px -10px rgba(27, 67, 50, 0.1)',
      },
    },
  },
  plugins: [],
};
