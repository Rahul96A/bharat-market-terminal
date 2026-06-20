import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: ["./src/**/*.{ts,tsx}", "../../packages/shared/src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        mono: ["var(--font-geist-mono)", "ui-monospace", "SFMono-Regular", "Menlo", "Monaco", "Consolas", "monospace"]
      },
      keyframes: {
        pulseUp: {
          "0%": { backgroundColor: "rgba(22, 163, 74, 0.35)" },
          "100%": { backgroundColor: "transparent" }
        },
        pulseDown: {
          "0%": { backgroundColor: "rgba(220, 38, 38, 0.35)" },
          "100%": { backgroundColor: "transparent" }
        }
      },
      animation: {
        pulseUp: "pulseUp 800ms ease-out",
        pulseDown: "pulseDown 800ms ease-out"
      }
    }
  },
  plugins: []
};

export default config;
