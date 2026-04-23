/** @type {import('tailwindcss').Config} */
const withMT = require("@material-tailwind/react/utils/withMT");
module.exports = withMT({
  darkMode: "class",
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        'primary': '#68DCB5',
        'secondary': '#737B8B',
        'dark': '#01221A',
        'dark1': '#27403F',
        'purple': '#6D3BE5'
      },
      backgroundColor: {
        'purple': '#6D3BE5'
      },
      backgroundImage: {
        'alert-pattern': "linear-gradient(271deg, #F26538 31.3%, #F92222 97.93%)",
        'light-pattern': "linear-gradient(90deg, rgba(255, 255, 255, 0.53) 9.25%, rgba(255, 255, 255, 0.24) 46.23%, rgba(255, 255, 255, 0.53) 96.9%)",
        'box-pattern': "linear-gradient(79deg, rgba(255, 255, 255, 0.80) 6.84%, rgba(255, 255, 255, 0.00) 49.62%, rgba(255, 255, 255, 0.80) 89.42%)",
        'box-pattern2': "linear-gradient(219deg, rgba(34,34,34,255) 40%, rgba(45,45,45,255) 70%)"
      },
    },
  },
  plugins: [],
})

