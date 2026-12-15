import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      colors: {
        paper: "var(--bg)",
        stone: "var(--surface)",
        "stone-deep": "var(--surface-strong)",
        ink: "var(--ink)",
        "ink-muted": "var(--ink-muted)",
        pitch: "var(--dark)",
        "pitch-surface": "var(--dark-surface)",
        "pitch-muted": "var(--dark-muted)",
        crimson: "var(--crimson)",
        "crimson-text": "var(--crimson-text)",
      },
      transitionTimingFunction: {
        editorial: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
    },
  },
  plugins: [],
};
export default config;
