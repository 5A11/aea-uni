import { defineConfig } from "windicss/helpers";

export default defineConfig({
  extract: {
    // A common use case is scanning files from the root directory
    include: ["**/*.{vue,html,jsx,tsx,js}"],
    // if you are excluding files, make sure you always include node_modules and .git
    exclude: ["node_modules", ".git", "dist"],
    extend: {
      colors: {
        brand: "#1E2945",
        "off-brand": "#313E60",
        green: {
          50: "#f4fbfa",
          100: "#eaf8f6",
          200: "#caede8",
          300: "#aae1da",
          400: "#6bcbbe",
          500: "#2bb5a2",
          600: "#27a392",
          700: "#20887a",
          800: "#1a6d61",
          900: "#15594f",
        },
      },
    },
  },
});
