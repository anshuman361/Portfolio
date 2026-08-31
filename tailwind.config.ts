import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./context/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        paper: {
          bg: "var(--paper-bg)",
          dark: "var(--paper-dark)",
        },
        surface: {
          DEFAULT: "var(--surface)",
          mint: "var(--surface-mint)",
          sun: "var(--surface-sun)",
        },
        ink: {
          DEFAULT: "var(--ink)",
          soft: "var(--ink-soft)",
        },
        accent: {
          DEFAULT: "var(--accent)",
          ink: "var(--accent-ink)",
        },
      },
      fontFamily: {
        main: ["var(--font-main)", "Patrick Hand", "Comic Sans MS", "Segoe Print", "cursive"],
        hand: ["var(--font-hand)", "Kalam", "Comic Sans MS", "Segoe Print", "cursive"],
      },
    },
  },
  plugins: [],
};
export default config;
