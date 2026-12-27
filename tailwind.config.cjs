/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    fontFamily: {
      display: ['Georgia'],
      title: ['Jost Variable', 'Century Gothic', 'sans-serif'],
      body: ['"Source Sans 3 Variable"', 'Segoe UI', 'sans-serif'],
    },
    extend: {
      colors: {
        brand: {
          ground: '#DAD6F8',
          panel: '#FBFAFE',
          // These two change with the numerology on screen. See index.css and NumerologyShell.
          accent: 'rgb(var(--brand-accent) / <alpha-value>)',
          tint: 'rgb(var(--brand-tint) / <alpha-value>)',
          line: '#D5CFEA',
          ink: '#291334',
          muted: '#5C4D6B',
          crisis: '#A3204F',
          'crisis-soft': '#F6CBD8',
        },
      },
    },
  },
  daisyui: {
    logs: false,
    themes: ['cupcake'],
  },
  plugins: [require('@tailwindcss/typography'), require('daisyui')],
}
