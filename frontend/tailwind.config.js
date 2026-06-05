/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        privio: {
          ink: "#080a09",
          panel: "#111413",
          panelSoft: "#171b19",
          line: "#26302c",
          text: "#f4f7f5",
          muted: "#a5b0ab",
          green: "#3ee28f",
          teal: "#39d9c5",
          amber: "#f5b84b",
          red: "#ff6b6b",
        },
      },
      boxShadow: {
        glow: "0 18px 70px rgba(62, 226, 143, 0.12)",
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
