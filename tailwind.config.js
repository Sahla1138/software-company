/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      backgroundImage: {
        home: "url('/bg-home.png')",
      },

      
      keyframes: {
        slideUp: {
          "0%": {
            opacity: "0",
            transform: "translateY(40px)",
          },
          "100%": {
            opacity: "1",
            transform: "translateY(0)",
          },
        },
         shine: {
          "0%": { backgroundPosition: "0% 50%" },
          "100%": { backgroundPosition: "200% 50%" },
        },
         logo: {
      "0%": { opacity: 0, transform: "translateY(-10px) scale(0.9)" },
      "100%": { opacity: 1, transform: "translateY(0) scale(1)" },
    },
    verticalScroll: {
      "0%": { transform: "translateY(0)" },
      "100%": { transform: "translateY(-50%)" },
       
    },
    pulse: {
      "0%, 100%": { opacity: 1 },
      "50%": { opacity: 0.5 },
    },
    glow: {
    "0%, 100%": { textShadow: "0 0 0px #fde047" },
    "50%": { textShadow: "0 0 12px #fde047" },
  },
      },
      animation: {
        "slide-up": "slideUp 0.8s ease-out forwards",
         "shine": "shine 5.5s linear infinite",
         "logo": "logo 0.8s ease-out forwards",
         "vertical-scroll": "verticalScroll 12s linear infinite",
         "pulse" : "pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite",
          "glow-yellow": "glow 3s ease-in-out",
      },
    },
  },
  plugins: [],
};

