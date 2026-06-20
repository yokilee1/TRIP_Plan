import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      boxShadow: {
        glow: "0 24px 80px rgba(3, 7, 18, 0.35)",
        aura: "0 0 0 1px rgba(45, 212, 191, 0.08), 0 18px 54px rgba(3, 7, 18, 0.32)"
      },
      backgroundImage: {
        "hero-grid":
          "radial-gradient(circle at top left, rgba(45, 212, 191, 0.18), transparent 32%), radial-gradient(circle at top right, rgba(251, 191, 36, 0.12), transparent 24%), linear-gradient(180deg, rgba(10, 16, 32, 0.96), rgba(6, 11, 24, 0.98))"
      },
      colors: {
        ink: {
          900: "#020617",
          800: "#0f172a",
          700: "#1e293b",
          600: "#334155",
          500: "#64748b",
          300: "#cbd5e1"
        },
        sea: {
          600: "#0f766e",
          500: "#14b8a6",
          400: "#2dd4bf",
          100: "#ccfbf1"
        },
        sky: {
          600: "#0284c7",
          500: "#0ea5e9",
          100: "#e0f2fe"
        },
        sand: {
          50: "#f8fafc",
          100: "#f1f5f9",
          200: "#e2e8f0"
        }
      },
      borderRadius: {
        "2xl": "1.25rem",
        "3xl": "1.75rem"
      }
    }
  },
  plugins: []
};

export default config;
