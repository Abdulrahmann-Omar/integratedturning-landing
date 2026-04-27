/** @type {import('tailwindcss').Config} */
export default {
  content: ["./src/**/*.{astro,html,js,jsx,ts,tsx,vue,svelte,md,mdx}"],
  theme: {
    extend: {
      colors: {
        ink: {
          950: "#0a0c10",
          900: "#0f1218",
          800: "#161a22",
          700: "#1f2530",
          600: "#2b3340",
        },
        steel: {
          50: "#f4f5f7",
          200: "#cbd0d9",
          400: "#8a93a3",
          600: "#5b6473",
        },
        accent: {
          DEFAULT: "#0099ff",
          bright: "#33b3ff",
          deep: "#006acc",
        },
        wa: "#25d366",
      },
      fontFamily: {
        display: ["Fraunces", "Cormorant Garamond", "ui-serif", "serif"],
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
        ar: ['"IBM Plex Sans Arabic"', "Tajawal", "ui-sans-serif", "sans-serif"],
        "ar-display": ["Tajawal", '"IBM Plex Sans Arabic"', "ui-serif", "serif"],
      },
      fontSize: {
        hero: ["clamp(2.5rem, 7vw, 6rem)", { lineHeight: "1.05", letterSpacing: "-0.02em" }],
        "hero-sub": ["clamp(1rem, 1.5vw, 1.25rem)", { lineHeight: "1.6", letterSpacing: "0.04em" }],
      },
      backgroundImage: {
        "hero-vignette":
          "linear-gradient(180deg, rgba(10,12,16,0.45) 0%, rgba(10,12,16,0.65) 50%, rgba(10,12,16,0.92) 100%)",
        "section-fade":
          "linear-gradient(180deg, rgba(10,12,16,0) 0%, rgba(10,12,16,1) 100%)",
      },
      animation: {
        "fade-up": "fadeUp 0.9s cubic-bezier(0.2, 0.7, 0.2, 1) both",
        "fade-in": "fadeIn 1.2s ease both",
        "ken-burns": "kenBurns 24s ease-in-out infinite alternate",
        "pulse-soft": "pulseSoft 3.5s ease-in-out infinite",
        marquee: "marquee 40s linear infinite",
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        kenBurns: {
          "0%": { transform: "scale(1) translate(0,0)" },
          "100%": { transform: "scale(1.08) translate(-1%, -1%)" },
        },
        pulseSoft: {
          "0%, 100%": { boxShadow: "0 0 0 0 rgba(37, 211, 102, 0.45)" },
          "50%": { boxShadow: "0 0 0 16px rgba(37, 211, 102, 0)" },
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
    },
  },
  plugins: [],
};
