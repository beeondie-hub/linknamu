import type { Config } from "tailwindcss";
import defaultTheme from "tailwindcss/defaultTheme";

const config: Config = {
  darkMode: "class",
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      // 세로가 짧은 화면(작은 폰, 브라우저 바가 큰 경우)용: short:h-20 처럼 사용
      screens: {
        short: { raw: "(max-height: 640px)" },
      },
      fontFamily: {
        sans: ['"Pretendard Variable"', "Pretendard", ...defaultTheme.fontFamily.sans],
      },
    },
  },
  plugins: [],
};

export default config;
