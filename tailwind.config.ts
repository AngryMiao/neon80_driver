import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    color: {},
    extend: {
      colors: {
        "lz-blue": {
          "50": "#f0faff",
          "100": "#e0f4fe",
          "200": "#b9eafe",
          "300": "#7cdafd",
          "400": "#36c9fa",
          "500": "#0cb2eb",
          "600": "#00a0e0",
          "700": "#0172a3",
          "800": "#066086",
          "900": "#0b4f6f",
          "950": "#07334a",
        },
      },
    },
  },
  plugins: [],
};
export default config;
