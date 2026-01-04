/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        background: {
          dark: '#0A0A0A',
          light: '#121212'
        },
        primary: {
          50: '#E6F8FF',
          100: '#CCF1FF',
          200: '#99E3FF',
          300: '#66D5FF',
          400: '#33C7FF',
          500: '#00AEEF', // Neo-Electric Blue
          600: '#008BC0',
          700: '#006890',
          800: '#004560',
          900: '#002330',
        },
        secondary: {
          50: '#F4F2FF',
          100: '#E9E5FF',
          200: '#D3CBFE',
          300: '#BDB1FD',
          400: '#A797FC',
          500: '#917DFB', // Electric Ultraviolet
          600: '#7464C9',
          700: '#574B97',
          800: '#3A3264',
          900: '#1D1932',
        },
        success: {
          500: '#10B981',
        },
        warning: {
          500: '#F59E0B',
        },
        error: {
          500: '#EF4444',
        },
        neutral: {
          50: '#FFFFFF',
          100: '#F5F5F5',
          200: '#E5E5E5',
          300: '#D4D4D4',
          400: '#A3A3A3',
          500: '#737373',
          600: '#525252',
          700: '#404040',
          800: '#262626',
          900: '#171717',
        },
      },
      fontFamily: {
        'monument': ['Monument Extended', 'sans-serif'],
        'sans': ['Inter', 'sans-serif'],
      },
      spacing: {
        '18': '4.5rem',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        glow: {
          '0%': { 
            boxShadow: '0 0 5px rgba(0, 174, 239, 0.3), 0 0 10px rgba(0, 174, 239, 0.2)', 
            filter: 'brightness(1)'
          },
          '100%': { 
            boxShadow: '0 0 10px rgba(0, 174, 239, 0.5), 0 0 20px rgba(0, 174, 239, 0.3)', 
            filter: 'brightness(1.1)'
          },
        }
      },
      boxShadow: {
        'neon': '0 0 5px rgba(0, 174, 239, 0.5), 0 0 10px rgba(0, 174, 239, 0.3)',
        'neon-strong': '0 0 10px rgba(0, 174, 239, 0.7), 0 0 20px rgba(0, 174, 239, 0.5)',
        'neumorphic-dark': '5px 5px 10px #080808, -5px -5px 10px #161616',
      },
      backdropBlur: {
        xs: '2px',
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
      },
    },
  },
  plugins: [],
};