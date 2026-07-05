/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          950: '#0E0F11',
          900: '#181A1F',
          800: '#22252B',
          700: '#2C2F36',
        },
        ivory: '#FAF8F4',
        paper: '#F6F5F2',
        rust: {
          DEFAULT: '#E67E22',
          dim: '#B8621A',
        },
        gold: {
          DEFAULT: '#D4A017',
          dim: '#A87E12',
        },
        sage: {
          DEFAULT: '#8BA888',
          dim: '#6E8A6B',
        },
        // Used sparingly in the Hero's name gradient and ambient glow accents.
        violet: {
          DEFAULT: '#8B6FE0',
          dim: '#6E54B8',
        },
        blush: {
          DEFAULT: '#E0709A',
          dim: '#B85780',
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        body: ['"General Sans"', '"Inter"', 'sans-serif'],
        mono: ['"Space Mono"', 'monospace'],
      },
      letterSpacing: {
        tightest: '-0.04em',
        wideish: '0.14em',
      },
    },
  },
  plugins: [],
};
