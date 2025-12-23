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
        'brand-blue': '#1c38ea',   // The bright CTA button
        'brand-blue-dark': '#0a1a81', // Darker blue for hover states
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      }
    },
  },
  plugins: [],
}

