import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/**/*.{js,ts,jsx,tsx}',
    './app/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        white: '#FFFFFF', // primary background
        burgundy: '#4A1725', // brand primary
        ivory: '#F5F0E8', // secondary backgrounds
        espresso: '#211A18', // main typography
        champagne: '#B49A78', // subtle accents
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'serif'], // primary headings
        sans: ['Manrope', 'sans-serif'], // body & UI
      },
    },
  },
  plugins: [],
};

export default config;
