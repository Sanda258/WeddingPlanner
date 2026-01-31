/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Vintage pastel color palette
        vintage: {
          pink: {
            50: '#fef5f7',
            100: '#fce8ed',
            200: '#fad1db',
            300: '#f5a6b9',
            400: '#ed7492',
            500: '#e0486d',
            600: '#cc2e5a',
            700: '#ab234a',
            800: '#8e2143',
            900: '#781f3e',
          },
          sage: {
            50: '#f6f7f5',
            100: '#e8ebe6',
            200: '#d2d9ce',
            300: '#adb9a7',
            400: '#87977e',
            500: '#6b7c62',
            600: '#54634e',
            700: '#444f40',
            800: '#394136',
            900: '#2f362d',
          },
          lavender: {
            50: '#f9f7fc',
            100: '#f2eef9',
            200: '#e7dff4',
            300: '#d5c4ea',
            400: '#bda0dc',
            500: '#a67dcb',
            600: '#9061b8',
            700: '#7a4fa0',
            800: '#664386',
            900: '#55396f',
          },
          cream: {
            50: '#fdfcfb',
            100: '#faf8f5',
            200: '#f5f1e9',
            300: '#ede5d6',
            400: '#e1d3ba',
            500: '#d3bd9d',
            600: '#c2a67f',
            700: '#a78964',
            800: '#8a7154',
            900: '#715e47',
          },
        },
      },
      fontFamily: {
        serif: ['Playfair Display', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Cormorant Garamond', 'serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease-in forwards',
        'fade-in-up': 'fadeInUp 0.8s ease-out forwards',
        'slide-in': 'slideIn 0.5s ease-out forwards',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        fadeInUp: {
          '0%': {
            opacity: '0',
            transform: 'translateY(20px)',
          },
          '100%': {
            opacity: '1',
            transform: 'translateY(0)',
          },
        },
        slideIn: {
          '0%': {
            transform: 'translateX(-100%)',
          },
          '100%': {
            transform: 'translateX(0)',
          },
        },
      },
      boxShadow: {
        'soft': '0 2px 15px rgba(0, 0, 0, 0.08)',
        'soft-lg': '0 10px 40px rgba(0, 0, 0, 0.1)',
      },
    },
  },
  plugins: [],
}
