/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#1E4E8C", // гос-синий
        primaryDark: "#153A68",
        accent: "#E31E24",   // акцентный красный
      },
      borderRadius: {
        xl: "1rem",
        '2xl': "1.5rem",
      }
    },
  },
  plugins: [],
};