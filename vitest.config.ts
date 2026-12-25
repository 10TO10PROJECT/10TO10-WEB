import path from "path";
import react from "@vitejs/plugin-react-swc";
import { defineConfig } from "vitest/config";

export default defineConfig({
  plugins: [react()],
  resolve: { alias: { "@": path.resolve(__dirname, "./src") } },
  test: {
    environment: "jsdom",
    include: ["src/**/*.test.{ts,tsx}"],
    // 비로그인 둘러보기는 앱 백엔드 방식에서만 동작한다.
    env: {
      VITE_AUTH_PROVIDER: "api",
      VITE_API_BASE_URL: "",
      VITE_SUPABASE_URL: "http://localhost",
      VITE_SUPABASE_PUBLISHABLE_KEY: "test",
    },
  },
});
