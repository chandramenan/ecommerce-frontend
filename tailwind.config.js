/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: "#14213D",
          50: "#EEF1F7",
          100: "#D6DCEA",
          200: "#AEB9D4",
          300: "#8695BE",
          400: "#5E72A8",
          500: "#3B4E85",
          600: "#233766",
          700: "#14213D",
          800: "#0D1729",
          900: "#070D17",
        },
        sand: {
          DEFAULT: "#FAF7F2",
          100: "#FFFFFF",
          200: "#FAF7F2",
          300: "#F1EADD",
          400: "#E5D9C4",
        },
        marigold: {
          DEFAULT: "#F2A93B",
          100: "#FDF0DA",
          200: "#FADFAF",
          300: "#F7CD84",
          400: "#F4BB5A",
          500: "#F2A93B",
          600: "#D68A1A",
          700: "#A96A13",
        },
        teal: {
          DEFAULT: "#0F6E5E",
          50: "#E4F3F0",
          100: "#BFE3DB",
          500: "#0F6E5E",
          600: "#0B5548",
          700: "#083D34",
        },
        clay: "#C4573B",
      },
      fontFamily: {
        display: ["'Fraunces'", "serif"],
        body: ["'Inter'", "sans-serif"],
        mono: ["'JetBrains Mono'", "monospace"],
      },
      boxShadow: {
        card: "0 1px 2px rgba(20,33,61,0.06), 0 8px 24px -8px rgba(20,33,61,0.12)",
      },
      borderRadius: {
        xl2: "1.25rem",
      },
    },
  },
  plugins: [],
};
