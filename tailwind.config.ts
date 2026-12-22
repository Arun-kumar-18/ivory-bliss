import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: "#162338",
          deep: "#0F1928",
          light: "#223454",
        },
        blush: {
          DEFAULT: "#F3C6CF",
          light: "#FBECEF",
          soft: "#F6D5DC",
          dark: "#D89AA7",
        },
        ivory: {
          DEFAULT: "#FDFBF7",
          warm: "#FAF5EE",
        },
        champagne: {
          DEFAULT: "#C8A46B",
          light: "#E4CFA7",
          dark: "#A37F48",
        },
        charcoal: "#1E293B",
      },
      fontFamily: {
        serif: ["var(--font-serif)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        script: ["var(--font-script)", "cursive"],
      },
      animation: {
        "fade-in": "fadeIn 0.6s ease-in-out",
        "slide-up": "slideUp 0.6s ease-out",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideUp: {
          "0%": { opacity: "0", transform: "translateY(30px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
    },
  },
  plugins: [],
};
export default config;
