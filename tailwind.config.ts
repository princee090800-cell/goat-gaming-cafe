import type { Config } from "tailwindcss";

// THE G.O.A.T Gaming Café — brand tokens. Class names are the same as the
// Classmates clone base (navy/olive/cream/...) so shared components keep
// working; the VALUES are the G.O.A.T red/carbon/ivory identity.
const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        navy: "#101113", // Carbon Black — text, dark sections, primary buttons
        navyDeep: "#0A0A0C", // near-black carbon
        olive: "#D71920", // Signature Red — accents, selected states, hover
        oliveDeep: "#8C1927", // Deep Crimson
        cream: "#F3F0EA", // Warm Ivory — dominant light background
        clay: "#FF2733", // bright red accent (stars, splash squares, numbers)
        sage: "#E4E1DA", // light warm grey — supporting section backgrounds
        warmwhite: "#FDFCF9",
        graphite: "#292B30",
        titanium: "#BFC1C5",
        signature: "#D71920",
        crimson: "#8C1927",
      },
      fontFamily: {
        display: ["var(--font-display)", "Barlow Condensed", "sans-serif"],
        body: ["var(--font-body)", "Manrope", "sans-serif"],
        mono: ["var(--font-mono)", "IBM Plex Mono", "monospace"],
      },
    },
  },
  plugins: [],
};
export default config;
