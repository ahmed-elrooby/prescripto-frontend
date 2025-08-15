/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/components/**/*.{js,ts,jsx,tsx}",
    // if using app directory
    "./src/app/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors:{
        primary:"#5F6FFF",
        secondary:"#4B5563",
        bg:"#EAEFFF"
      }
    },
  },
  plugins: [],
};
