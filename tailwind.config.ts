// tailwind.config.ts
import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        bg: "#0a0a0f",
        surface: "#13131b",
        panel: "#1a1a24",
        raised: "#21212e",
        violet: { DEFAULT: "#7c5cfc", light: "#a48afd", dark: "#5a3ed4" },
        cyan: "#22d3ee",
        amber: "#fbbf24",
        green: "#34d399",
        red: "#ef4444",
        t1: "#f5f3ff",
        t2: "#a6a1c0",
        t3: "#6b6680",
      },
      fontFamily: {
        display: ["Bebas Neue", "sans-serif"],
        body: ["Inter", "sans-serif"],
        mono: ["JetBrains Mono", "monospace"],
      },
      borderRadius: {
        sm2: "8px",
        md2: "12px",
        lg2: "16px",
        xl2: "24px",
      },
    },
  },
  plugins: [],
};
export default config;
