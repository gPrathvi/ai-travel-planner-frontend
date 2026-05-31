/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class",

  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],

  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        primary: {
          DEFAULT: "var(--primary)",
          hover: "var(--primary-hover)",
        },
      },

      fontFamily: {
        sans: [
          "var(--font-geist-sans)",
          "system-ui",
          "sans-serif",
        ],

        mono: [
          "var(--font-geist-mono)",
          "monospace",
        ],
      },

      boxShadow: {
        soft: "0 4px 24px -4px rgba(15, 23, 42, 0.08)",
      },
    },
  },

  plugins: [],
};