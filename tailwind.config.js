/** @type {import('tailwindcss').Config} */
import { heroui } from "@heroui/react";
module.exports = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx}",
    "./node_modules/@heroui/theme/dist/**/*.{js,ts,mjs}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-jakarta)", "system-ui", "sans-serif"],
      },
      colors: {
        brand: {
          crimson: "#D91B42",
          crimsonDark: "#B91538",
          ink: "#141417",
          canvas: "#FAF9F6",
        },
      },
    },
  },
  plugins: [heroui()],
};
