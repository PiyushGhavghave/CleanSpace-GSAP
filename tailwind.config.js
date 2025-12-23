/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'brand-bg': '#EFF4F9',     // The exact light blue-grey from your screenshot
        'brand-text': '#001A72',   // The deep blue text
        'brand-blue': '#0047FF',   // The bright CTA button
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      }
    },
  },
  plugins: [],
}

