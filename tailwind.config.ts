import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#735c00",
        "primary-light": "#e9c349",
        "primary-container": "#fff8e1",
        secondary: "#1a2340",
        "secondary-light": "#2e3f6e",
        surface: "#fcf9f6",
        "surface-low": "#f6f3f0",
        "surface-lowest": "#ffffff",
        "on-surface": "#1c1b1f",
        "outline-variant": "#cac4d0",
        gold: {
          50: "#fff8e1",
          100: "#ffecb3",
          200: "#ffe082",
          300: "#ffd54f",
          400: "#ffca28",
          500: "#e9c349",
          600: "#c9a227",
          700: "#a07c00",
          800: "#735c00",
          900: "#4d3d00",
        },
        navy: {
          50: "#e8eaf6",
          100: "#c5cae9",
          200: "#9fa8da",
          300: "#7986cb",
          400: "#5c6bc0",
          500: "#3949ab",
          600: "#2e3f6e",
          700: "#1a2340",
          800: "#111827",
          900: "#0a0f1e",
        },
      },
      fontFamily: {
        serif: ["Noto Serif", "Georgia", "serif"],
        sans: ["Manrope", "system-ui", "sans-serif"],
      },
      fontSize: {
        "display-lg": ["3.5rem", { lineHeight: "1.1", letterSpacing: "-0.02em" }],
        "display-md": ["2.75rem", { lineHeight: "1.15", letterSpacing: "-0.02em" }],
        "display-sm": ["2rem", { lineHeight: "1.2", letterSpacing: "-0.01em" }],
        "headline-lg": ["1.75rem", { lineHeight: "1.25" }],
        "headline-md": ["1.5rem", { lineHeight: "1.3" }],
        "headline-sm": ["1.25rem", { lineHeight: "1.35" }],
        "body-lg": ["1.125rem", { lineHeight: "1.6" }],
        "body-md": ["1rem", { lineHeight: "1.6" }],
        "body-sm": ["0.875rem", { lineHeight: "1.5" }],
        "label-lg": ["0.875rem", { lineHeight: "1.4", letterSpacing: "0.06em" }],
        "label-md": ["0.8125rem", { lineHeight: "1.4", letterSpacing: "0.05em" }],
        "label-sm": ["0.75rem", { lineHeight: "1.4", letterSpacing: "0.05em" }],
      },
      borderRadius: {
        "xl": "1.5rem",
        "2xl": "2rem",
        "3xl": "3rem",
      },
      backgroundImage: {
        "gold-gradient": "linear-gradient(135deg, #735c00 0%, #e9c349 100%)",
        "gold-gradient-soft": "linear-gradient(135deg, #c9a227 0%, #e9c349 60%, #fff8e1 100%)",
        "navy-gradient": "linear-gradient(135deg, #0a0f1e 0%, #1a2340 100%)",
        "surface-gradient": "linear-gradient(180deg, #fcf9f6 0%, #f6f3f0 100%)",
      },
      boxShadow: {
        glass: "0 8px 32px rgba(28, 27, 31, 0.08)",
        ambient: "0 24px 80px rgba(28, 27, 31, 0.05)",
        "gold-glow": "0 4px 24px rgba(233, 195, 73, 0.3)",
      },
      backdropBlur: {
        xs: "2px",
        sm: "4px",
        md: "12px",
        lg: "20px",
        xl: "40px",
      },
      spacing: {
        "18": "4.5rem",
        "22": "5.5rem",
        "26": "6.5rem",
        "30": "7.5rem",
        "34": "8.5rem",
        "38": "9.5rem",
        "42": "10.5rem",
        "46": "11.5rem",
      },
      animation: {
        "fade-up": "fadeUp 0.8s ease forwards",
        "fade-in": "fadeIn 0.6s ease forwards",
        float: "float 6s ease-in-out infinite",
        shimmer: "shimmer 2s linear infinite",
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(30px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-12px)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
