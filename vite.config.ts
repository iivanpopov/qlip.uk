import { oxfmt } from "@iivanpopov/oxfmt"
import { defineConfig } from "vite-plus"

export default defineConfig({
  fmt: oxfmt({
    svelte: true,
    ignorePatterns: ["**/.svelte-check/**", "**/.cloudflare/**", "**/.wrangler/**"],
  }),
  lint: {
    plugins: ["oxc", "typescript", "unicorn", "import"],
    jsPlugins: [{ name: "vite-plus", specifier: "vite-plus/oxlint-plugin" }],
    ignorePatterns: ["**/dist/**", "**/.svelte-check/**", "**/.cloudflare/**", "**/.wrangler/**"],
    categories: {
      correctness: "error",
    },
    rules: {
      "vite-plus/prefer-vite-plus-imports": "error",
    },
  },
})
