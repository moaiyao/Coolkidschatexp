import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        warmYellow: "#FFF8E7",
        softBlue: "#E8F4FD",
        mintGreen: "#E8F5E9",
        lavender: "#F3E5F5",
        peach: "#FFF3E0",
        coral: "#FFCCBC",
        skyBlue: "#B3E5FC",
      },
      fontFamily: {
        display: ["Nunito", "system-ui", "sans-serif"],
        body: ["Nunito", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;
