import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#0a0a0b",
        surface: "#111113",
        card: "#1a1a1f",
        border: "rgba(255,255,255,0.08)",
        primary: {
          DEFAULT: "#7c5cbf",
          light: "#9b7de8",
          dark: "#5b3fa0",
        },
        text: {
          primary: "#f0f0f5",
          secondary: "#8b8b9a",
          muted: "#555566",
        },
        code: {
          bg: "#1e1e2e",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "Inter", "system-ui", "sans-serif"],
        mono: ["JetBrains Mono", "Fira Code", "Consolas", "monospace"],
      },
      animation: {
        "fade-in-up": "fadeInUp 0.3s ease-out",
        "fade-in": "fadeIn 0.2s ease-out",
        "slide-in-left": "slideInLeft 0.3s ease-out",
        "pulse-dot": "pulseDot 1.4s ease-in-out infinite",
        "typing": "typing 1.5s steps(3, end) infinite",
        "shimmer": "shimmer 2s linear infinite",
      },
      keyframes: {
        fadeInUp: {
          "0%": { opacity: "0", transform: "translateY(12px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideInLeft: {
          "0%": { opacity: "0", transform: "translateX(-12px)" },
          "100%": { opacity: "1", transform: "translateX(0)" },
        },
        pulseDot: {
          "0%, 80%, 100%": { transform: "scale(0)", opacity: "0.5" },
          "40%": { transform: "scale(1)", opacity: "1" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "user-bubble": "linear-gradient(135deg, #7c5cbf 0%, #5b3fa0 100%)",
        "hero-glow": "radial-gradient(ellipse 80% 50% at 50% -20%, rgba(124, 92, 191, 0.3), transparent)",
      },
      boxShadow: {
        "glow-primary": "0 0 20px rgba(124, 92, 191, 0.3)",
        "glow-sm": "0 0 10px rgba(124, 92, 191, 0.2)",
        "card": "0 1px 3px rgba(0,0,0,0.4), 0 1px 2px rgba(0,0,0,0.3)",
        "message": "0 2px 8px rgba(0,0,0,0.3)",
      },
      borderRadius: {
        "2xl": "1rem",
        "3xl": "1.5rem",
      },
      transitionTimingFunction: {
        "spring": "cubic-bezier(0.34, 1.56, 0.64, 1)",
      },
    },
  },
  plugins: [],
};

export default config;
