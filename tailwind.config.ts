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
        ink: {
          950: "#050B14",
          900: "#07111F",
          800: "#0B1624",
          700: "#0F1E2F",
          600: "#16263B",
        },
        accent: {
          DEFAULT: "#22C55E",
          400: "#32D583",
          500: "#22C55E",
          600: "#12B76A",
          700: "#0E9F5B",
        },
        muted: "#94A3B8",
        line: "rgba(255,255,255,0.08)",
      },
      fontFamily: {
        sans: [
          "Inter",
          "ui-sans-serif",
          "system-ui",
          "-apple-system",
          "Segoe UI",
          "Roboto",
          "Helvetica Neue",
          "Arial",
          "sans-serif",
        ],
        display: [
          "Inter",
          "ui-sans-serif",
          "system-ui",
          "sans-serif",
        ],
      },
      letterSpacing: {
        tightish: "-0.015em",
        tight2: "-0.025em",
        tight3: "-0.035em",
      },
      fontSize: {
        "display-xl": ["clamp(2.75rem, 6vw, 5rem)", { lineHeight: "1.02", letterSpacing: "-0.035em" }],
        "display-lg": ["clamp(2.25rem, 4.5vw, 3.75rem)", { lineHeight: "1.05", letterSpacing: "-0.03em" }],
        "display-md": ["clamp(1.75rem, 3vw, 2.5rem)", { lineHeight: "1.1", letterSpacing: "-0.025em" }],
      },
      boxShadow: {
        glow: "0 0 0 1px rgba(34,197,94,0.2), 0 10px 40px -10px rgba(34,197,94,0.35)",
        card: "0 1px 0 rgba(255,255,255,0.04) inset, 0 30px 60px -30px rgba(0,0,0,0.6)",
        soft: "0 30px 80px -40px rgba(0,0,0,0.6)",
      },
      backgroundImage: {
        "grid-faint":
          "linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)",
        "radial-fade":
          "radial-gradient(60% 60% at 50% 0%, rgba(34,197,94,0.10) 0%, rgba(34,197,94,0.0) 60%)",
      },
      animation: {
        "fade-up": "fadeUp 0.7s ease-out both",
        scan: "scan 3.5s ease-in-out infinite",
        "pulse-dot": "pulseDot 2.2s ease-in-out infinite",
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(12px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        scan: {
          "0%": { transform: "translateY(-20%)", opacity: "0" },
          "20%": { opacity: "0.9" },
          "80%": { opacity: "0.9" },
          "100%": { transform: "translateY(120%)", opacity: "0" },
        },
        pulseDot: {
          "0%,100%": { transform: "scale(1)", opacity: "0.9" },
          "50%": { transform: "scale(1.6)", opacity: "0" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
