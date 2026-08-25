/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#0B0908",
        stage: "#171310",
        stage2: "#211A14",
        amber: { DEFAULT: "#E8A33D", dim: "#B57F30" },
        rose: "#C1503F",
        paper: "#F3EEE3",
        muted: { DEFAULT: "#8A8272", dim: "#5E584C" },
        hair: { DEFAULT: "#2C241B", soft: "#221C15" },
      },
      fontFamily: {
        display: ["Fraunces", "serif"],
        body: ["Inter", "sans-serif"],
      },
    },
  },
  plugins: [],
};
