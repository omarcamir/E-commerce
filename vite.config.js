import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [
    react({
      include: /src\/.*\.[jt]sx?$/,
    }),
  ],
  test: {
    environment: "jsdom",
    passWithNoTests: true,
  },
});
