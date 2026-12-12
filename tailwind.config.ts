import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        obsidian: '#171916',
        surface: '#242820',
        'surface-2': '#1D201B',
        ivory: '#F1F0E8',
        olive: '#A2A88D',
        beige: '#D5D0BD',
        muted: '#92958C'
      },
      borderColor: {
        DEFAULT: 'rgba(213, 208, 189, 0.12)',
        strong: 'rgba(213, 208, 189, 0.28)'
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
        display: ['var(--font-manrope)', 'var(--font-inter)', 'sans-serif'],
        serif: ['var(--font-playfair)', 'Georgia', 'serif']
      },
      letterSpacing: {
        label: '0.22em'
      },
      maxWidth: {
        page: '76rem'
      }
    }
  },
  plugins: []
};

export default config;
