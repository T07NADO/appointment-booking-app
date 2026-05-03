/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: { sans: ["DM Sans", "sans-serif"] },
      colors: {
        brand: {
          DEFAULT: "#B04828",
          dark: "#8B3820",
          light: "#FAE8E3",
        },
        surface: "#F4EEE8",
      },
    },
  },
  plugins: [],
}

