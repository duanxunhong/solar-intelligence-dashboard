import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "#101828",
        panel: "#f7f9fc",
        line: "#d9e1ec",
        solar: "#f6b73c",
        grid: "#2f80ed",
        mint: "#22a06b",
        graphite: "#18202f"
      },
      boxShadow: {
        soft: "0 12px 32px rgba(16, 24, 40, 0.08)"
      }
    },
  },
  plugins: [],
};

export default config;
