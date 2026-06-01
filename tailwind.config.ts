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
        linen:            "#f6f5e8",
        stone:            "#d9cfc7",
        "warm-grey":      "#bab2a7",
        "soft-aqua":      "#b7d5dd",
        clay:             "#ae7d5e",
        "soft-charcoal":  "#556262",
        "ink-blue":       "#0c2c55",
        "deep-turquoise": "#084d60",
      },
      fontFamily: {
        serif: ["Lora", "Georgia", "serif"],
        sans:  ["DM Sans", "system-ui", "sans-serif"],
      },
      maxWidth: {
        prose: "65ch",
        content: "760px",
      },
      typography: {
        DEFAULT: {
          css: {
            color: "#556262",
            "h1,h2,h3,h4": { color: "#0c2c55" },
            a: { color: "#084d60" },
          },
        },
      },
    },
  },
  plugins: [],
};

export default config;
