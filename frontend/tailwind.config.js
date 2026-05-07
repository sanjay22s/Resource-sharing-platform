export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      boxShadow: {
        glass: "0 24px 80px rgba(15, 23, 42, 0.12)",
        glow: "0 20px 60px rgba(37, 99, 235, 0.25)",
      },
      colors: {
        brand: {
          50: "#eff6ff",
          100: "#dbeafe",
          500: "#2563eb",
          600: "#0b5cff",
          700: "#0648d6",
          950: "#081532",
        },
      },
    },
  },
  plugins: [require("@tailwindcss/forms")],
};
