import { defineConfig } from "vite-plus";

export default defineConfig({
  pack: {
    entry: ["src/index.ts", "src/lint.ts", "src/fmt.ts"],
    // tsgo in vite-plus 1.12 needs TypeScript 7.1; use tsc while this package is on TypeScript 6
    dts: {
      generator: "tsc",
    },
    exports: true,
  },
  test: {
    include: ["tests/index.test.ts"],
  },
});
