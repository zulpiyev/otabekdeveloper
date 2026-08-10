import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        bg: {
          DEFAULT: "#050505",
          alt: "#080808",
          panel: "#0A0A0A",
          card: "#0D0D0D"
        },
        border: {
          DEFAULT: "#1A1A1A",
          soft: "#141414"
        },
        neon: {
          DEFAULT: "#00FF88",
          bright: "#39FF88",
          dim: "#00FF6633",
          soft: "#00FF8814"
        },
        ink: {
          DEFAULT: "#F4F4F2",
          dim: "#B8B8B6",
          faint: "#7A7A7A"
        }
      },
      fontFamily: {
        display: ["var(--font-space-grotesk)", "sans-serif"],
        body: ["var(--font-inter)", "sans-serif"],
        mono: ["var(--font-jetbrains)", "monospace"]
      },
      maxWidth: {
        shell: "1360px"
      },
      boxShadow: {
        glow: "0 0 40px -8px rgba(0,255,136,0.35)",
        "glow-sm": "0 0 18px -4px rgba(0,255,136,0.45)"
      },
      keyframes: {
        blink: {
          "0%, 49%": { opacity: "1" },
          "50%, 100%": { opacity: "0" }
        },
        scan: {
          "0%": { transform: "translateY(-100%)" },
          "100%": { transform: "translateY(100%)" }
        },
        "grid-pan": {
          "0%": { backgroundPosition: "0 0" },
          "100%": { backgroundPosition: "64px 64px" }
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" }
        }
      },
      animation: {
        blink: "blink 1s step-end infinite",
        scan: "scan 6s linear infinite",
        "grid-pan": "grid-pan 12s linear infinite",
        marquee: "marquee 28s linear infinite"
      }
    }
  },
  plugins: []
};

export default config;
