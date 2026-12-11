import type { Config } from "tailwindcss";

export default {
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
        ink: "#17231F", // 緑がかった墨色（テキスト・ダーク面）
        pine: "#22302B", // ダークモードのカード面
        mist: "#F2F7F5", // 淡い緑がかったセクション背景
        leaf: "#2ECC71", // ロゴグラデーションの始点
        sea: "#1ABC9C", // ロゴグラデーションの終点
        "sea-deep": "#0C7A63", // 白背景で可読なアクセントテキスト
      },
      fontFamily: {
        sans: [
          "var(--font-zen-kaku)",
          "var(--font-geist-sans)",
          "system-ui",
          "sans-serif",
        ],
        mono: ["var(--font-geist-mono)", "monospace"],
      },
    },
  },
  plugins: [],
} satisfies Config;
