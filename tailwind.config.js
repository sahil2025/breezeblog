module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
    "./index.html",
  ],
  theme: {
    extend: {
      colors: {
        "rich-slate": "#0b0f19",
        "charcoal": "#0f172a",
        "emerald": "#10b981",
        "indigo": "#6366f1",
        "cyan": "#38bdf8",
        "pink": "#f472b6",
      },
      fontFamily: {
        outfit: ["Outfit", "sans-serif"],
        inter: ["Inter", "sans-serif"],
        roboto: ["Roboto", "sans-serif"],
      },
    },
  },
  plugins: [],
};