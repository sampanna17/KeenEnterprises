/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        // Chromatic Green Palette
        "chromatic-green": {
          50: "#f0fdf4",
          100: "#dcfce7",
          200: "#bbf7d0",
          300: "#86efac",
          400: "#4ade80",
          500: "#00C853", // Primary chromatic green
          600: "#16a34a",
          700: "#15803d",
          800: "#166534",
          900: "#14532d",
        },
        sage: {
          50: "#f6f7f6",
          100: "#e3e7e3",
          200: "#c7d2c7",
          300: "#a1b5a1",
          400: "#7a967a",
          500: "#5d7b5d",
          600: "#4a624a",
          700: "#3d503d",
          800: "#334233",
          900: "#2b362b",
        },
        stone: {
          50: "#fafaf9",
          100: "#f5f5f4",
          200: "#e7e5e4",
          300: "#d6d3d1",
          400: "#a8a29e",
          500: "#78716c",
          600: "#57534e",
          700: "#44403c",
          800: "#292524",
          900: "#1c1917",
        },
        cream: {
          50: "#fefefe",
          100: "#fef7f0",
          200: "#fef2e6",
          300: "#fde4c7",
          400: "#fcd1a1",
          500: "#fab574",
          600: "#f59444",
          700: "#e6711a",
          800: "#cc5500",
          900: "#a84400",
        },
        earth: {
          50: "#f8f6f3",
          100: "#f0ebe3",
          200: "#e1d6c7",
          300: "#ceb8a1",
          400: "#ba9474",
          500: "#a67c52",
          600: "#8b6332",
          700: "#6d4c26",
          800: "#5a3f21",
          900: "#4a341c",
        },
      },
      fontFamily: {
        serif: ["Playfair Display", "serif"],
        sans: ["Inter", "sans-serif"],
      },
      backgroundImage: {
        "sage-gradient": "linear-gradient(135deg, #5d7b5d 0%, #7a967a 100%)",
        "earth-gradient": "linear-gradient(135deg, #a67c52 0%, #ba9474 100%)",
      },
      animation: {
        "spin-slow": "spin 20s linear infinite",
        "spin-very-slow": "spin 30s linear infinite",
        float: "float 3s ease-in-out infinite",
        "pulse-slow": "pulse 4s ease-in-out infinite",
        "fade-in": "fadeIn 1s ease-out",
        "slide-in-left": "slideInLeft 0.8s ease-out",
        "slide-in-right": "slideInRight 0.8s ease-out",
        "scale-in": "scaleIn 0.6s ease-out",
        "bounce-slow": "bounce 2s infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" },
        },
        fadeIn: {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        slideInLeft: {
          "0%": { opacity: "0", transform: "translateX(-50px)" },
          "100%": { opacity: "1", transform: "translateX(0)" },
        },
        slideInRight: {
          "0%": { opacity: "0", transform: "translateX(50px)" },
          "100%": { opacity: "1", transform: "translateX(0)" },
        },
        scaleIn: {
          "0%": { opacity: "0", transform: "scale(0.9)" },
          "100%": { opacity: "1", transform: "scale(1)" },
        },
      },
    },
  },
  plugins: [],
};
