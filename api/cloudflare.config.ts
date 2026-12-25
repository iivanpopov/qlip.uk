import { bindings, defineConfig, exports as cfExports } from "cf/config"

export default defineConfig({
  worker: {
    name: "qlip-api",
    entrypoint: "./src/index.ts",
    compatibilityDate: "2026-10-21",
    exports: {
      Room: cfExports.durableObject({ storage: "sqlite" }),
    },
    env: {
      ROOM: bindings.durableObject({
        worker: "qlip-api",
        exportName: "Room",
      }),
      TURN_TOKEN: bindings.secret(),
      TURNSTILE_SECRET: bindings.secret(),
      RATE_LIMITER: bindings.rateLimit({
        namespace: "1",
        simple: {
          limit: 10,
          period: 60,
        },
      }),
    },
    domains: ["api.qlip.uk"],
    observability: {
      logs: {
        enabled: true,
        invocationLogs: true,
      },
      traces: {
        enabled: false,
      },
    },
  },
})
