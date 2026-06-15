/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      maxWidth: {
        site: "1400px",
      },
      colors: {
        ink: "#111111",
        paper: "#ffffff",
        canvas: "#f4f2ee",
        muted: "#6b6b6b",
        line: "#e7e3dd",
      },
      fontFamily: {
        helvetica: ['"Helvetica Neue"', "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};