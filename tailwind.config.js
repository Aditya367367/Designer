/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        "primary-main": "#FF6B00",
        "secondary-main": "#FF0080",
      },
      fontFamily: {
        maven: ["'Maven Pro'", "sans-serif"],
      },
    },
  },
  plugins: [],
};
