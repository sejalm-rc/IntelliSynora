/** @type {import('tailwindcss').Config} */
// Change the brand colors here and the whole site updates.
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        primary: { DEFAULT: "#006B68", dark: "#004C50" },
        ink: "#08163D",
        teal: { DEFAULT: "#007F78", dark: "#005D58" },
        mist: "#E7F5F4",
        canvas: "#FFFFFF",
      },
      fontFamily: {
        display: ["Poppins", "ui-sans-serif", "system-ui", "sans-serif"],
        body: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      boxShadow: {
        soft: "0 1px 2px rgba(21,36,61,0.05), 0 6px 18px rgba(21,36,61,0.06)",
        lift: "0 2px 4px rgba(21,36,61,0.06), 0 14px 30px rgba(40,89,197,0.14)",
      },
    },
  },
  plugins: [],
};
