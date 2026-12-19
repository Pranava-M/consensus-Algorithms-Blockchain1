import { fileURLToPath } from "node:url";
import { defineConfig } from "vitest/config";
import thresholds from "./coverage-thresholds.json";

export default defineConfig({
  resolve: {
    alias: { "@": fileURLToPath(new URL(".", import.meta.url)) },
  },
  test: {
    include: ["tests/**/*.test.{ts,mjs}"],
    exclude: ["tests/smoke/**"],
    coverage: {
      provider: "v8",
      // The logic and the data every section renders from. Components are covered by the
      // browser smoke test (tests/smoke), which runs against the production build.
      include: ["lib/**/*.ts", "data/**/*.ts", "scripts/test-report.mjs"],
      reporter: ["text", "json-summary"],
      // Keep the numbers even when a test fails, so a flaky test is judged on its own.
      reportOnFailure: true,
      // Shared with scripts/ci-tests.mjs, which reports the same numbers in the pull request.
      thresholds,
    },
  },
});
