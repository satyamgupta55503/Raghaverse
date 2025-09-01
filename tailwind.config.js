/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      animation: {
        'spin-slow': 'spin 20s linear infinite',
        'spin-reverse': 'spin 15s linear infinite reverse',
        'float': 'float 6s ease-in-out infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
        'fade-in': 'fade-in 0.8s ease-out',
        'galaxy-rotate': 'galaxyRotate 60s linear infinite',
        'star-twinkle': 'starTwinkle 2s ease-in-out infinite',
        'nebula-flow': 'nebulaFlow 8s ease-in-out infinite',
        'warp-speed': 'warpSpeed 3s ease-in-out infinite',
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'space-nebula': 'radial-gradient(ellipse at center, rgba(156, 39, 176, 0.3) 0%, rgba(0, 188, 212, 0.2) 50%, transparent 100%)',
      },
      colors: {
        'space': {
          'dark': '#0a0a0f',
          'medium': '#1a1a2e',
          'light': '#16213e',
        },
        'neon': {
          'cyan': '#00bcd4',
          'purple': '#9c27b0',
          'pink': '#e91e63',
          'green': '#00e676',
          'yellow': '#ffd700',
        }
      },
      fontFamily: {
        'space': ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'neon': '0 0 20px currentColor, 0 0 40px currentColor, 0 0 60px currentColor',
        'space': '0 25px 50px -12px rgba(0, 188, 212, 0.25)',
      }
    },
  },
  plugins: [],
};
