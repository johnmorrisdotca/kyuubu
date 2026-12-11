import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    coverage: {
      include: ["src/**/*.{ts,tsx}"],
      exclude: ["src/**/*.data.ts", "src/**/*.d.ts"],
      reporter: ["text-summary", "html"],
      thresholds: { lines: 83, branches: 75, functions: 79, statements: 81 },
    },
  },
});
