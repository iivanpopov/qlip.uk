import { oxfmt } from "@iivanpopov/oxfmt"
import { oxlint } from "@iivanpopov/oxlint"
import { defineConfig } from "vite-plus"

export default defineConfig({
  fmt: oxfmt({
    svelte: true,
    ignorePatterns: ["**/.svelte-check/**", "**/.cloudflare/**", "**/.wrangler/**"],
  }),
  lint: oxlint({
    vitePlus: true,
    svelte: true,
    ignorePatterns: ["**/.cloudflare/**", "**/.wrangler/**"],
    overrides: [
      {
        files: ["api/src/index.ts", "web/src/main.ts"],
        rules: {
          "import/no-default-export": "off",
        },
      },
    ],
  }),
})
