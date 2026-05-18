import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        navy:       "#1B3A5C",
        teal:       "#0D7377",
        "teal-light": "#14BDBB",
        success:    "#16A34A",
        warning:    "#D97706",
        danger:     "#DC2626",
        neutral:    "#6B7280",
        "bg-page":  "#F4F6F9",
        "bg-card":  "#FFFFFF",
        "bg-hover": "#EBF7F8",
        border:     "#D0D7E3",
        "border-strong": "#9BA5B4",
        "text-primary":   "#1A1A2E",
        "text-secondary": "#4B5563",
        "text-inverse":   "#FFFFFF",
        "text-muted":     "#9CA3AF",
      },
      fontFamily: {
        display: ["var(--font-dm-sans)", "sans-serif"],
        body:    ["var(--font-inter)", "sans-serif"],
        mono:    ["var(--font-jetbrains-mono)", "monospace"],
      },
      boxShadow: {
        card:  "0 1px 3px rgba(0,0,0,0.08), 0 1px 2px rgba(0,0,0,0.04)",
        hover: "0 4px 12px rgba(13,115,119,0.15)",
        kpi:   "0 2px 8px rgba(27,58,92,0.12)",
      },
      borderRadius: {
        xl: "12px",
        lg: "8px",
        md: "6px",
      },
    },
  },
  plugins: [],
};

export default config;
