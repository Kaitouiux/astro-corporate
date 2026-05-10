/** @type {import('tailwindcss').Config} */
export default {
  content: ["./src/**/*.{astro,html,js,jsx,ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["'Inter'", "system-ui", "sans-serif"],
        display: ["'Cal Sans'", "'Inter'", "sans-serif"],
      },
      colors: {
        brand: {
          50:  "#f0f4ff",
          100: "#dbe4ff",
          500: "#3b5bdb",
          600: "#2f4ac4",
          700: "#2340a8",
          900: "#0f1f6b",
        },
        neutral: {
          50:  "#f8f9fa",
          100: "#f1f3f5",
          200: "#e9ecef",
          300: "#dee2e6",
          400: "#ced4da",
          500: "#adb5bd",
          600: "#868e96",
          700: "#495057",
          800: "#343a40",
          900: "#212529",
        },
      },
      typography: (theme) => ({
        DEFAULT: {
          css: {
            color: theme("colors.neutral.800"),
            a: { color: theme("colors.brand.600"), "&:hover": { color: theme("colors.brand.700") } },
            h1: { color: theme("colors.neutral.900"), fontWeight: "700" },
            h2: { color: theme("colors.neutral.900"), fontWeight: "600" },
            h3: { color: theme("colors.neutral.900"), fontWeight: "600" },
          },
        },
      }),
    },
  },
  plugins: [require("@tailwindcss/typography")],
};
