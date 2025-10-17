/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        teslaBlack: "#0b0b0b",
        teslaGray: "#171a20",
        teslaWhite: "#f5f5f5"
      }
    }
  },
  plugins: []
};
