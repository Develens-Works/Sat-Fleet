/** @type {import('tailwindcss').Config} */
import plugin from "tailwindcss/plugin";

import tailwindScrollbarHide from "tailwind-scrollbar-hide";

export default {
  content: ["./public/index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  darkMode: "class",
  theme: {
    container: {
      center: true,
      screens: {
        xs: "480px",
        sm: "640px",
        md: "768px",
        lg: "1024px",
        xl: "1280px",
        "2xl": "1536px",
      },
    },
    screens: {
      sm: "640px",
      md: "768px",
      lg: "1024px",
      xl: "1280px",
      "2xl": "1536px",
    },
    extend: {
      screens: {
        "max-2xl": { max: "1535px" },
        "max-xl": { max: "1279px" },
        "max-lg": { max: "1023px" },
        "max-md": { max: "767px" },
        "max-sm": { max: "639px" },
      },
      colors: {
        "dark-white": "#DDE0E4",
        "dark-blue": "#161F3A",
        "button-green": "#7DBF40",
        "border-gray": "#DDE0E4",
        "dark-purple": "#161F3A",
        "light-white": "#304097",
        "icons-gray": "#E3E3E3",
        "dark-gray": "#BABABA",
        primary: "#50B5FF",
        svgDefault: "#25292F",
        orangePrimary: "#FB9003",
        grayPrimary: "#8B99B2",
        greenPrimary: "#10B582",
        borderColor: "rgb(226, 226, 226)",
        bg: 'rgb(var(--bg) / <alpha-value>)',
        nav: 'rgb(var(--nav) / <alpha-value>)',
        fg: 'rgb(var(--fg) / <alpha-value>)',
        card: 'rgb(var(--card) / <alpha-value>)',
        accent: 'rgb(var(--accent) / <alpha-value>)',
      },
      fontFamily: {
        YekanBakh: ["Yekan Bakh", "sans-serif"],
        SkModernist: ["Sk-Modernist", "sans-serif"],
        Tarkibi: ["Sk-Modernist", "Yekan Bakh", "sans-serif"],
      },
      animation: {
        "pulse-border": "pulse-border 2s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "fade-down": "fade-down 0.5s ease-out",
      },
      keyframes: {
        "pulse-border": {
          "0%, 100%": { borderColor: "currentColor" },
          "50%": { borderColor: "transparent" },
        },
        "fade-down": {
          "0%": { opacity: "0", transform: "translateY(-10px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
    },
  },
  variants: {
    extend: {
      scrollbar: ["responsive", "hover", "focus"],
    },
  },
  plugins: [
    tailwindScrollbarHide,
    plugin(function ({ addVariant }) {
      addVariant("children", "&>*");
      addVariant("div", "&>div");
      addVariant("svg", "&>svg");
      addVariant("path", "&>svg>path");
      addVariant("gpath", "&>svg>g>path");
      addVariant("tr", "&>tr");
    }),
  ],
};
