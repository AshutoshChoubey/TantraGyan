import type { Config } from "tailwindcss";

export default {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}", "./lib/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        ink: "#07070a",
        "ink-2": "#0e0e13",
        "ink-3": "#16161d",
        crimson: "#e5132b",
        "crimson-2": "#ff3d5a",
        bone: "#f4f1ec",
        mist: "#a7a6ad",
        smoke: "#6d6c75",
        amber: "#ffb020",
        alabaster: "#F5F5F0",
        navy: "#0A192F",
        gold: "#B8860B",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "var(--font-devanagari)", "ui-sans-serif", "system-ui", "-apple-system", "sans-serif"],
        serif: ["var(--font-instrument-serif)", "Georgia", "serif"],
        display: ["var(--font-bebas-neue)", "Oswald", "Impact", "sans-serif"],
        hand: ["var(--font-caveat)", "cursive"],
      },
      boxShadow: {
        premium: "0 24px 70px rgba(0, 0, 0, 0.55)",
      },
    },
  },
  plugins: [],
} satisfies Config;
