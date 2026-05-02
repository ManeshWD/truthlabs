import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        accent: '#1A3E7A',
        'accent-hover': '#122D5E',
        'surface-dark': '#0E1117',
        'surface-alt': '#F4F4F4',
        'fg-primary': '#0E1117',
        'fg-secondary': '#393C41',
        'fg-tertiary': '#5C5E62',
        'fg-placeholder': '#8E8E8E',
        'border-light': '#EEEEEE',
        'border-mid': '#D0D1D2',
      },
      fontFamily: {
        sans: ['"DM Sans"', '-apple-system', 'BlinkMacSystemFont', 'Arial', 'sans-serif'],
      },
      maxWidth: {
        site: '1280px',
      },
    },
  },
  plugins: [],
};

export default config;
