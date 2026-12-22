import { svelte } from "@sveltejs/vite-plugin-svelte"
import UnoCSS from "unocss/vite"
import { defineConfig, loadEnv } from "vite-plus"

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd())

  return {
    resolve: { tsconfigPaths: true },
    build: {
      modulePreload: { polyfill: false },
    },
    server: {
      proxy: {
        "/api": {
          target: env.VITE_API_URL,
          changeOrigin: true,
          rewrite: (url) => url.replace(/^\/api/, ""),
        },
      },
    },
    plugins: [UnoCSS(), svelte()],
  }
})
