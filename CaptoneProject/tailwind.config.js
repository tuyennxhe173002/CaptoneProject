/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        christmasRed: "#e11d48",
        pineGreen: "#065f46",
        snow: "#f8fafc",
        midnight: "#070a12",
      },
      boxShadow: {
        glow: "0 0 25px rgba(225,29,72,.25)",
      },
    },
  },
  // ✅ Tắt preflight để Bootstrap không bị reset
  corePlugins: { preflight: false },
  plugins: [],
};
