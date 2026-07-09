/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        primary: { DEFAULT: '#0B6E4F', dark: '#084d38', light: '#0f8a64' },
        secondary: { DEFAULT: '#A7F432', dark: '#8ed620' },
        surface: '#F8FAFC',
        ink: '#1E293B',
      },
      fontFamily: {
        display: ['Poppins', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
      },
      boxShadow: {
        card: '0 4px 24px -4px rgba(11, 110, 79, 0.12)',
        'card-hover': '0 12px 32px -8px rgba(11, 110, 79, 0.24)',
      },
      keyframes: {
        fadeIn: { '0%': { opacity: 0 }, '100%': { opacity: 1 } },
        slideUp: { '0%': { opacity: 0, transform: 'translateY(24px)' }, '100%': { opacity: 1, transform: 'translateY(0)' } },
      },
      animation: {
        fadeIn: 'fadeIn 0.6s ease-out both',
        slideUp: 'slideUp 0.6s ease-out both',
      },
    },
  },
  plugins: [],
}
