/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        obsidian: '#111111',
        charcoal: '#1C1C1C',
        gold: '#E8B84A',
      },
    },
  },
  plugins: [],
};
