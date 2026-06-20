/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#0C0C0C",
        accent: "#FF4D4D",
        accentDark: "#E03B3B",
        cardBg: "#141414",
        cardBorder: "#222222",
      },
      fontFamily: {
        sans: ["Inter", "sans-serif"],
        display: ["Outfit", "sans-serif"],
      },
      boxShadow: {
        accentGlow: "0 0 25px rgba(255, 77, 77, 0.25)",
        accentGlowLarge: "0 0 50px rgba(255, 77, 77, 0.45)",
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
      }
    },
  },
  plugins: [],
}
