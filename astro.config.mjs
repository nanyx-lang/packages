import { defineConfig } from "astro/config";
import react from "@astrojs/react";
import { cpSync, existsSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { namesFile } from "./src/lib/packages.mjs";

export default defineConfig({
  site: "https://packages.nanyx.dev",
  outDir: "./_site",
  integrations: [
    react(),
    {
      name: "package-index",
      hooks: {
        "astro:build:done": ({ dir }) => {
          const out = fileURLToPath(dir);
          cpSync("config.json", `${out}/config.json`);
          if (existsSync("index")) cpSync("index", `${out}/index`, { recursive: true });
          // Every package's name, which an editor completes a package's name from.
          writeFileSync(`${out}/index/names.json`, namesFile("."));
        },
      },
    },
  ],
});
