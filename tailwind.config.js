/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        ink: {
          950: '#08080a',
          900: '#0d0d10',
          800: '#141418',
          700: '#1c1c22',
          600: '#26262e',
          500: '#3a3a44',
          400: '#5a5a66',
          300: '#8a8a96',
          200: '#b8b8c0',
          100: '#e6e6ea',
        },
        neon: {
          DEFAULT: '#ffe600',
          50: '#fffbe6',
          100: '#fff5b3',
          200: '#ffeb66',
          300: '#ffe600',
          400: '#e6cf00',
          500: '#b3a300',
        },
        blood: {
          50: '#fff0f0',
          100: '#ffdede',
          200: '#ffb8b8',
          300: '#ff7a7a',
          400: '#ff3b3b',
          500: '#e60000',
          600: '#b30000',
          700: '#800000',
          800: '#4d0000',
          900: '#1a0000',
        },
      },
      fontFamily: {
        display: ['"Bebas Neue"', 'Impact', 'sans-serif'],
        heading: ['"Oswald"', 'sans-serif'],
        body: ['"Inter"', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        'tightest': '-0.04em',
        'wider-2': '0.2em',
      },
      spacing: {
        '4.5': '1.125rem',
        '5.5': '1.375rem',
      },
      transitionDuration: {
        '400': '400ms',
      },
      animation: {
        'pulse-ring': 'pulseRing 2s cubic-bezier(0.215, 0.61, 0.355, 1) infinite',
        'float': 'float 6s ease-in-out infinite',
        'marquee': 'marquee 30s linear infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
        'slide-up': 'slideUp 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'fade-in': 'fadeIn 0.8s ease forwards',
      },
      keyframes: {
        pulseRing: {
          '0%': { transform: 'scale(0.8)', opacity: '0.8' },
          '80%, 100%': { transform: 'scale(2.2)', opacity: '0' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        glow: {
          '0%': { boxShadow: '0 0 8px rgba(255,230,0,0.4)' },
          '100%': { boxShadow: '0 0 24px rgba(255,230,0,0.8)' },
        },
        slideUp: {
          '0%': { transform: 'translateY(40px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
      },
    },
  },
  plugins: [],
};
