import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    testTimeout: process.env.CI ? 30_000 : 5_000,
    coverage: {
      include: ["src/**/*.{ts,tsx}"],
      exclude: ["src/**/*.data.ts", "src/**/*.d.ts"],
      reporter: ["text-summary", "html"],
      thresholds: { lines: 83, branches: 75, functions: 79, statements: 81 },
    },
  },
});
