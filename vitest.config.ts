import { defineConfig } from "vitest/config";

export default defineConfig({
  resolve: { alias: { "astro:content": "astro/content/config" } },
  test: {
    include: ["src/**/*.test.ts", "scripts/**/*.test.ts"],
  },
});
