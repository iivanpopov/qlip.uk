import { defineConfig } from "cf/config"

export default defineConfig({
  worker: {
    name: "qlip-web",
    compatibilityDate: "2026-10-21",
    assets: {
      notFoundHandling: "single-page-application",
    },
    observability: {
      logs: {
        enabled: true,
        invocationLogs: true,
        persist: true,
      },
    },
  },
})
