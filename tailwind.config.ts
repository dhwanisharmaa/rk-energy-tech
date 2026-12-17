import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        navy: { DEFAULT: "#081D30", 950: "#04111D", 900: "#081D30", 800: "#0C2A44", 700: "#113657" },
        energy: { DEFAULT: "#075985", 400: "#2B8BC0", 300: "#5BAAD6" },
        volt: { DEFAULT: "#76C442", 300: "#A4DB7E", 600: "#5A9E2F" },
        ice: { DEFAULT: "#F5F8FA", 200: "#E3EAF0", 300: "#C9D5DF" },
        graphite: { DEFAULT: "#19232D", 600: "#3A4754", 500: "#5B6876", 400: "#8693A0" },
      },
      fontFamily: {
        display: ['"Space Grotesk Variable"', "system-ui", "sans-serif"],
        sans: ['"Inter Variable"', "system-ui", "sans-serif"],
        mono: ['"IBM Plex Mono"', "ui-monospace", "monospace"],
      },
      fontSize: {
        "display-xl": ["clamp(3rem, 7.2vw, 7.5rem)", { lineHeight: "0.95", letterSpacing: "-0.035em" }],
        "display-lg": ["clamp(2.5rem, 5vw, 5rem)", { lineHeight: "1", letterSpacing: "-0.03em" }],
        "display-md": ["clamp(2rem, 3.4vw, 3.5rem)", { lineHeight: "1.05", letterSpacing: "-0.025em" }],
        "display-sm": ["clamp(1.5rem, 2.2vw, 2.25rem)", { lineHeight: "1.15", letterSpacing: "-0.02em" }],
      },
      maxWidth: { site: "1440px", prose: "62ch" },
      transitionTimingFunction: { expo: "cubic-bezier(0.16, 1, 0.3, 1)" },
    },
  },
  plugins: [],
};
export default config;
