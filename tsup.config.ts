import { defineConfig } from "tsup";

export default defineConfig({
  entry: ["src/cli.ts"],
  format: ["esm"],
  target: "node20",
  platform: "node",
  clean: true,
  splitting: false,
  minify: false,
  sourcemap: false,
  banner: { js: "#!/usr/bin/env node" },
});
