import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Deep espresso-brown surfaces (page background -> elevated cards)
        espresso: {
          950: "#120A08",
          900: "#1A0F0C",
          850: "#21130F",
          800: "#281812",
          700: "#332017",
          600: "#412B20",
          500: "#53382A",
        },
        // Cream / "crema" foam text tones
        crema: {
          DEFAULT: "#F3E9D8",
          soft: "#E8D9C2",
          muted: "#B6A088",
          dim: "#8B7563",
        },
        // Caramel / amber-gold accents
        caramel: {
          DEFAULT: "#D8A45D",
          light: "#E8C089",
          dark: "#BB8540",
        },
        gold: {
          DEFAULT: "#E9B85C",
          soft: "#F1CE88",
        },
      },
      fontFamily: {
        serif: ["Fraunces", "Georgia", "Cambria", "Times New Roman", "serif"],
        display: ["Fraunces", "Georgia", "Cambria", "serif"],
        sans: [
          "Inter",
          "system-ui",
          "-apple-system",
          "Segoe UI",
          "Roboto",
          "sans-serif",
        ],
      },
      boxShadow: {
        card: "0 1px 0 0 rgba(255,255,255,0.04) inset, 0 18px 40px -24px rgba(0,0,0,0.9)",
        glow: "0 0 0 1px rgba(216,164,93,0.25), 0 8px 30px -8px rgba(216,164,93,0.25)",
      },
      backgroundImage: {
        "espresso-radial":
          "radial-gradient(1200px 600px at 50% -10%, rgba(216,164,93,0.16), transparent 60%), radial-gradient(900px 500px at 90% 10%, rgba(187,133,64,0.10), transparent 55%)",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(8px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "toast-in": {
          "0%": { opacity: "0", transform: "translateY(16px) scale(0.98)" },
          "100%": { opacity: "1", transform: "translateY(0) scale(1)" },
        },
        "count-pop": {
          "0%": { transform: "scale(1)" },
          "50%": { transform: "scale(1.08)" },
          "100%": { transform: "scale(1)" },
        },
      },
      animation: {
        marquee: "marquee 38s linear infinite",
        "marquee-slow": "marquee 60s linear infinite",
        "fade-up": "fade-up 0.5s ease-out both",
        "toast-in": "toast-in 0.35s cubic-bezier(0.22,1,0.36,1) both",
        "count-pop": "count-pop 0.4s ease-out",
      },
    },
  },
  plugins: [],
};

export default config;
