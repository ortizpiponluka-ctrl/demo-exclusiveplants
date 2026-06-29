import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        forest: "var(--forest)",
        mint: "var(--mint)",
        lime: "var(--lime)",
        lemon: "var(--lemon)",
        sky: "var(--sky)",
        paper: "var(--paper)",
      },
      fontFamily: { sans: ["var(--font-sans)", "sans-serif"], accent: ["var(--font-accent)", "sans-serif"] },
      animation: { "float-soft": "floatSoft 7s ease-in-out infinite", "marquee": "marquee 26s linear infinite", "pop-in": "popIn .7s cubic-bezier(.2,.8,.2,1) both" },
      keyframes: {
        floatSoft: { "0%,100%": { transform: "translateY(0) rotate(-2deg)" }, "50%": { transform: "translateY(-10px) rotate(2deg)" } },
        marquee: { from: { transform: "translateX(0)" }, to: { transform: "translateX(-50%)" } },
        popIn: { from: { opacity: "0", transform: "translateY(20px) scale(.98)" }, to: { opacity: "1", transform: "translateY(0) scale(1)" } },
      },
    },
  },
  plugins: [],
};

export default config;
