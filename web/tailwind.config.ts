import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: "#00C853",
          light: "#00E676",
          accent: "#64DD17",
          dark: "#00963f",
          deep: "#00701f",
        },
        ink: {
          DEFAULT: "#111827",
          soft: "#374151",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      borderRadius: {
        "2xl": "20px",
        "3xl": "24px",
      },
      boxShadow: {
        soft: "0 4px 24px -4px rgba(17, 24, 39, 0.08)",
        card: "0 8px 30px -8px rgba(17, 24, 39, 0.12)",
        glow: "0 0 0 4px rgba(0, 200, 83, 0.18)",
        "glow-lg": "0 8px 40px -6px rgba(0, 200, 83, 0.45)",
      },
      backgroundImage: {
        "brand-gradient": "linear-gradient(135deg, #00C853 0%, #00E676 50%, #64DD17 100%)",
        "brand-gradient-soft": "linear-gradient(135deg, rgba(0,200,83,0.10) 0%, rgba(100,221,23,0.06) 100%)",
        "brand-radial": "radial-gradient(circle at 50% 0%, rgba(0,230,118,0.16), transparent 60%)",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        shimmer: {
          "0%": { transform: "translateX(-100%)" },
          "100%": { transform: "translateX(100%)" },
        },
        "check-pop": {
          "0%": { transform: "scale(0)", opacity: "0" },
          "60%": { transform: "scale(1.15)", opacity: "1" },
          "100%": { transform: "scale(1)", opacity: "1" },
        },
        "ping-once": {
          "0%": { transform: "scale(0.3)", opacity: "0.55" },
          "100%": { transform: "scale(1)", opacity: "0" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.6s ease-out both",
        shimmer: "shimmer 1.6s infinite linear",
        "check-pop": "check-pop 0.5s cubic-bezier(0.34, 1.56, 0.64, 1) both",
        "ping-once": "ping-once 0.6s ease-out forwards",
      },
    },
  },
  plugins: [],
};

export default config;
