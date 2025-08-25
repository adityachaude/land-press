/** @type {import('tailwindcss').Config} */
module.exports = {
  parser: "postcss-scss",
  content: ["*/*.html", "*.html", "*/*/*.html", "*/*/*/*.html"],
  theme: {
    extend: {
      fontFamily: {
        jakarta: ['"Plus Jakarta Sans"', 'sans-serif'],
      },},
  },
  plugins: [require("@tailwindcss/forms"), require('@tailwindcss/aspect-ratio'),],
};
