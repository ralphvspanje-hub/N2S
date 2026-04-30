import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        paper: "#f5ecde",
        "paper-2": "#fbf6ec",
        hairline: "#d8c8ad",
        "hairline-2": "#e2d4b8",
        ink: "#2b1d12",
        taupe: "#8c6f4d",
        "taupe-2": "#7a624a",
        oxblood: "#6e1c1c",
        espresso: "#1c1410",
        "espresso-2": "#281a12",
        "espresso-border": "#2a1f17",
        cream: "#f5ecde",
        gold: "#e8b96a",
        "gold-muted": "#b9a679",
      },
      fontFamily: {
        serif: ['Georgia', '"Times New Roman"', "serif"],
        sans: [
          "-apple-system",
          "BlinkMacSystemFont",
          '"Helvetica Neue"',
          "Helvetica",
          "system-ui",
          "sans-serif",
        ],
      },
      borderRadius: {
        card: "14px",
      },
    },
  },
  plugins: [],
} satisfies Config;
