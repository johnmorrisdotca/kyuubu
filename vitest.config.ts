import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    coverage: {
      include: ["src/**/*.{ts,tsx}"],
      exclude: ["src/**/*.data.ts", "src/**/*.d.ts"],
      thresholds: { lines: 41, branches: 44, functions: 45, statements: 42 },
    },
  },
});
