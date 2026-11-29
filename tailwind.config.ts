import type { Config } from "tailwindcss";

export default {
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        canvas: "#0a0a0c",
        panel: "#111116",
        line: "#263145",
        ink: "#f1f5f9",
        muted: "#aab6c8",
        signal: "#67e8f9",
        electric: "#60a5fa",
        violet: "#a78bfa",
        indigo: "#818cf8",
      },
      boxShadow: {
        glow: "0 0 24px rgb(103 232 249 / 0.14)",
      },
    },
  },
} satisfies Config;
