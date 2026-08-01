import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./data/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: {
          DEFAULT: "#f2ede3",
          50: "#faf7ef",
          100: "#f2ecdf",
          200: "#eae3d4",
          300: "#e2d9c5",
        },
        line: {
          DEFAULT: "#d8cdb4",
          soft: "#c9bc9c",
        },
        ink: {
          900: "#1c1a15",
          700: "#3f3a2e",
          500: "#6b6250",
          400: "#8a8171",
          300: "#a89f8c",
        },
        accent: {
          DEFAULT: "#a8371f",
          soft: "#c65a3f",
          dim: "#7a2814",
        },
        teal: {
          DEFAULT: "#1f4d3d",
          soft: "#3f7a63",
          dim: "#143529",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "Inter", "sans-serif"],
        display: ["var(--font-fraunces)", "Fraunces", "serif"],
        mono: ["var(--font-jetbrains)", "JetBrains Mono", "monospace"],
      },
      borderRadius: {
        xl2: "20px",
        "3xl": "24px",
        "4xl": "32px",
      },
      boxShadow: {
        glow: "0 0 40px -10px rgba(168,55,31,0.28)",
        "glow-teal": "0 0 40px -10px rgba(31,77,61,0.25)",
        "glass-inset": "inset 0 1px 0 0 rgba(255,255,255,0.6)",
        paper: "0 1px 0 rgba(28,26,21,0.06), 0 12px 30px -14px rgba(28,26,21,0.18)",
      },
      backgroundImage: {
        grain:
          "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.4'/%3E%3C/svg%3E\")",
        "mesh-1":
          "radial-gradient(at 20% 20%, rgba(168,55,31,0.10) 0px, transparent 50%), radial-gradient(at 80% 0%, rgba(31,77,61,0.09) 0px, transparent 50%), radial-gradient(at 50% 80%, rgba(168,55,31,0.07) 0px, transparent 50%)",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        float: {
          "0%,100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-16px)" },
        },
        "pulse-slow": {
          "0%,100%": { opacity: "0.5" },
          "50%": { opacity: "1" },
        },
        blob: {
          "0%,100%": { transform: "translate(0,0) scale(1)" },
          "33%": { transform: "translate(30px,-40px) scale(1.08)" },
          "66%": { transform: "translate(-25px,25px) scale(0.94)" },
        },
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
      },
      animation: {
        marquee: "marquee 32s linear infinite",
        float: "float 6s ease-in-out infinite",
        "pulse-slow": "pulse-slow 3.5s ease-in-out infinite",
        blob: "blob 14s ease-in-out infinite",
        "accordion-down": "accordion-down 0.3s cubic-bezier(0.22,1,0.36,1)",
        "accordion-up": "accordion-up 0.25s cubic-bezier(0.22,1,0.36,1)",
      },
    },
  },
  plugins: [],
};
export default config;
