import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#58cc02",
        "primary-dark": "#46a302",
        secondary: "#1cb0f6",
        "secondary-dark": "#1899d6",
        danger: "#ff4b4b",
        "danger-dark": "#ea2b2b",
      },
    },
  },
  plugins: [],
};
export default config;