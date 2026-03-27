/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#0A2342",
        teal:    "#00B4D8",
        gold:    "#F4A222",
        accent:  "#00C9A7",
        cream:   "#FDF8F3",
        soft:    "#EFF6FF",
        light:   "#F5F7FA"
      },
      fontFamily: {
        sans:    ["Inter", "sans-serif"],
        serif:   ["Playfair Display", "serif"]
      },
      animation: {
        "fade-up":   "fadeUp 0.6s ease both",
        "fade-in":   "fadeIn 0.5s ease both",
        "count-up":  "countUp 1s ease both",
        "pulse-ring":"pulseRing 1.8s infinite"
      },
      keyframes: {
        fadeUp:   { from: { opacity: 0, transform: "translateY(24px)" }, to: { opacity: 1, transform: "translateY(0)" } },
        fadeIn:   { from: { opacity: 0 },                                  to: { opacity: 1 } },
        pulseRing:{ "0%,100%": { opacity: 0.6, transform: "scale(1)" },   "50%": { opacity: 0.2, transform: "scale(1.4)" } }
      }
    }
  },
  plugins: []
};
